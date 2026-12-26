# Frontend adaptation

This version adapts the supplied LCU Prep HTML to the existing React and Vite application.

## What changed

- The landing page uses the supplied design, artwork, typography and interactive answer preview.
- The student dashboard, course pages, reader, library and account screens use the new visual style.
- Signup is split into email, password and study-details steps.
- Saved questions and the last question sync through the student profile in Supabase. The device keeps a local cache and queues changes while offline. Revision opens saved questions in a reveal-and-advance reader.
- Existing Supabase authentication, course data, purchase handling, quizzes and staff routes remain in place. Staff and other specialist screens retain their existing workflows with updated shared styling.

The landing preview loads published first questions when available. If none are available, it displays clearly marked examples from the supplied HTML.

## Run locally

1. Copy this source into your existing checkout or apply the accompanying patch to the matching repository revision.
2. Install dependencies with `npm ci`.
3. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in your local environment using the values for your existing Supabase project.
4. Run `npm run dev` and open the local URL printed by Vite.

Use `npm run build` for a production build and `npx tsc --noEmit -p tsconfig.app.json` for TypeScript checks.

## Notes

The supplied HTML contains a bundled React 19 landing renderer. It is mounted separately from the repository’s React application and receives live preview data and navigation callbacks through `ReferenceLanding.tsx`. The source bundle and scoped reference styles are in `src/vendor`. The supplied third-party notices are in `src/vendor/REFERENCE-LICENSES.txt`.

The migration adds a study_progress field to the existing profiles table and an atomic update function. Existing local bookmarks are imported when a profile has no cloud progress yet. Existing purchases remain tied to the account. Live sign-in, email confirmation, Google OAuth, payment and staff actions require the configured services and were not completed during local verification.

The source archive excludes environment files, Git metadata, installed dependencies and build output.
