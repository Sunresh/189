import { config } from "../config";
import { decode } from "../ws/decode";
import { tabSessionId } from "../ws/tabuuid";
type Callback = (data: any) => void;
class SSEManager {
    private source: EventSource | null = null;
    private listeners: Callback[] = [];
    connect(url: string) {
        
        if (this.source) return; // already connected

        this.source = new EventSource(`${config.httpUrl}${url}?sid=${tabSessionId}`);
        
        this.source.onmessage = async (e) => {
            const decoded = await decode(e.data);
            if (decoded === null) return;
            this.listeners.forEach((cb) => cb(decoded));
        };

        this.source.onerror = (err) => {
            console.error("SSE error:", err);
        };
    }

    subscribe(cb: Callback) {
        this.listeners.push(cb);

        return () => {
            this.listeners = this.listeners.filter((c) => c !== cb);
        };
    }

    close() {
        this.source?.close();
        this.source = null;
    }
}

export const sseManager = new SSEManager();