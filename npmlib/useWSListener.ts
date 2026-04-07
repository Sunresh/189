import { useEffect } from 'react';
import { listenWS, removeWSListener } from "./ws/sendWS";

export function useWSListener(endpoint: string, handler: (payload: any) => void) {
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await listenWS(endpoint, handler);
      } catch (err) {
        console.error("[useWSListener] Failed to listen:", err);
      }
    })();
    return () => {
      active = false;
      (async () => {
        try {
          await removeWSListener(endpoint, handler);
        } catch (err) {
          console.error("[useWSListener] Failed to remove listener:", err);
        }
      })();
    };
  }, [endpoint, handler]);
}