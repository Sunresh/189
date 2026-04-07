// sendWS.ts
import { wsManager } from "./WebSocketManager";
import { buildWsUrl } from "./wshosthelp";

// ── shared URL builder ────────────────────────────────────────────────────────
async function resolveUrl(path: string): Promise<string> {
  return buildWsUrl(path);
}

// ── hook: send data over WS ───────────────────────────────────────────────────
export function useSendWS() {
  return async (path: string, data: any): Promise<boolean> => {
    try {
      const url = await resolveUrl(path);
      if (!wsManager.isLive(url)) {
        wsManager.getSocket(url, () => { }, { heartbeatInterval: 30000 });
      }
      wsManager.send(url, data);
      console.log('we sent:', data);
      return true;
    } catch (err) {
      console.error("[useSendWS] Failed:", err);
      return false;
    }
  };
}

// ── listen on a WS path ───────────────────────────────────────────────────────
export async function listenWS(path: string, callback: (data: any) => void): Promise<void> {
  const url = await resolveUrl(path);
  const socket = wsManager.getSocket(url, () => { }, {
    heartbeatInterval: 30000,
    maxReconnectDelay: 10000,
  });
  socket.addListener(callback);
  socket.connect(); // safe — won't duplicate
}

// ── remove a specific listener ────────────────────────────────────────────────
export async function removeWSListener(path: string, callback: (data: any) => void): Promise<void> {
  const url = await resolveUrl(path);
  wsManager.removeListener(url, callback);
}

// ── check if socket is live ───────────────────────────────────────────────────
export async function isLive(path: string): Promise<boolean> {
  return wsManager.isLive(await resolveUrl(path));
}