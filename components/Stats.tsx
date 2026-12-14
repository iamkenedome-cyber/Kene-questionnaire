import { Reveal } from "./Reveal";

// Placeholder until real database values exist (Stage 5). Clearly labelled, per the brief.
const stats = [
  { label: "Questionnaires created" },
  { label: "Quiz attempts" },
  { label: "Responses collected" },
];

export function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Reveal>
        <div className="grid gap-4 rounded-3xl border border-fg/10 bg-card p-6 sm:grid-cols-3 sm:p-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-4xl font-bold text-brand">—</p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-muted">Live platform statistics appear here once real data exists.</p>
      </Reveal>
    </section>
  );
}
