"use client";

export function PrintButton({ label = "Print this page" }: { label?: string }) {
  return <button type="button" className="btn-quiet print:hidden" onClick={() => window.print()}>{label}</button>;
}
