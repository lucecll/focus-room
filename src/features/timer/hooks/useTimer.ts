import { useCallback, useEffect, useState } from 'react';

interface UseTimerReturn {
  remainingTime: number;
  isRunning: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
}

export function useTimer(duration: number): UseTimerReturn {
  const [remainingTime, setRemainingTime] = useState(duration);
  const [endTime, setEndTime] = useState<number | null>(null);

  const isRunning = endTime !== null;

  useEffect(() => {
    setEndTime(null);
    setRemainingTime(duration);
  }, [duration]);

  const start = useCallback(() => {
    if (endTime !== null || remainingTime <= 0) return;

    setEndTime(Date.now() + remainingTime * 1000);
  }, [endTime, remainingTime]);

  const pause = useCallback(() => {
    if (endTime === null) return;

    setRemainingTime(
      Math.max(0, Math.ceil((endTime - Date.now()) / 1000)),
    );

    setEndTime(null);
  }, [endTime]);

  const reset = useCallback(() => {
    setEndTime(null);
    setRemainingTime(duration);
  }, [duration]);

  useEffect(() => {
    if (endTime === null) return;

    const interval = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000),
      );

      setRemainingTime(remaining);

      if (remaining === 0) {
        setEndTime(null);
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [endTime]);

  return {
    remainingTime,
    isRunning,
    start,
    pause,
    reset,
  };
}
