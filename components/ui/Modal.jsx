"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { iconButton } from "./styles";

// Uses the browser's own dialog, so focus stays inside and Escape closes it.
// Forms pass closeOnBackdrop={false} so a stray click can't throw away what was typed.
export default function Modal({ title, onClose, width = "max-w-xl", closeOnBackdrop = true, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector("[data-autofocus]")?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (ref.current && !ref.current.open) onClose();
      }}
      onMouseDown={(event) => {
        if (closeOnBackdrop && event.target === ref.current) onClose();
      }}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border border-line bg-surface p-0 text-fg backdrop:bg-black/60 ${width}`}
    >
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="min-w-0 break-words font-display text-3xl font-semibold leading-tight tracking-[-0.02em]">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className={iconButton}>
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
