"use client";

import { useRef, useState, useTransition } from "react";
import { submitFeedback, type FeedbackState } from "@/lib/feedback";
import { inputClass, labelClass } from "@/components/AuthShell";

const initial: FeedbackState = { ok: false, message: "" };

export function FeedbackForm({ pageUrl }: { pageUrl: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FeedbackState>(initial);
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await submitFeedback(initial, formData);
      setState(result);
      if (result.ok) formRef.current?.reset();
    });
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5">
      <input type="hidden" name="page_url" value={pageUrl} />

      {/* Honeypot: hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className={labelClass}>What would you like to share?</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {[
            { value: "review", label: "Review" },
            { value: "suggestion", label: "Suggestion" },
            { value: "problem", label: "Problem" },
          ].map((c, i) => (
            <label key={c.value} className="cursor-pointer">
              <input type="radio" name="category" value={c.value} required defaultChecked={i === 0} className="peer sr-only" />
              <span className="block rounded-xl border border-white/10 px-3 py-2.5 text-center text-sm transition peer-checked:border-brand peer-checked:bg-brand/20 peer-checked:text-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="subject" className={labelClass}>Subject</label>
        <input id="subject" name="subject" type="text" required minLength={3} maxLength={120} placeholder="A short title" className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={6} placeholder="Tell us what you think, what you'd like to see, or what went wrong." className={inputClass} />
      </div>

      <button type="submit" disabled={pending} className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/30 disabled:cursor-wait disabled:opacity-60">
        {pending ? "Sending..." : "Send feedback"}
      </button>

      {state.message && (
        <p role="status" className={`text-center text-sm ${state.ok ? "text-emerald-400" : "text-red-400"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
