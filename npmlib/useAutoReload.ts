// hooks/useAutoReload.ts
import { useEffect } from 'react';

export function useAutoReload(intervalMs: number = 30 * 60 * 1000) { // 30min default
  useEffect(() => {
    const interval = setInterval(() => {
      window.location.reload();
    }, intervalMs);
    return () => clearInterval(interval);
  }, [intervalMs]);
}
