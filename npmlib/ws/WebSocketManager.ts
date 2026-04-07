import { decode } from './decode';
type WSState = "idle" | "connecting" | "open" | "closed";

interface ManagedOptions {
  heartbeatInterval?: number;
  maxReconnectDelay?: number;
}

class ManagedSocket {
  private ws: WebSocket | null = null;
  private state: WSState = "idle";
  private reconnectDelay = 1000;
  private retryTimer: number | null = null;
  private heartbeatTimer: number | null = null;

  private url: string;
  private listeners: Set<(data: any) => void> = new Set();
  private options: ManagedOptions;
  private messageQueue: any[] = [];
  constructor(
    url: string,
    onMessage: (data: any) => void,
    options: ManagedOptions = {}
  ) {
    this.url = url;
    this.options = options;

    // default listener (Redux one)
    this.listeners.add(onMessage);
  }

  addListener(cb: (data: any) => void) {
    this.listeners.add(cb);
  }

  removeListener(cb: (data: any) => void) {
    this.listeners.delete(cb);
  }

  connect() {
    if (this.state === "open" || this.state === "connecting") {
      return;
    }

    this.state = "connecting";
    this.ws = new WebSocket(this.url);

    this.ws.onopen = () => {
      this.state = "open";
      this.reconnectDelay = 1000;
      this.startHeartbeat();
      // Send all queued messages
      while (this.messageQueue.length > 0) {
        const queuedData = this.messageQueue.shift();
        const datafor = typeof queuedData === "string" ? queuedData : JSON.stringify(queuedData);
        this.ws!.send(datafor);
        // console.log('Sent queued message:', datafor);
      }
    };

    this.ws.onmessage = async (event) => {
      const decoded = await decode(event.data);
      if (decoded === null) return;
      this.listeners.forEach((cb) => cb(decoded));
    };

    this.ws.onclose = (e) => {
      console.warn("WS closed:", this.url, "code:", e.code, "reason:", e.reason);
      if (e.code === 1006) {
        this.state = "closed";
        this.scheduleReconnect();
        return;
      }
      this.cleanup();
      this.state = "closed";
      this.scheduleReconnect();
    };
    this.ws.onerror = (err) => {
      console.error("WS error:", this.url, err);
      if (this.state !== "closed") {
        this.cleanup();
        this.state = "closed";
        this.scheduleReconnect();
      }
    };

  }

  private scheduleReconnect() {
    if (this.retryTimer) return;

    const maxDelay = this.options.maxReconnectDelay ?? 10000;

    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = null;
      this.reconnectDelay = Math.min(this.reconnectDelay * 2, maxDelay);
      this.connect();
    }, this.reconnectDelay);
  }

  private startHeartbeat() {
    const interval = this.options.heartbeatInterval ?? 30000;

    this.heartbeatTimer = window.setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ type: "ping" }));
      }
    }, interval);
  }

  private cleanup() {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }

    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  send(data: any): boolean {
    if (this.ws?.readyState === WebSocket.OPEN) {
      // console.log('sending:', data);
      this.ws.send(typeof data === "string" ? data : JSON.stringify(data));
      return true;
    } else {
      // Queue message to send when connected
      // console.log('Connection not ready, queueing message');
      this.messageQueue.push(data);
      // If not connecting, try to connect
      if (this.state !== "connecting") {
        this.connect();
      }
      return false;
    }
  }
  isOpen(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}


/* ===========================
   WebSocket Manager (Singleton)
=========================== */
class WebSocketManager {
  private pool: Map<string, ManagedSocket> = new Map();

  getSocket(
    url: string,
    onMessage: (data: any) => void,
    options?: ManagedOptions
  ) {
    if (!this.pool.has(url)) {
      // console.log('socket register:',url);
      const socket = new ManagedSocket(url, onMessage, options);
      this.pool.set(url, socket);
      socket.connect();
    }
    return this.pool.get(url)!;
  }

  send(url: string, data: any): boolean {
    const socket = this.pool.get(url);
    if (!socket) {
      // 🔥 AUTO-CREATE socket - prevents crash
      this.getSocket(url, () => { }, {});
      return false; // Queued
    }
    return socket.send(data);
  }

  listen(url: string, cb: (data: any) => void) {
    const socket = this.pool.get(url);
    if (!socket) return;
    socket.addListener(cb);
  }

  removeListener(url: string, cb: (data: any) => void) {
    const socket = this.pool.get(url);
    if (!socket) return;
    socket.removeListener(cb);
  }
  isLive(url: string): boolean {
    const socket = this.pool.get(url);
    if (!socket) return false;
    return socket.isOpen();
  }
}

export const wsManager = new WebSocketManager();
