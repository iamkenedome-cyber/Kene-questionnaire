import { Reveal } from "./Reveal";

const faqs = [
  { q: "Is Kene Questionnaire free to use?", a: "Pricing has not been decided yet. This page will be updated when it is." },
  { q: "Why must every quiz have exactly 10 questions?", a: "A fixed length keeps scores comparable across quizzes and stops incomplete tests from being published." },
  { q: "Can participants see the correct answers before they submit?", a: "No. Answer keys stay on the server until a submission is scored." },
  { q: "Do I need an account to take a questionnaire?", a: "That depends on the creator's settings. Public links can be answered without an account." },
  { q: "Can I share on WhatsApp without the app sending messages for me?", a: "Yes. WhatsApp opens with your invitation ready. You choose the contact and press send." },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-brand">FAQ</p>
        <h2 className="mt-3 text-center font-heading text-3xl font-bold tracking-tight sm:text-4xl">Questions people ask</h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.05}>
            <details className="group rounded-2xl border border-fg/10 bg-card p-5 transition-colors open:border-brand/50">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading font-semibold">
                {f.q}
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/15 text-brand transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
