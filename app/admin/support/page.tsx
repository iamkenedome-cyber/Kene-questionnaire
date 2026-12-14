import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { setFeedbackStatus } from "@/lib/feedback";

export const metadata = { title: "Support & Feedback (Owner) • Kene Questionnaire", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Row = {
  id: string;
  category: string;
  subject: string;
  message: string;
  page_url: string | null;
  status: "new" | "read" | "resolved";
  created_at: string;
};

export default async function AdminSupportPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Not logged in: send to login. Logged in but not the owner: show "not found".
  if (!user) redirect("/login");

  const { data: isOwner } = await supabase.rpc("is_platform_owner");
  if (!isOwner) notFound();

  const { data } = await supabase
    .from("feedback_messages")
    .select("id, category, subject, message, page_url, status, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  const rows = (data ?? []) as Row[];
  const counts = {
    total: rows.length,
    new: rows.filter((r) => r.status === "new").length,
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-heading text-3xl font-bold">Support & Feedback</h1>
      <p className="mt-2 text-sm text-muted">
        Owner view. {counts.total} shown, {counts.new} new. Only the platform owner can see this page.
      </p>

      {rows.length === 0 && (
        <p className="mt-10 rounded-2xl border border-fg/10 bg-card p-6 text-center text-muted">No feedback yet.</p>
      )}

      <ul className="mt-8 space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="rounded-2xl border border-fg/10 bg-card p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-brand/15 px-2.5 py-1 font-semibold capitalize text-brand">{r.category}</span>
              <span className={`rounded-full px-2.5 py-1 font-semibold capitalize ${r.status === "new" ? "bg-emerald-500/15 text-emerald-500" : "bg-fg/10 text-muted"}`}>{r.status}</span>
              <span className="text-muted">{new Date(r.created_at).toLocaleString("en-GB")}</span>
            </div>
            <h2 className="mt-3 font-heading text-lg font-semibold">{r.subject}</h2>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted">{r.message}</p>
            {r.page_url && <p className="mt-2 break-all text-xs text-muted">From: {r.page_url}</p>}

            <div className="mt-4 flex gap-2">
              {r.status === "new" && (
                <form action={setFeedbackStatus.bind(null, r.id, "read")}>
                  <button className="rounded-full border border-fg/15 px-3 py-1.5 text-xs font-semibold transition hover:border-brand hover:text-brand">Mark as read</button>
                </form>
              )}
              {r.status !== "resolved" && (
                <form action={setFeedbackStatus.bind(null, r.id, "resolved")}>
                  <button className="rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:-translate-y-0.5">Mark as resolved</button>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
    }
