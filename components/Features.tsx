import { ClipboardList, Trophy, Share2, BarChart3, ShieldCheck, Smartphone } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  { icon: ClipboardList, title: "Smart builder", text: "Twelve question types, drag-friendly ordering, and a live preview before you publish." },
  { icon: Trophy, title: "Instant quiz results", text: "Scores, a pie chart and corrections appear the moment a participant submits." },
  { icon: Share2, title: "WhatsApp first", text: "One tap opens WhatsApp with your title and link ready to send to any contact or group." },
  { icon: BarChart3, title: "Analytics and leaderboards", text: "See response trends, answer distributions and a ranked leaderboard for every quiz." },
  { icon: ShieldCheck, title: "Secure by design", text: "Scores are calculated on the server, answer keys stay hidden, and private data stays private." },
  { icon: Smartphone, title: "Made for phones", text: "Every screen works smoothly on Android, iPhone, tablet and desktop." },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">Features</p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Everything you need, nothing you don&apos;t.</h2>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06}>
            <div className="group h-full rounded-2xl border border-fg/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:rotate-6">
                <f.icon size={22} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
              }
