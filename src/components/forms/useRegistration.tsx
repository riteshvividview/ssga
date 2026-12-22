"use client";

import { useState, type FormEvent } from "react";
import type { RegForm } from "@/constants/forms";

type Result = { kind: "error"; text: string } | { kind: "offline"; oldSite: boolean } | { kind: "received"; ref: string };

/** Opens PayU's page with the details the server prepared. */
function openPayU(url: string, fields: Record<string, string>) {
  const f = document.createElement("form");
  f.method = "post";
  f.action = url;
  for (const [name, value] of Object.entries(fields)) f.append(Object.assign(document.createElement("input"), { type: "hidden", name, value }));
  document.body.append(f);
  f.submit();
}

/** Sends a form to /api/register and acts on the answer: thank, pay, or say that it is not open. */
export function useRegistration(form: RegForm) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    data.set("form", form.id);
    setBusy(true);
    setResult(null);
    try {
      const r = await fetch("/api/register", { method: "POST", body: data });
      const a = await r.json();
      if (!r.ok) setResult({ kind: "error", text: a.error });
      else if (a.status === "pay") return openPayU(a.url, a.fields); // stays busy while PayU opens
      else if (a.status === "received") setResult({ kind: "received", ref: a.ref });
      else setResult({ kind: "offline", oldSite: a.oldSite });
    } catch {
      setResult({ kind: "error", text: "We could not reach the Ashram’s server. Please check your connection and try again." });
    }
    setBusy(false);
  };
  return { busy, result, submit, clear: () => setResult(null) };
}

/** The answer, under the button of any form. */
export function RegistrationResult({ form, result }: { form: RegForm; result: Result | null }) {
  const link = "underline underline-offset-4";
  return (
    <div role="status" aria-live="polite">
      {result && (
        <p className="mt-5 rounded-xl border border-current/25 bg-white p-4 leading-relaxed text-[#2b1a10]">
          {result.kind === "error" && result.text}
          {result.kind === "received" && (
            <>
              Thank you. The Ashram has received your registration and will contact you. Your reference is <strong className="whitespace-nowrap">{result.ref}</strong>.
            </>
          )}
          {result.kind === "offline" && (
            <>
              Online registration is not open on this page yet, and nothing has been sent or charged. Please{" "}
              {result.oldSite && form.legacy && (
                <>
                  use the <a href={form.legacy} target="_blank" rel="noreferrer" className={link}>Ashram’s current form</a> or{" "}
                </>
              )}
              call <a href={`tel:${form.phone.replace("-", "")}`} className={`${link} whitespace-nowrap`}>{form.phone}</a>.
            </>
          )}
        </p>
      )}
    </div>
  );
}

/** Hidden from people; robots fill it in and are ignored. */
export const Trap = () => <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[999rem] size-px opacity-0" />;
