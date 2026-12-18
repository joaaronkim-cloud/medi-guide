"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { COUNTIES } from "@/data/counties";
import type { PartnerSite } from "@/data/partners";
import { QUIZ_TEXT } from "@/data/quizText";
import { AGES, HAVES, MAX_HOUSEHOLD, MAX_INCOME, readPlanHash, SITUATIONS, type AgeBand, type Answers, type Have, type Lang, type Situation } from "@/lib/answers";
import { trackQuizEvent, type QuizStep } from "@/lib/analytics";

const loadResults = () => import("./Results");
const Results = dynamic(() => loadResults().then((m) => m.Results), {
  ssr: false,
  loading: () => <p className="min-h-[150vh] py-10 text-center text-xl" role="status">…</p>,
});

const STEPS: QuizStep[] = ["1-county", "2-age", "3-household", "4-income", "5-have", "6-situation", "7-immigration"];
/** Screen order. The saved order in lib/answers.ts can only be added to. */
const SHOWN_SITUATIONS = [...SITUATIONS].sort((a, b) => order(a) - order(b));
function order(s: Situation) { return s === "kids-14-18" ? 2.5 : SITUATIONS.indexOf(s); }

const LANG_KEY = "medi-lang";

type Draft = {
  county: string; age: AgeBand | ""; household: number;
  income: string; incomeMode: "amount" | "none" | "unsure" | "";
  haves: Have[]; situations: Situation[]; immigration: "yes" | "no" | "skip" | "";
};
const EMPTY: Draft = { county: "", age: "", household: 1, income: "", incomeMode: "", haves: [], situations: [], immigration: "" };

const toDraft = (a: Answers): Draft => ({
  county: a.county, age: a.age, household: a.household,
  income: a.income ? String(a.income) : "",
  incomeMode: a.income === null ? "unsure" : a.income === 0 ? "none" : "amount",
  haves: a.haves, situations: a.situations, immigration: "",
});

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

function Choice({ type, name, label, checked, onChange }: { type: "radio" | "checkbox"; name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="choice">
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

export function Quiz({ site, smsEnabled }: { site?: PartnerSite; smsEnabled: boolean }) {
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>({ ...EMPTY, county: site?.countySlug ?? "" });
  const [error, setError] = useState(false);
  const [done, setDone] = useState<{ answers: Answers; reopened: boolean } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const moved = useRef(false);
  const t = QUIZ_TEXT[lang];

  // Read the language choice and any saved plan from this browser only.
  useEffect(() => {
    const load = () => {
      const saved = readPlanHash(window.location.hash);
      const asked = new URLSearchParams(window.location.search).get("lang");
      let stored: string | null = null;
      try { stored = localStorage.getItem(LANG_KEY); } catch { /* private mode */ }
      const pick = saved?.lang ?? asked ?? stored;
      setLang(pick === "es" ? "es" : "en");
      if (saved) void loadResults(); else delete document.documentElement.dataset.plan;
      if (saved) { setDraft(toDraft(saved.answers)); setDone({ answers: saved.answers, reopened: true }); }
    };
    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    return () => { document.documentElement.lang = "en"; };
  }, [lang]);

  // The phone's own Back button goes back one question, not out of the quiz.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const s = (e.state as { quizStep?: number } | null)?.quizStep ?? 0;
      moved.current = true;
      setError(false);
      setDone(null);
      setStep(Math.min(s, STEPS.length - 1));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (step === STEPS.length - 2) void loadResults(); // ready before the last tap
    if (!moved.current) return;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step, done]);

  const set = (patch: Partial<Draft>) => { setError(false); setDraft((d) => ({ ...d, ...patch })); };
  const push = (s: number) => window.history.pushState({ ...window.history.state, quizStep: s }, "");

  const switchLang = () => {
    const to: Lang = lang === "en" ? "es" : "en";
    setLang(to);
    try { localStorage.setItem(LANG_KEY, to); } catch { /* private mode */ }
    trackQuizEvent("quiz_language_switched", { language: to });
  };

  const amount = Math.min(MAX_INCOME, Number(draft.income.replace(/[^\d.]/g, "")) || 0);
  const ready = [
    draft.county !== "", draft.age !== "", true,
    draft.incomeMode === "none" || draft.incomeMode === "unsure" || /\d/.test(draft.income), true, true, true,
  ][step];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!ready) return setError(true);
    if (!started.current) { started.current = true; trackQuizEvent("quiz_started"); }
    trackQuizEvent("quiz_step_completed", { step: STEPS[step] });
    moved.current = true;
    if (step < STEPS.length - 1) { push(step + 1); return setStep(step + 1); }
    trackQuizEvent("quiz_completed");
    push(STEPS.length);
    setDone({
      reopened: false,
      answers: {
        county: draft.county, age: draft.age || "19-59", household: draft.household,
        income: draft.incomeMode === "unsure" ? null : draft.incomeMode === "none" ? 0 : Math.round(amount),
        haves: draft.haves, situations: draft.situations,
        immigration: draft.immigration === "yes" ? true : draft.immigration === "no" ? false : null,
      },
    });
  };

  const back = () => {
    trackQuizEvent("quiz_back", { step: STEPS[step] });
    moved.current = true;
    if ((window.history.state as { quizStep?: number } | null)?.quizStep === step) return window.history.back();
    setError(false);
    setStep(step - 1);
  };

  const leaveResults = (clear: boolean) => {
    moved.current = true;
    started.current = false;
    window.history.replaceState({ ...window.history.state, quizStep: 0 }, "", window.location.pathname + window.location.search);
    if (clear) setDraft({ ...EMPTY, county: site?.countySlug ?? "" });
    setDone(null);
    setStep(0);
  };

  const langButton = (
    <button type="button" onClick={switchLang} lang={lang === "en" ? "es" : "en"} className="btn-quiet shrink-0 print:hidden">{t.switchTo}</button>
  );

  if (done) {
    return (
      <Results answers={done.answers} reopened={done.reopened} lang={lang} site={site} smsEnabled={smsEnabled} headingRef={heading}
        langButton={langButton} onChange={() => leaveResults(false)} onRestart={() => leaveResults(true)} />
    );
  }

  const q = Object.values(t.q)[step];
  const groups: ReactNode[] = [
    <select key="c" id="county" aria-label={q.h} className="field" value={draft.county} onChange={(e) => set({ county: e.target.value })}>
      <option value="">{t.pickCounty}</option>
      {COUNTIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
    </select>,
    AGES.map((a) => <Choice key={a} type="radio" name="age" label={t.ages[a]} checked={draft.age === a} onChange={() => set({ age: a })} />),
    <div key="h" className="flex items-center gap-5">
      <button type="button" className="btn-quiet h-16 w-16 !text-3xl" aria-label={t.fewer} disabled={draft.household <= 1} onClick={() => set({ household: draft.household - 1 })}>−</button>
      <output className="min-w-[7.5rem] text-center text-2xl font-semibold" aria-live="polite">{t.people(draft.household)}</output>
      <button type="button" className="btn-quiet h-16 w-16 !text-3xl" aria-label={t.more} disabled={draft.household >= MAX_HOUSEHOLD} onClick={() => set({ household: draft.household + 1 })}>+</button>
    </div>,
    <div key="i" className="grid gap-3">
      <label className="block">
        <span className="mb-2 block font-medium">{t.incomeLabel}</span>
        <span className="relative block">
          <span aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">$</span>
          <input className="field pl-9" inputMode="decimal" autoComplete="off" maxLength={9} value={draft.income}
            onChange={(e) => set({ income: e.target.value, incomeMode: "amount" })} />
        </span>
      </label>
      <Choice type="radio" name="income" label={t.noIncome} checked={draft.incomeMode === "none"} onChange={() => set({ incomeMode: "none", income: "" })} />
      <Choice type="radio" name="income" label={t.notSure} checked={draft.incomeMode === "unsure"} onChange={() => set({ incomeMode: "unsure", income: "" })} />
    </div>,
    HAVES.map((h) => <Choice key={h} type="checkbox" name="have" label={t.haves[h]} checked={draft.haves.includes(h)} onChange={() => set({ haves: toggle(draft.haves, h) })} />),
    SHOWN_SITUATIONS.map((s) => <Choice key={s} type="checkbox" name="situation" label={t.situations[s]} checked={draft.situations.includes(s)} onChange={() => set({ situations: toggle(draft.situations, s) })} />),
    (["yes", "no", "skip"] as const).map((v) => <Choice key={v} type="radio" name="immigration" label={t[v]} checked={draft.immigration === v} onChange={() => set({ immigration: v })} />),
  ];

  return (
    <main id="main" className="mx-auto w-full max-w-2xl px-5 pb-16 pt-6 sm:px-8 sm:pt-10">
      {site ? <p className="mb-5 border-l-4 border-teal bg-teal-soft px-4 py-3 text-xl font-semibold">{t.r.atSite(site.name)}</p> : null}
      <div className="flex items-start justify-between gap-4">
        <h1 className={step === 0 ? "text-[1.75rem] sm:text-4xl" : "pt-2 font-sans text-lg !font-medium text-muted"}>{t.title}</h1>
        {langButton}
      </div>
      {step === 0 ? <p className="mt-3">{t.intro}</p> : null}

      <form onSubmit={submit} noValidate className="mt-6 border-t border-line pt-6">
        <p className="num text-base font-medium text-muted">{t.progress(step + 1, STEPS.length)}</p>
        {/* Track edged in muted ink and filled in teal, both well over 3:1 on the page. */}
        <div aria-hidden className="mt-2 h-2.5 overflow-hidden rounded-sm border border-muted bg-white"><div className="h-full bg-teal" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
        <h2 ref={heading} tabIndex={-1} className="mt-6 text-2xl outline-none sm:text-3xl">{q.h}</h2>
        <p id="hint" className="mt-2 text-muted">{q.hint}</p>
        <div key={step} role="group" aria-label={q.h} aria-describedby="hint" className="mt-5 grid gap-3">{groups[step]}</div>
        <p role="alert" className="mt-4 min-h-7 font-semibold text-poppy">{error ? t.needAnswer : ""}</p>
        <div className="mt-2 flex gap-3">
          {step > 0 ? <button type="button" onClick={back} className="btn-quiet">{t.back}</button> : null}
          <button type="submit" className="btn-primary flex-1 sm:flex-none sm:px-12">{step === STEPS.length - 1 ? t.finish : t.next}</button>
        </div>
      </form>
    </main>
  );
}
