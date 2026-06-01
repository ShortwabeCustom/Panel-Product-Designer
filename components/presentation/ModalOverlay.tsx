"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ReactNode, useEffect } from "react";

interface ModalOverlayProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
}

export function ModalOverlay({
  open,
  onClose,
  title,
  eyebrow,
  children,
}: ModalOverlayProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg surface rounded-2xl p-7 shadow-card"
          >
            {eyebrow && (
              <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-electric-400 mb-3">
                {eyebrow}
              </p>
            )}
            {title && (
              <h3 className="font-display text-display-sm text-fog-50 mb-4">
                {title}
              </h3>
            )}
            <div className="text-fog-300 text-body-sm leading-relaxed">
              {children}
            </div>
            <button
              onClick={onClose}
              className="absolute top-3 right-3 h-8 w-8 rounded-full hairline text-fog-400 hover:text-fog-50 transition flex items-center justify-center"
              aria-label="Cerrar"
            >
              ×
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
