// Save as: components/AuthShell.tsx (replaces the Stage 1 version)
// Shows the photo at public/auth-hero.jpg behind the form, faded into Midnight Navy.
// If the photo is missing, the navy background still shows, so nothing breaks.
import Link from "next/link";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-navy text-soft">
      {/* Photo: decorative, so alt is empty. Greyscale and faded so the form stays readable */}
      <img
        src="/auth-hero.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-30 grayscale"
      />
      {/* Navy fade: strongest at the bottom where the form sits, so text stays readable */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/80 to-navy" />
      {/* Soft violet glow that links the photo to the brand */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-96 w-96 animate-drift rounded-full bg-brand/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 animate-drift rounded-full bg-lavender/20 blur-3xl [animation-delay:-9s]" />

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-4 py-6 sm:px-6">
        <header className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </header>

        <div className="flex flex-1 items-center py-10">
          <div className="w-full animate-fadeUp rounded-3xl border border-white/10 bg-slate/90 p-6 shadow-2xl backdrop-blur sm:p-8">
            <h1 className="font-heading text-2xl font-bold">{title}</h1>
            <p className="mt-2 text-sm text-lavender">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
        </div>

        <p className="text-center text-xs text-lavender/80">
          <Link href="/" className="hover:text-brand">← Back to home</Link>
        </p>
      </div>
    </main>
  );
}

export const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-navy/60 px-4 py-3 text-sm text-soft placeholder:text-lavender/50 transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";
export const labelClass = "block text-sm font-medium text-soft/90";
