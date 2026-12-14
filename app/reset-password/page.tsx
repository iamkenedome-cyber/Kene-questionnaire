// Save as: app/reset-password/page.tsx
// Users reach this page from the reset email link, which logs them in briefly.
import { AuthShell, inputClass, labelClass } from "@/components/AuthShell";
import { Notice } from "@/components/Notice";
import { updatePassword } from "@/lib/auth/actions";

export const metadata = { title: "Choose a new password • Kene Questionnaire" };

export default function ResetPasswordPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string };
}) {
  return (
    <AuthShell title="Choose a new password" subtitle="Enter a new password for your account.">
      <Notice error={searchParams.error} message={searchParams.message} />

      <form action={updatePassword} className="space-y-5">
        <div>
          <label htmlFor="password" className={labelClass}>New password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} placeholder="At least 8 characters" className={inputClass} />
        </div>
        <div>
          <label htmlFor="confirm" className={labelClass}>Confirm new password</label>
          <input id="confirm" name="confirm" type="password" autoComplete="new-password" required minLength={8} placeholder="Type it again" className={inputClass} />
        </div>
        <button type="submit" className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/30">
          Save new password
        </button>
      </form>
    </AuthShell>
  );
        }
