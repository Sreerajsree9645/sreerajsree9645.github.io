import { useRef, type ReactNode } from 'react';
import { useReveal } from '../../../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
}

export function Reveal({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useReveal(ref);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
