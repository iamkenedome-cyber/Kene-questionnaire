"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const USERNAME = /^[a-z0-9_]{3,20}$/;

// Redirect back to a page with a message shown to the user
function back(path: string, key: "error" | "message", text: string): never {
  redirect(`${path}?${key}=${encodeURIComponent(text)}`);
}

// The address of this website, used in confirmation and reset emails
function siteOrigin(): string {
  const h = headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return `${proto}://${host}`;
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) back("/login", "error", "Enter your email and password.");

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (/not confirmed/i.test(error.message)) {
      back("/login", "error", "Please confirm your email first. Check your inbox.");
    }
    // Same message for wrong email and wrong password, so attackers can't tell which is wrong
    back("/login", "error", "Email or password is incorrect.");
  }

  redirect("/dashboard");
}

export async function signUp(formData: FormData) {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (displayName.length < 1 || displayName.length > 60) {
    back("/signup", "error", "Display name must be 1 to 60 characters.");
  }
  if (!USERNAME.test(username)) {
    back("/signup", "error", "Username: 3 to 20 characters, lowercase letters, numbers or underscores.");
  }
  if (!email.includes("@")) back("/signup", "error", "Enter a valid email address.");
  if (password.length < 8) back("/signup", "error", "Password must be at least 8 characters.");

  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName, username },
      emailRedirectTo: `${siteOrigin()}/auth/callback`,
    },
  });

  if (error) {
    if (/already registered/i.test(error.message)) {
      back("/signup", "error", "An account with this email already exists. Try logging in.");
    }
    back("/signup", "error", "Could not create your account. Please try again.");
  }

  // If email confirmation is turned off, the user is logged in straight away
  if (data.session) redirect("/dashboard");

  back("/login", "message", "Account created. Check your email to confirm it, then log in.");
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  back("/login", "message", "You have logged out.");
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  if (email) {
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${siteOrigin()}/auth/callback?next=/reset-password`,
    });
  }

  // Same message whether or not the account exists, so emails can't be guessed
  back("/forgot-password", "message", "If an account exists for that email, a reset link is on its way.");
}

export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (password.length < 8) back("/reset-password", "error", "Password must be at least 8 characters.");
  if (password !== confirm) back("/reset-password", "error", "Passwords do not match.");

  const supabase = createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) back("/reset-password", "error", "This reset link has expired. Request a new one.");

  redirect(`/dashboard?message=${encodeURIComponent("Your password has been updated.")}`);
      }
