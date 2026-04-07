// hooks/useAndroid.ts

// make ready made for send and receive android javascript interface

import { useEffect, useRef } from "react";

type Listener = (payload: any) => void;

export function useAndroid() {
  const listeners = useRef<Record<string, Listener>>({});

  const isAndroid = () => {
    return typeof (window as any).Android !== "undefined";
  };

  // SEND → Android
  const send = (method: string, ...args: any[]) => {
    if (!isAndroid()) {
      console.warn("Android interface not available");
      return;
    }

    try {
      const android = (window as any).Android;

      if (android[method]) {
        return android[method](...args);
      } else {
        console.warn(`Android method ${method} not found`);
      }
    } catch (err) {
      console.error("Android call error:", err);
    }
  };

  // LISTEN ← Android
  const on = (type: string, callback: Listener) => {
    listeners.current[type] = callback;
  };

  const off = (type: string) => {
    delete listeners.current[type];
  };

  useEffect(() => {
    (window as any).receiveFromAndroid = (type: string, payload: any) => {
      try {
        let parsed = payload;

        if (typeof payload === "string") {
          try {
            parsed = JSON.parse(payload);
          } catch {
            parsed = payload;
          }
        }

        const handler = listeners.current[type];
        if (handler) handler(parsed);
      } catch (err) {
        console.error("Android message error:", err);
      }
    };

    return () => {
      delete (window as any).receiveFromAndroid;
    };
  }, []);

  return {
    send,
    on,
    off,
    isAndroid,
  };
}