import { useCallback, useEffect, useRef, useState } from "react";

interface ToastState {
  id: number;
  message: string;
}

export function useToast(duration = 2200) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current === null) return;
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const showToast = useCallback((message: string) => {
    clearTimer();
    setToast({ id: Date.now(), message });
    timerRef.current = window.setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, duration);
  }, [clearTimer, duration]);

  return { toast, showToast };
}
