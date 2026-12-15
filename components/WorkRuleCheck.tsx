"use client";

import { useRef, useState } from "react";
import { EXEMPT, WAYS } from "@/data/medical2027";

type Age = "in" | "out" | "";

/** Three questions. Nothing is saved, sent or counted. */
export function WorkRuleCheck() {
  const [age, setAge] = useState<Age>("");
  const [reasons, setReasons] = useState<string[]>([]);
  const [meets, setMeets] = useState<"yes" | "no" | "unsure" | "">("");
  const [shown, setShown] = useState(false);
  const out = useRef<HTMLDivElement>(null);

  const answer =
    age === "out" ? { h: "The work rule likely does not apply to you.", p: "It covers adults ages 19 to 64. You still need to renew your Medi-Cal, so open your letters." }
    : reasons.length ? { h: "You are likely excused from the work rule.", p: "Tell your county which reason fits you, and ask what proof they need. The state may already know, but do not count on it. You still need to renew your Medi-Cal." }
    : meets === "yes" ? { h: "You likely already meet the work rule.", p: "Start keeping proof now. Save pay stubs, schedules and volunteer logs in one place, even photos on your phone." }
    : { h: "The work rule may affect you.", p: "Call your county before your next renewal. Ask two things: \"Am I excused?\" and \"What counts for me?\" Doctors can help too, if a health problem keeps you from working." };

  const radio = (name: string, label: string, checked: boolean, on: () => void) => (
    <label className="choice"><input type="radio" name={name} checked={checked} onChange={() => { on(); setShown(false); }} /><span>{label}</span></label>
  );

  return (
    <form className="sheet print:hidden" onSubmit={(e) => { e.preventDefault(); setShown(true); requestAnimationFrame(() => out.current?.focus()); }}>
      <p className="text-base text-muted">Your answers stay on this page. Nothing is saved or sent.</p>
      <fieldset className="mt-5">
        <legend className="text-xl font-semibold">1. How old are you?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {radio("age", "19 to 64", age === "in", () => setAge("in"))}
          {radio("age", "Under 19, or 65 and older", age === "out", () => setAge("out"))}
        </div>
      </fieldset>
      <fieldset className="mt-8">
        <legend className="text-xl font-semibold">2. Is any of this true for you?</legend>
        <p className="mt-1 text-muted">Check all that fit. If none, go on.</p>
        <div className="mt-3 grid gap-3">
          {EXEMPT.map((x) => (
            <label key={x} className="choice">
              <input type="checkbox" checked={reasons.includes(x)} onChange={() => { setShown(false); setReasons(reasons.includes(x) ? reasons.filter((r) => r !== x) : [...reasons, x]); }} />
              <span>{x}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-8">
        <legend className="text-xl font-semibold">3. Do you do any of these in a normal month?</legend>
        <ul className="list mt-2">{WAYS.map((w) => <li key={w}>{w}</li>)}</ul>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {radio("meets", "Yes", meets === "yes", () => setMeets("yes"))}
          {radio("meets", "No", meets === "no", () => setMeets("no"))}
          {radio("meets", "Not sure", meets === "unsure", () => setMeets("unsure"))}
        </div>
      </fieldset>
      <button type="submit" className="btn-primary mt-6" disabled={!age || (age === "in" && !reasons.length && !meets)}>See my answer</button>
      <div ref={out} tabIndex={-1} aria-live="polite" className="outline-none">
        {shown ? (
          <div className="slip">
            <p className="font-serif text-2xl font-semibold">{answer.h}</p>
            <p className="mt-2">{answer.p}</p>
            <p className="mt-2 text-base">This is a guide, not a decision. Your county decides.</p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
