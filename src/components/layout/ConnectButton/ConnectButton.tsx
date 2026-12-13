import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useRef, useState, type FocusEvent } from 'react';
import { LuMessageSquare, LuX } from 'react-icons/lu';
import { useScrollStop } from '../../../hooks/useScrollStop';
import type { ContactMethod } from '../../../types/portfolio';
import { cn } from '../../../utils/cn';
import { getContactIcon } from '../../../utils/contactIcons';
import styles from './ConnectButton.module.css';

interface ConnectButtonProps {
  contacts: ContactMethod[];
}

export function ConnectButton({ contacts }: ConnectButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();

  const isScrolling = useScrollStop(300, isOpen || isFocused);
  const isHidden = isScrolling && !isOpen && !isFocused;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!containerRef.current?.contains(nextTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(styles.wrapper, isHidden && styles.hidden)}
      onFocus={() => {
        setIsFocused(true);
      }}
      onBlur={handleBlur}
    >
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id={menuId}
            role="region"
            aria-label="Contact channels"
            className={styles.popover}
            initial={{ opacity: 0, y: 16, scaleY: 0.86 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: 16, scaleY: 0.86 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {contacts.map((contact) => {
              const Icon = getContactIcon(contact.id);
              return (
                <a
                  key={contact.id}
                  href={contact.href}
                  className={styles.channelButton}
                  aria-label={`${contact.label}: ${contact.value}`}
                  title={`${contact.label}: ${contact.value}`}
                  target={contact.isExternal ? '_blank' : undefined}
                  rel={contact.isExternal ? 'noopener noreferrer' : undefined}
                  onClick={() => {
                    setIsOpen(false);
                  }}
                >
                  <Icon className={styles.channelIcon} aria-hidden={true} />
                </a>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        onClick={() => {
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={isOpen ? 'Close connect menu' : "Let's connect"}
        tabIndex={isHidden ? -1 : 0}
      >
        {isOpen ? (
          <LuX className={styles.triggerIcon} aria-hidden={true} />
        ) : (
          <LuMessageSquare className={styles.triggerIcon} aria-hidden={true} />
        )}
        <span>{isOpen ? 'Close' : "Let's connect"}</span>
      </button>
    </div>
  );
}
