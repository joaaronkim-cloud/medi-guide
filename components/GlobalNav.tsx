"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logomark } from "@/components/Logomark";

const NAV = [
  { label: "Medi-Cal in 2027", href: "/medi-cal-2027" },
  { label: "Local help", href: "/county" },
  { label: "By situation", href: "/by-situation" },
  { label: "What people miss", href: "/hidden-benefits" },
  { label: "About", href: "/about" },
] as const;

export function GlobalNav() {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const opened = useRef(false);

  // Opening the menu moves focus to its first link. Escape closes it and puts focus back on the button.
  useEffect(() => {
    if (!open) {
      if (opened.current) button.current?.focus();
      opened.current = false;
      return;
    }
    opened.current = true;
    menu.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenOn(null); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper print:hidden">
      <a href="#main" className="btn-primary sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-2 focus:z-50 focus:outline focus:outline-[3px] focus:outline-offset-2 focus:outline-focus">Skip to the page</a>
      <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="focus-ring -ml-1 flex min-h-11 items-center gap-2 px-1 font-serif text-2xl font-semibold tracking-[-0.012em] text-teal"><Logomark size={26} className="shrink-0" />MediGuide</Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((i) => (
            <Link key={i.href} href={i.href} aria-current={current(i.href)} className="nav-link">{i.label}</Link>
          ))}
          <Link href="/find-my-benefits" aria-current={current("/find-my-benefits")} className="btn-primary ml-2 !min-h-11 whitespace-nowrap !px-4 !py-2 !text-base">Check my benefits</Link>
        </nav>
        <button
          ref={button} type="button" aria-expanded={open} aria-controls="mobile-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="focus-ring min-h-11 rounded border border-ink px-4 font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav ref={menu} id="mobile-nav" aria-label="Main" className="border-t border-line px-5 pb-4 lg:hidden">
          {[{ label: "Check my benefits", href: "/find-my-benefits" }, ...NAV, { label: "How to apply", href: "/help" }].map((i) => (
            <Link key={i.href} href={i.href} aria-current={current(i.href)} onClick={() => setOpenOn(null)}
              className="focus-ring flex min-h-12 items-center border-b border-line text-lg font-medium decoration-teal decoration-2 underline-offset-[0.3em] aria-[current=page]:text-teal aria-[current=page]:underline">
              {i.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
