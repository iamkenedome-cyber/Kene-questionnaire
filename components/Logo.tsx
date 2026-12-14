import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Kene Questionnaire home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-heading text-lg font-bold text-white shadow-lg shadow-brand/30 transition-transform duration-300 group-hover:rotate-6">
        K
      </span>
      <span className="font-heading text-lg font-semibold tracking-tight">
        Kene <span className="text-brand">Questionnaire</span>
      </span>
    </Link>
  );
}
