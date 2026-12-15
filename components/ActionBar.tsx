"use client";

import { useState } from "react";
import type { County } from "@/data/counties";
import { QUIZ_TEXT } from "@/data/quizText";
import { encodePlan, type Answers, type Lang } from "@/lib/answers";
import { trackQuizEvent } from "@/lib/analytics";
import type { Plan } from "@/lib/eligibility";
import { emailBody, mailHref, smsBody, smsHref } from "@/lib/planText";
import { Qr } from "./Qr";

type Props = { plan: Plan; answers: Answers; county: County; lang: Lang; url: string; siteSlug?: string; smsEnabled: boolean; showImmigrationNote: boolean };

export function ActionBar({ plan, answers, county, lang, url, siteSlug, smsEnabled, showImmigrationNote }: Props) {
  const t = QUIZ_TEXT[lang].r;
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "failed">("idle");

  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); }
    catch { document.getElementById("plan-link")?.focus(); }
  };

  const send = async () => {
    setStatus("busy");
    try {
      const res = await fetch("/api/send-plan", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone, plan: encodePlan(answers), lang, site: siteSlug }),
      });
      setStatus(res.ok ? "sent" : "failed");
      if (res.ok) setPhone("");
    } catch { setStatus("failed"); }
  };

  return (
    <section aria-labelledby="keep" className="mt-8 border-y border-line py-6 print:hidden">
      <h2 id="keep" className="text-xl">{t.saveTitle}</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-4">
        <button type="button" className="btn-quiet !px-3" aria-expanded={open} aria-controls="save-panel"
          onClick={() => { if (!open) trackQuizEvent("plan_saved"); setOpen(!open); }}>{t.save}</button>
        <a className="btn-quiet !px-3" href={smsHref(smsBody(plan, county, lang, url))} onClick={() => trackQuizEvent("plan_texted")}>{t.text}</a>
        <button type="button" className="btn-quiet !px-3" onClick={() => { trackQuizEvent("plan_printed"); window.print(); }}>{t.print}</button>
        <a className="btn-quiet !px-3" href={mailHref(lang === "es" ? "Mi plan de beneficios" : "My benefits plan", emailBody(plan, county, lang, url))} onClick={() => trackQuizEvent("plan_emailed")}>{t.email}</a>
      </div>
      {open ? (
        <div id="save-panel" className="mt-5 grid gap-5 sm:grid-cols-[1fr_11rem]">
          <div>
            <input id="plan-link" readOnly value={url} aria-label={t.save} onFocus={(e) => e.currentTarget.select()} className="field !text-base" />
            <button type="button" onClick={copy} className="btn-primary mt-3">{copied ? t.copied : t.copy}</button>
            <span role="status" className="sr-only">{copied ? t.copied : ""}</span>
            <p className="mt-4 text-base">{t.saveHelp} {showImmigrationNote ? t.immigrationNotSaved : ""}</p>
          </div>
          <div className="max-w-44">
            <Qr value={url} label={t.qr} className="w-full border border-line" />
            <p className="mt-2 text-base">{t.qr}</p>
          </div>
        </div>
      ) : null}
      {smsEnabled ? (
        <form className="mt-5" onSubmit={(e) => { e.preventDefault(); void send(); }}>
          <label htmlFor="sms-phone" className="font-medium">{t.sendSmsLabel}</label>
          <div className="mt-2 flex flex-wrap gap-3">
            <input id="sms-phone" type="tel" inputMode="tel" autoComplete="tel-national" required value={phone} onChange={(e) => setPhone(e.target.value)} className="field max-w-xs" />
            <button type="submit" disabled={status === "busy"} className="btn-primary">{t.sendSms}</button>
          </div>
          <p className="mt-2 text-base text-muted">{t.sendSmsHelp}</p>
          <p role="status" className="font-semibold">{status === "sent" ? t.sent : status === "failed" ? t.sendFailed : ""}</p>
        </form>
      ) : null}
    </section>
  );
}
