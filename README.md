# Kene Questionnaire: plain HTML version

Upload every file in this folder to the ROOT of a new GitHub repository.
Upload the photo as auth-hero.jpg only after consent has been confirmed.

## Files
config.js, styles.css, app.js, index.html, login.html, signup.html,
forgot-password.html, reset-password.html, dashboard.html, support.html,
admin-support.html, README.md (optional: auth-hero.jpg)

## Setup
1. config.js: replace the two PASTE values with your Supabase Project URL and anon public key.
   Never use the service_role key here.
2. Vercel: Add New > Project > import this repository. Framework Preset: Other.
   Leave Build Command, Output Directory and Install Command empty. Deploy.
3. Supabase > Authentication > URL Configuration:
   Site URL = your Vercel address.
   Redirect URLs = https://YOUR-SITE/dashboard.html and https://YOUR-SITE/reset-password.html
4. Database: the SQL files 001, 002 and 003 are already applied. Nothing to run again.

## Test checklist
- [ ] Homepage loads. Theme button switches dark and light, and the choice is remembered.
- [ ] Sign up. Confirmation email arrives and the link opens the dashboard.
- [ ] Log in with the right password. Wrong password shows an error.
- [ ] /dashboard.html logged out sends you to login.
- [ ] Log out works.
- [ ] Forgot password email arrives and the new password works.
- [ ] /support.html sends feedback.
- [ ] /admin-support.html shows the list for the owner only. A second account sees "Page not found".
