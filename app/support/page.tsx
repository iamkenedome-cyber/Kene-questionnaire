import Link from "next/link";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { AuthShell } from "@/components/AuthShell";
import { FeedbackForm } from "@/components/FeedbackForm";

export const metadata = { title: "Support & Feedback • Kene Questionnaire" };

export default async function SupportPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const referer = headers().get("referer") ?? "";

  if (!user) {
    return (
      <AuthShell title="Support & Feedback" subtitle="Log in to send us a review, suggestion or problem report.">
        <Link href="/login" className="block w-full rounded-full bg-brand py-3 text-center font-semibold text-white">
          Log in to continue
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Support & Feedback" subtitle="Your message goes directly to the KeneTech team. Thank you for helping us improve.">
      <FeedbackForm pageUrl={referer.slice(0, 500)} />
    </AuthShell>
  );
}
