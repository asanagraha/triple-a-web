"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "@/components/icons";

const emptySubscribe = () => () => {};

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  closeLabel?: string;
  children: ReactNode;
};

/**
 * Accessible side drawer (bottom sheet on mobile). Kept mounted through the
 * exit transition, with body scroll lock, Escape handling and focus return.
 */
export function Drawer({ open, onClose, eyebrow, title, closeLabel = "Close", children }: DrawerProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("[data-drawer-close]")
        ?.focus();
    }, 60);

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKey);
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="drawer-root fixed inset-0 z-[90]"
      data-open={open ? "true" : "false"}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={closeLabel}
        onClick={onClose}
        className="drawer-backdrop absolute inset-0 h-full w-full cursor-default bg-navy/55 backdrop-blur-[2px]"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="drawer-panel absolute inset-x-0 bottom-0 max-h-[88vh] overflow-y-auto border-t border-gold/40 bg-white shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:max-h-none sm:w-[440px] sm:border-l sm:border-t-0"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-navy/10 bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2
              id="drawer-title"
              className="mt-1 font-display text-xl text-navy"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            data-drawer-close
            onClick={onClose}
            aria-label={closeLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-navy/15 text-navy transition-[transform,background-color,border-color,color] duration-200 hover:rotate-90 hover:border-gold hover:bg-mist hover:text-gold active:scale-95"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 pb-10 pt-5 sm:px-7">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
