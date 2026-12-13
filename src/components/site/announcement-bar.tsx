"use client";

import { useEffect, useState } from "react";
import { announcements } from "@/lib/config";
import { CloseIcon } from "@/components/ui/icons";

const STORAGE_KEY = "traza.announcement.dismissed.v1";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setDismissed(window.localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % announcements.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className="relative z-50 bg-rust text-paper">
      <div className="container-x flex h-9 items-center justify-center gap-4">
        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.18em] xs:text-[11px]" aria-live="off">
          <span key={index} className="inline-block animate-fade-in">
            {announcements[index]}
          </span>
        </p>
        <button
          type="button"
          aria-label="Cerrar aviso"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-paper/70 transition hover:text-paper md:right-8"
          onClick={() => {
            setDismissed(true);
            window.localStorage.setItem(STORAGE_KEY, "1");
          }}
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
