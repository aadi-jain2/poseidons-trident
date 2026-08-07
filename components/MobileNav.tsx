"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { primaryNav, utilityNav } from "@/lib/nav";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 min-w-11 items-center justify-center rounded border border-marine-400/40 px-3 py-2 text-sm font-medium text-foam-100"
      >
        <span aria-hidden="true" className="mr-2 font-mono text-xs">
          {open ? "close" : "menu"}
        </span>
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div
          id={menuId}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ocean-950 px-6 py-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg text-foam-100">Poseidon&apos;s Trident</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-11 min-w-11 rounded border border-marine-400/40 px-3 py-2 text-sm font-medium text-foam-100"
            >
              Close
            </button>
          </div>
          <nav aria-label="Primary" className="mt-10 flex flex-col gap-1">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="min-h-11 border-b border-ocean-800 py-3 font-serif text-2xl text-foam-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Utility" className="mt-8 flex flex-col gap-1">
            {utilityNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="min-h-11 py-2 font-mono text-sm uppercase tracking-wide text-marine-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
