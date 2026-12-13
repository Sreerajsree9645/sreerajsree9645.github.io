import { useEffect, useRef, useState } from 'react';

export function useScrollStop(delayMs = 300, isPaused = false): boolean {
  const [isScrolling, setIsScrolling] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const handleScroll = () => {
      if (isPausedRef.current) {
        return;
      }

      setIsScrolling(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        timeoutRef.current = null;
      }, delayMs);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, [delayMs]);

  return isScrolling && !isPaused;
}
