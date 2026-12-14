"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export const CATEGORIES = ["review", "suggestion", "problem"] as const;
export type Category = (typeof CATEGORIES)[number];

export type FeedbackState = { ok: boolean; message: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function submitFeedback(
  _prev: FeedbackState,
  formData: FormData
): Promise<FeedbackState> {
  // Hidden "website" field: real users never fill it. Bots often do.
  // Pretend success so the bot learns nothing.
  if (String(formData.get("website") ?? "").length > 0) {
    return { ok: true, message: "Thank you. Your feedback has been received." };
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, message: "Please log in to send feedback." };
  }

  const category = String(formData.get("category") ?? "");
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const pageUrl = String(formData.get("page_url") ?? "").trim().slice(0, 500) || null;

  if (!CATEGORIES.includes(category as Category)) {
    return { ok: false, message: "Please choose a category." };
  }
  if (subject.length < 3 || subject.length > 120) {
    return { ok: false, message: "Subject must be between 3 and 120 characters." };
  }
  if (message.length < 10 || message.length > 2000) {
    return { ok: false, message: "Message must be between 10 and 2000 characters." };
  }

  const { error } = await supabase.from("feedback_messages").insert({
    user_id: user.id,
    category,
    subject,
    message,
    page_url: pageUrl,
  });

  if (error) {
    // Show the rate-limit message from the database; hide other internal details
    if (error.message.includes("too many messages")) {
      return { ok: false, message: error.message };
    }
    return { ok: false, message: "Could not send your feedback. Please try again." };
  }

  return { ok: true, message: "Thank you. Your feedback has been received." };
}

// Owner-only. The database policy blocks everyone else, even if this is called directly.
export async function setFeedbackStatus(
  id: string,
  status: "read" | "resolved",
  _formData?: FormData
): Promise<void> {
  if (!UUID.test(id)) return;

  const supabase = createClient();
  await supabase.from("feedback_messages").update({ status }).eq("id", id);

  revalidatePath("/admin/support");
    }
