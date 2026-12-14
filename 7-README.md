# Support & Feedback feature (Kene Questionnaire)

Add these files to the existing Stage 1 project. Nothing here replaces an existing file.

## Files
- `supabase/002_feedback.sql` run once in Supabase SQL Editor (after 001)
- `lib/supabase/server.ts` server-side Supabase client
- `lib/feedback.ts` submit and owner-only status actions
- `components/FeedbackForm.tsx` the form users see
- `app/support/page.tsx` the /support page
- `app/admin/support/page.tsx` owner-only list at /admin/support

## Setup steps
1. Add the files to GitHub (see the Stage 1 README for the Android method).
2. Run `supabase/002_feedback.sql` in the Kene-questionnaire Supabase project.
3. Make sure your owner row exists (from Stage 1): `insert into public.platform_owner (owner_id) values ('YOUR-USER-UUID');`
   Find your UUID in Supabase: Authentication > Users > your account.
4. Wait for Vercel to redeploy.

## Status
- Form, validation, honeypot, rate limit and owner-only access are written.
- NOT yet tested. Sign-in (Stage 1B) must be connected before users can send feedback.
- Owner access must be tested with your account and with a second test account.
