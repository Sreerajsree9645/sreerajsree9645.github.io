import { useRef, type ReactNode } from 'react';
import { useReveal } from '../../../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useReveal(ref, delayMs);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
