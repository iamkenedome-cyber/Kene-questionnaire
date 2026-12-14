"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Animated background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 animate-drift rounded-full bg-brand/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-40 h-72 w-72 animate-drift rounded-full bg-lavender/20 blur-3xl [animation-delay:-6s]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:pt-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Powered by KeneTech
          </motion.span>

          <motion.h1 variants={item} className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Build questionnaires and quizzes that{" "}
            <span className="text-gradient">people actually answer.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Create surveys and quizzes in minutes, share them on WhatsApp, and see instant results,
            corrections and analytics. Built in Nigeria, made for the world.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white shadow-xl shadow-brand/30 transition-all hover:-translate-y-0.5 hover:shadow-brand/50">
              Create your questionnaire
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/explore" className="inline-flex items-center justify-center gap-2 rounded-full border border-fg/15 px-6 py-3.5 font-semibold transition-all hover:border-brand hover:text-brand">
              <Compass size={18} />
              Explore questionnaires
            </Link>
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["Exactly 10 questions", "Instant quiz scoring", "WhatsApp sharing"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-brand" /> {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Product preview card with floating animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="animate-float rounded-3xl border border-fg/10 bg-card p-5 shadow-2xl shadow-brand/20 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-widest text-muted">Quiz result</p>
              <span className="rounded-full bg-brand/15 px-2.5 py-1 text-xs font-semibold text-brand">Live</span>
            </div>
            <p className="mt-3 font-heading text-2xl font-bold">Mathematics Check</p>
            <div className="mt-6 flex items-center gap-6">
              <svg viewBox="0 0 120 120" className="h-28 w-28 shrink-0 -rotate-90" aria-label="70 percent correct">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgb(var(--fg) / 0.1)" strokeWidth="14" />
                <motion.circle
                  cx="60" cy="60" r="50" fill="none" stroke="#795BFF" strokeWidth="14" strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 50}
                  initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 50 * 0.3 }}
                  transition={{ duration: 1.6, delay: 0.9, ease: "easeOut" }}
                />
              </svg>
              <div className="space-y-3 text-sm">
                <p><span className="font-heading text-3xl font-bold text-brand">7/10</span></p>
                <p className="text-muted">70% correct</p>
                <div className="flex gap-3 text-xs">
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-500">7 correct</span>
                  <span className="rounded-full bg-red-500/15 px-2.5 py-1 text-red-500">3 incorrect</span>
                </div>
              </div>
            </div>
            <p className="mt-5 text-xs text-muted">Preview only. Sample data, not a real result.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
