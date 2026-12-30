"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

export type PopupProps = {
  open: boolean;
  onClose: () => void;
  kicker?: string;
  title?: string;
  children: ReactNode;
  wide?: boolean;
  bare?: boolean;
};

/**
 * A paper "pop-up window" modal with spring physics, tape, and keyboard close.
 */
export function Popup({
  open,
  onClose,
  kicker,
  title,
  children,
  wide = false,
  bare = false,
}: PopupProps) {
  const reduced = useReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => windowRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={windowRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={title || kicker || "Popup"}
            className={`popup-window${wide ? " popup-window--wide" : ""}${bare ? " welcome-card" : ""}`}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.55, y: 60, rotate: -4 }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0, rotate: 0 }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.72, y: 40, rotate: 2 }
            }
            transition={
              reduced
                ? { duration: 0.12 }
                : { type: "spring", stiffness: 320, damping: 19, mass: 0.85 }
            }
          >
            {!bare && <span className="tape tape--top tape--blush" />}
            <button
              type="button"
              className="popup-close"
              onClick={onClose}
              aria-label="Tutup jendela"
            >
              <X size={17} strokeWidth={2.2} />
            </button>
            {kicker && <div className="popup-kicker">{kicker}</div>}
            {title && <h2 className="popup-title">{title}</h2>}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
