import Image from "next/image";
import Link from "next/link";
import { Banners, type Notice } from "@/components/Banners";
import { Photo } from "@/components/Photo";
import { Out } from "@/components/ui";
import { Chevron } from "@/components/Chevron";
import { FACTS as F, formatDate, money } from "@/data/facts";
import { PARTNERS } from "@/data/partners";
import type { PhotoId } from "@/data/photos";
import { IMPACT, QUOTES } from "@/data/socialProof";
import { SITE } from "@/lib/site";

/** Rebuilt once a day so dated notices come down on time. */
export const revalidate = 86400;

const NOTICES: Notice[] = [
  {
    id: "open-enrollment-2027", until: F.ccEnd.value, date: `By ${formatDate(F.ccEnd.value)}`,
    text: "Sign up for a 2027 health plan through Covered California.", href: "/help#covered-california", link: "How to sign up",
  },
  {
    id: "medi-cal-2027", until: F.wrHoldHarmless.value, date: `From ${formatDate(F.wrStartNew.value)}`,
    text: "Medi-Cal has a new work rule for some adults.", href: "/medi-cal-2027", link: "See if it affects you",
  },
];

const SITUATIONS: { photo: PhotoId; title: string; text: string; href: string }[] = [
  { photo: "baby", title: "I'm pregnant or have a new baby", text: "Care for a full year after birth, and food for both of you.", href: "/by-situation#pregnant" },
  { photo: "mail", title: "I lost a job", text: `You have ${F.ccSepDays.value} days to act on health coverage.`, href: "/by-situation#job-loss" },
  { photo: "senior", title: "I'm turning 65", text: "When to sign up, and how to pay less for Medicare.", href: "/by-age/seniors" },
  { photo: "bus", title: "I don't have stable housing", text: "You can get help without an address.", href: "/by-situation#homelessness" },
  { photo: "family", title: "My family has mixed immigration status", text: "What children can get, and what changed in 2026.", href: "/by-situation#immigration" },
  { photo: "care", title: "I take care of someone", text: "The state may pay for hours of care at home, even by family.", href: "/hidden-benefits#ihss" },
];

const MISSED: { name: string; value: string; text: string; href: string; source: string }[] = [
  { name: "Medicare Savings Program", value: `${money(F.partB2027.value)} a month`, text: "The state pays your 2027 Medicare Part B premium if your income is low enough.", href: "/hidden-benefits#medicare-savings", source: F.partB2027.sourceUrl },
  { name: "CalFresh", value: `up to ${money(F.cfMax.value[0])} a month`, text: `That is the most for one person. A family of four can get up to ${money(F.cfMax.value[3])} for food.`, href: "/hidden-benefits#calfresh", source: F.cfMax.sourceUrl },
  { name: "SSI", value: `up to ${money(F.ssiSingle.value)} a month`, text: "Cash in 2027 for people 65 or older, or with a disability, who have very little. California adds more.", href: "/by-situation#disability", source: F.ssiSingle.sourceUrl },
  { name: "Rides to the doctor", value: "free with Medi-Cal", text: "Your health plan can send a ride when you have no other way to get to a visit.", href: "/hidden-benefits#nemt", source: F.mcRides.sourceUrl },
];

/** Set in next.config.ts when public/images/aaron.jpg exists. */
const hasPortrait = process.env.HAS_PORTRAIT === "yes";

export default function HomePage() {
  const now = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
  const partners = PARTNERS.filter((p) => p.showAsPartner);
  const siteLd = {
    "@context": "https://schema.org", "@type": "WebSite", name: "MediGuide.health", url: SITE, inLanguage: ["en", "es"],
    description: "Free California benefits checker. An independent, student-built project. Not affiliated with MediGuide International or any government agency.",
  };
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-5 pb-20 sm:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />

      {/* Two columns from 1024px: the start button on the left, key dates on the right. Same order when read top to bottom. */}
      <div className="pb-10 pt-10 sm:pt-16 lg:flex lg:items-start lg:gap-12">
        <section className="lg:min-w-0 lg:flex-1">
          <h1 className="max-w-[20ch] text-[2.1rem] leading-[1.12] sm:text-[3.4rem] lg:text-[3.1rem]">
            Many Californians are missing benefits worth hundreds of dollars a month.
          </h1>
          <p className="mt-5 text-xl sm:text-2xl">Find yours in about 3 minutes. Free and private, in English or Spanish.</p>
          <p className="mt-7"><Link href="/find-my-benefits" className="btn-primary print-hide w-full !text-xl sm:w-auto sm:px-10">Check my benefits</Link></p>
          {/* The first sentence of the footer note, here where people decide whether to start. */}
          <p className="mt-3 text-base text-muted">MediGuide.health is a free guide built by a student in California.</p>
          <p className="mt-3"><Link href="/partners" className="link inline-flex min-h-11 items-center">Helping someone else? Start here</Link></p>
        </section>
        <div className="mt-10 lg:mt-3 lg:w-[24rem] lg:shrink-0 xl:w-[27rem] empty:hidden">
          <Banners notices={NOTICES.filter((n) => now <= n.until)} />
        </div>
      </div>

      <section className="mt-10" aria-labelledby="where">
        <h2 id="where" className="text-[1.75rem] sm:text-4xl">Start from where you are</h2>
        {/* Phones: a short list with small square photos. Wider: a grid of cards. Each card is one link. */}
        <ul className="mt-5 divide-y divide-line border-y border-line sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-x-7 sm:gap-y-10 sm:divide-y-0 sm:border-0 lg:grid-cols-3">
          {SITUATIONS.map((s) => (
            <li key={s.href} className="card group relative grid grid-cols-[6rem_1fr] gap-x-4 py-4 sm:block sm:py-0">
              <Photo id={s.photo} className="row-span-2 h-24 w-24 sm:mb-3 sm:aspect-[3/2] sm:h-auto sm:w-full" sizes="(max-width: 640px) 96px, (max-width: 1024px) 50vw, 310px" />
              <h3 className="self-end text-xl"><Link href={s.href} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[0.18em] group-focus-within:underline">{s.title}<Chevron /></Link></h3>
              <p className="mt-1 self-start">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-y border-line py-12 sm:flex sm:gap-10" aria-labelledby="why">
        {hasPortrait ? <Image src="/images/aaron.jpg" alt="Aaron Kim" width={220} height={260} className="mb-5 w-40 rounded object-cover sm:w-52" /> : null}
        <div>
          <h2 id="why" className="text-[1.75rem] sm:text-4xl">Why I built this</h2>
          <div className="mt-4 space-y-4 text-xl">
            <p>I&apos;m Aaron, an undergraduate at UC Davis. I kept seeing the same gap. Millions of Californians can get health coverage and never do, because no one told them what they qualify for in words that make sense.</p>
            <p>The programs exist. The money exists. The hard part is knowing where to start. So I made a place to start.</p>
            <p>No one pays me to send you anywhere. There are no ads here, and I do not collect your answers.</p>
          </div>
          <p className="mt-4"><Link href="/about" className="link">More about me and how I check the facts</Link></p>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="miss">
        <h2 id="miss" className="text-[1.75rem] sm:text-4xl">What people usually miss</h2>
        {/* Amounts sit in a fixed, right-aligned column of same-width numerals, so they line up. */}
        <ul className="mt-5 border-t border-line" aria-describedby="miss-note">
          {MISSED.map((m) => (
            <li key={m.name} className="max-w-none border-b border-line py-6 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-8">
              <p className="num font-serif text-2xl font-semibold text-teal sm:text-right">{m.value}</p>
              <div>
                <h3 className="font-sans text-xl"><Link href={m.href} className="link">{m.name}</Link></h3>
                <p className="mt-1">{m.text} <span className="text-base"><Out href={m.source} label={`Source for ${m.name}`}>Source<span className="sr-only"> for {m.name}</span></Out></span></p>
              </div>
            </li>
          ))}
        </ul>
        <p id="miss-note" className="mt-2 text-base text-muted sm:pl-[17rem]">These are the most each program pays, not what you will get. The check gives you an estimate for your household.</p>
        <p className="mt-6"><Link href="/hidden-benefits" className="btn-quiet">See all of them</Link></p>
      </section>

      {/* These three stay hidden until data/socialProof.ts and data/partners.ts have real entries. */}
      {IMPACT.length ? (
        <section className="mt-16" aria-labelledby="impact">
          <h2 id="impact" className="text-[1.75rem]">So far</h2>
          <ul className="mt-4 grid gap-6 sm:grid-cols-3">{IMPACT.map((i) => <li key={i.label}><strong className="block font-serif text-3xl text-teal">{i.value.toLocaleString("en-US")}</strong>{i.label}<span className="block text-base text-muted">As of {formatDate(i.asOf)}</span></li>)}</ul>
        </section>
      ) : null}
      {QUOTES.length ? (
        <section className="mt-16" aria-labelledby="quotes">
          <h2 id="quotes" className="text-[1.75rem]">What people told me</h2>
          <div className="mt-4 grid gap-8 sm:grid-cols-2">{QUOTES.map((q) => <figure key={q.quote}><blockquote className="text-xl">{q.quote}</blockquote><figcaption className="mt-2 text-muted">{q.name}{q.place ? `, ${q.place}` : ""}</figcaption></figure>)}</div>
        </section>
      ) : null}
      {partners.length ? (
        <section className="mt-16" aria-labelledby="sites">
          <h2 id="sites" className="text-[1.75rem]">Used at</h2>
          <ul className="list mt-4">{partners.map((p) => <li key={p.slug}>{p.name}</li>)}</ul>
        </section>
      ) : null}
    </main>
  );
}
