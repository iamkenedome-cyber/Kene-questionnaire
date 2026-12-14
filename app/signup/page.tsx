// Save as: app/signup/page.tsx (replaces the Stage 1 version)
import Link from "next/link";
import { AuthShell, inputClass, labelClass } from "@/components/AuthShell";
import { Notice } from "@/components/Notice";
import { signUp } from "@/lib/auth/actions";

export const metadata = { title: "Create account • Kene Questionnaire" };

export default function SignupPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string };
}) {
  return (
    <AuthShell title="Create your account" subtitle="Start building questionnaires and quizzes in minutes.">
      <Notice error={searchParams.error} message={searchParams.message} />

      <form action={signUp} className="space-y-5">
        <div>
          <label htmlFor="displayName" className={labelClass}>Display name</label>
          <input id="displayName" name="displayName" type="text" autoComplete="name" required maxLength={60} placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="username" className={labelClass}>Username</label>
          <input id="username" name="username" type="text" autoComplete="username" required minLength={3} maxLength={20} pattern="[a-zA-Z0-9_]{3,20}" placeholder="yourname" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={inputClass} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} placeholder="At least 8 characters" className={inputClass} />
        </div>
        <button type="submit" className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/30">
          Create account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-lavender">
        Already have an account? <Link href="/login" className="font-semibold hover:text-brand">Log in</Link>
      </p>
    </AuthShell>
  );
          }
