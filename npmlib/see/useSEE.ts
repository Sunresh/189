import { useEffect, useState } from "react";
import { sseManager } from "./sseManager";

export function useSSE(url: string) {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    sseManager.connect(url);
    const unsubscribe = sseManager.subscribe((msg) => {
      setData(msg);
    });
    return () => unsubscribe();
  }, [url]);
  return data;
}