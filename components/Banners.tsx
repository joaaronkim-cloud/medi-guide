"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Notice = { id: string; until: string; date: string; text: string; href: string; link: string };

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());

/**
 * Dated notices, shown as one "key dates" panel: the date large on the left,
 * the words and link on the right. Each one goes away after its date, or when
 * someone closes it. When none are left, the panel is gone too.
 */
export function Banners({ notices }: { notices: Notice[] }) {
  const [hidden, setHidden] = useState<string[]>([]);
  useEffect(() => {
    const gone = notices.filter((n) => {
      if (today() > n.until) return true;
      try { return localStorage.getItem(`notice-${n.id}`) === "closed"; } catch { return false; }
    }).map((n) => n.id);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads this browser's storage, which the server cannot see
    if (gone.length) setHidden(gone);
  }, [notices]);
  const close = (id: string) => {
    setHidden((h) => [...h, id]);
    try { localStorage.setItem(`notice-${id}`, "closed"); } catch { /* private mode */ }
  };
  const show = notices.filter((n) => !hidden.includes(n.id));
  if (!show.length) return null;
  return (
    <section aria-label="Dates to know" className="border-l-[3px] border-poppy bg-poppy-soft px-5 py-2 sm:px-6">
      {show.map((n, i) => (
        <div key={n.id} className={`relative py-4 pr-9 ${i ? "border-t border-line" : ""}`}>
          <p className="grid gap-x-5 gap-y-1 sm:grid-cols-[9.5rem_1fr] lg:grid-cols-[7.25rem_1fr]">
            <strong className="num block font-serif text-2xl font-semibold leading-tight text-poppy lg:text-xl">{n.date}</strong>
            <span>{n.text} <Link href={n.href} className="link">{n.link}</Link></span>
          </p>
          <button type="button" onClick={() => close(n.id)} aria-label={`Close notice: ${n.date}`} className="focus-ring print-hide absolute -right-3 top-3 flex h-11 w-11 shrink-0 items-center justify-center text-2xl leading-none">×</button>
        </div>
      ))}
    </section>
  );
}
