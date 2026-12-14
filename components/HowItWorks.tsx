import { PenLine, Send, LineChart } from "lucide-react";
import { Reveal } from "./Reveal";

const steps = [
  { icon: PenLine, title: "Create", text: "Pick a template or start blank. Quizzes need exactly 10 questions." },
  { icon: Send, title: "Share", text: "Publish, then share your link on WhatsApp, Telegram, X, Facebook or by QR code." },
  { icon: LineChart, title: "Discover", text: "Watch responses arrive and review scores, charts, corrections and analytics." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">How it works</p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Three steps from idea to insight.</h2>
      </Reveal>
      <div className="relative mt-12 grid gap-6 md:grid-cols-3">
        {/* Connecting line on desktop */}
        <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent md:block" />
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12}>
            <div className="relative rounded-2xl border border-fg/10 bg-card p-6 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-lg shadow-brand/40">
                <s.icon size={24} />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted">Step {i + 1}</p>
              <h3 className="mt-1 font-heading text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
