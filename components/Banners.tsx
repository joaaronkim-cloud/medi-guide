"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type Notice = { id: string; until: string; date: string; text: string; href: string; link: string };

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());

/** Dated notices. Each one goes away after its date, or when someone closes it. */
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
    <section aria-label="Dates to know" className="grid gap-4 md:grid-cols-2">
      {show.map((n) => (
        <div key={n.id} className="notice flex items-start justify-between gap-3">
          <p>
            <strong className="block text-poppy">{n.date}</strong>
            {n.text} <Link href={n.href} className="link">{n.link}</Link>
          </p>
          <button type="button" onClick={() => close(n.id)} aria-label={`Close notice: ${n.date}`} className="focus-ring -mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center text-2xl leading-none">×</button>
        </div>
      ))}
    </section>
  );
}
