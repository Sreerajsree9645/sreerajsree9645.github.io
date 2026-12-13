import type { ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Card.module.css';

interface CardProps {
  children: ReactNode;
  isInteractive?: boolean;
  className?: string;
}

export function Card({ children, isInteractive = false, className = '' }: CardProps) {
  const classes = cn(styles.card, isInteractive && styles.interactive, className);
  return <div className={classes}>{children}</div>;
}
