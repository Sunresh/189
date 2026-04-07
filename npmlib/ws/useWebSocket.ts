import { useEffect } from "react";
import { wsManager } from "./WebSocketManager";
import { buildWsUrl } from "./wshosthelp";
export function useWebSocket(path: string) {
  useEffect(() => {
    let isMounted = true;
    let url = "";
    async function setup() {
      try {
        url = await buildWsUrl(path);
        const socket = wsManager.getSocket(url, async (message: any) => { },
          {
            heartbeatInterval: 30000,
            maxReconnectDelay: 10000,
          }
        );
        socket.connect();
      } catch (err) {
        console.error("[useWebSocket] Failed to build URL:", err);
        return;
      }
    }
    setup();
    return () => {
      isMounted = false;
    };
  }, [path]);
}
