/** Program cards and the short table. Both are drawn from data/programs.ts. */
import { program, type ProgramKey } from "@/data/programs";
import { telHref } from "@/lib/phone";
import { Out } from "./ui";
import { TelText } from "./TelText";
import Link from "next/link";

export function ProgramCard({ k, id, level = 3 }: { k: ProgramKey; id?: string; level?: 2 | 3 }) {
  const p = program(k);
  const H = level === 2 ? "h2" : "h3";
  return (
    <article id={id} className="sheet scroll-mt-24 break-inside-avoid">
      <H className="text-2xl">{p.name}</H>
      <p className="mt-3"><strong>Who it is for:</strong> <TelText text={p.who} /></p>
      <p className="mt-3"><strong>What you get:</strong> <TelText text={p.gives} /></p>
      <div className="slip">
        <p><strong>Do this next:</strong> <TelText text={p.next} /></p>
        {p.phone ? (
          <p className="mt-3">
            <a href={telHref(p.phone)} className="btn-primary">Call {p.phone}</a>
            <span className="mt-1.5 block text-base">{p.phoneLabel}</span>
          </p>
        ) : null}
        {p.web ? (
          <p className="mt-3">{p.web[1].startsWith("/") ? <Link className="link" href={p.web[1]}>{p.web[0]}</Link> : <Out href={p.web[1]}>{p.web[0]}</Out>}</p>
        ) : null}
      </div>
    </article>
  );
}

export function ProgramTable({ keys }: { keys: readonly ProgramKey[] }) {
  return (
    <table className="plain">
      <caption className="sr-only">Short list of programs and who to call</caption>
      <thead><tr><th scope="col">Program</th><th scope="col">Call or visit</th></tr></thead>
      <tbody>
        {keys.map((k) => {
          const p = program(k);
          return (
            <tr key={k}>
              <th scope="row" className="font-semibold">{p.name}</th>
              <td>
                {p.phone ? <a href={telHref(p.phone)} className="link whitespace-nowrap">{p.phone}</a>
                  : p.web ? (p.web[1].startsWith("/") ? <Link className="link" href={p.web[1]}>{p.web[0]}</Link> : <Out href={p.web[1]}>{p.web[0]}</Out>)
                  : "The number on your plan card"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Every fact key behind a list of programs, for the "last checked" line. */
export const factKeys = (keys: readonly ProgramKey[]) => [...new Set(keys.flatMap((k) => program(k).facts))];
