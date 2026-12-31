"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { BOOKING_URL } from "@/lib/booking";

/**
 * Opens the Google Calendar booking page in a dialog whenever a link to
 * BOOKING_URL is clicked. The links are ordinary anchors, so they still reach
 * the booking page without JavaScript or when opened in a new tab.
 */
export default function BookingModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (
        !link ||
        link.getAttribute("href") !== BOOKING_URL ||
        link.target === "_blank"
      )
        return;
      e.preventDefault();
      setLoaded(false);
      setOpen(true);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    dialogRef.current?.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto p-0 w-[calc(100vw-1.5rem)] max-w-[1000px] h-[calc(100dvh-1.5rem)] max-h-[780px] rounded-3xl overflow-hidden bg-white text-ink-950 shadow-soft-lg backdrop:bg-ink-950/70"
    >
      {open && (
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between gap-4 pl-6 pr-4 py-4 border-b border-ink-950/10">
            <h2
              id="booking-title"
              className="font-display text-xl font-semibold"
            >
              Book a call
            </h2>
            <div className="flex items-center gap-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-teal-700 hover:text-teal-800"
              >
                Open in new tab
                <ArrowUpRight size={14} aria-hidden />
              </a>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close booking window"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-ink-950/5 transition-colors"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
          </div>
          <div className="relative flex-1">
            {!loaded && (
              <p className="absolute inset-x-6 top-10 text-center text-sm text-ink-800/70">
                Loading available times…
              </p>
            )}
            <iframe
              src={`${BOOKING_URL}?gv=true`}
              title="Choose a time for your call"
              onLoad={() => setLoaded(true)}
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
