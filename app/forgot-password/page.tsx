// Save as: app/forgot-password/page.tsx
import Link from "next/link";
import { AuthShell, inputClass, labelClass } from "@/components/AuthShell";
import { Notice } from "@/components/Notice";
import { requestPasswordReset } from "@/lib/auth/actions";

export const metadata = { title: "Reset password • Kene Questionnaire" };

export default function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string };
}) {
  return (
    <AuthShell title="Reset your password" subtitle="Enter your email and we will send you a reset link.">
      <Notice error={searchParams.error} message={searchParams.message} />

      <form action={requestPasswordReset} className="space-y-5">
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={inputClass} />
        </div>
        <button type="submit" className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/30">
          Send reset link
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-lavender">
        <Link href="/login" className="hover:text-brand">Back to log in</Link>
      </p>
    </AuthShell>
  );
}
