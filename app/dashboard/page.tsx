// Save as: app/dashboard/page.tsx
// Protected by middleware.ts and checked again here.
// Stats are placeholders until Stage 5, and are labelled as such.
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/lib/auth/actions";
import { Logo } from "@/components/Logo";
import { Notice } from "@/components/Notice";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata = { title: "Dashboard • Kene Questionnaire" };
export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { error?: string; message?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect(`/login?error=${encodeURIComponent("Please log in to continue.")}`);

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, username")
    .eq("id", user.id)
    .single();

  const name = profile?.display_name ?? "there";

  return (
    <main className="min-h-screen bg-bg">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <form action={signOut}>
            <button type="submit" className="rounded-full border border-fg/15 px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand">
              Log out
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <Notice error={searchParams.error} message={searchParams.message} />

        <h1 className="mt-6 font-heading text-3xl font-bold sm:text-4xl">Welcome, {name}</h1>
        <p className="mt-2 text-muted">
          {profile?.username ? `@${profile.username}` : "Choose a username in settings (coming soon)."}
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["Questionnaires", "Quizzes", "Responses", "Quiz attempts"].map((label) => (
            <div key={label} className="rounded-2xl border border-fg/10 bg-card p-5">
              <p className="text-sm text-muted">{label}</p>
              <p className="mt-2 font-heading text-3xl font-bold text-brand">—</p>
              <p className="mt-1 text-xs text-muted">Live numbers from Stage 5</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-fg/10 bg-card p-6">
          <p className="font-semibold">Quick links</p>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            <li><Link href="/support" className="rounded-full border border-fg/15 px-4 py-2 transition hover:border-brand hover:text-brand">Send feedback</Link></li>
            <li><Link href="/" className="rounded-full border border-fg/15 px-4 py-2 transition hover:border-brand hover:text-brand">Home</Link></li>
          </ul>
        </div>
      </div>
    </main>
  );
    }
