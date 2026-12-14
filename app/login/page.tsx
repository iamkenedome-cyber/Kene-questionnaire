// Save as: app/login/page.tsx (replaces the Stage 1 version)
import Link from "next/link";
import { AuthShell, inputClass, labelClass } from "@/components/AuthShell";
import { Notice } from "@/components/Notice";
import { signIn } from "@/lib/auth/actions";

export const metadata = { title: "Log in • Kene Questionnaire" };

export default function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string };
}) {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to manage your questionnaires and quizzes.">
      <Notice error={searchParams.error} message={searchParams.message} />

      <form action={signIn} className="space-y-5">
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={inputClass} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Your password" className={inputClass} />
        </div>
        <button type="submit" className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/30">
          Log in
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between text-sm">
        <Link href="/forgot-password" className="text-lavender transition hover:text-brand">Forgot password?</Link>
        <Link href="/signup" className="text-lavender transition hover:text-brand">Create account</Link>
      </div>
    </AuthShell>
  );
}
