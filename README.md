# Life OS — v0.1.0

Private, single-owner personal mastery tracker. Next.js App Router, TypeScript, Firebase Authentication and Firestore, GitHub Actions. Static export to keep hosting simple; no backend server needed yet.

## Start locally

Requires Node.js 22+ (a supported LTS release is recommended) and npm. Extract the archive, open a terminal in `life-os`, and run:

```sh
npm install
npm test
npm run typecheck
npm run dev
```

Open http://localhost:3000. No Firebase credentials are required for local preview. Local data stays in browser localStorage, is not encrypted by the app, and does not migrate automatically to Firebase. Use sample data only in this mode. Clear site data to reset preview. Real sessions start empty; no fake mastery scores. The initial weekly targets are proposals, and Active Prep starts at zero until you decide on a target.

## Connect your private Firebase workspace

1. In https://console.firebase.google.com/ create a project and register a Web app. Disable optional analytics unless wanted.
2. In Authentication > Sign-in method enable Email/Password; in Users add your own email and a strong unique password. Copy the account UID. The app has no registration screen.
3. Create a Cloud Firestore database in production mode. Choose a suitable EU location if desired (database location is difficult to change later).
4. Copy `.env.example` to `.env.local` and fill the four web config fields from Project settings > Your apps. These are client configuration, not service account credentials. Do not put a password or service account key into any public environment variable or GitHub.
5. In `firestore.rules`, replace `REPLACE_WITH_OWNER_UID` with your actual Firebase Authentication UID. Rules deny everyone else, even a different authenticated account. Publish the contents under Firestore > Rules, or run `npx firebase-tools login` then `npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID`. Do not deploy placeholder rules expecting them to work.
6. Restart `npm run dev`, sign in, and click Initialize disciplines. It writes the 13 seed documents as one batch. Log a session, refresh, confirm it persists, then verify access in another account is denied. Do not store sensitive journals until you've verified your deployed rules.

The app stores user-owned documents at `users/{uid}/disciplines/{id}` and `users/{uid}/sessions/{id}`. Session timestamp represents log time, not an actual timer or start time. Weekly totals use the browser's local timezone and Monday-to-Sunday boundaries. The seed retains the source screenshot's categories (including Coding under Creative/Music), statuses, and names as far as legible; a few truncated names were completed from context. V0.1 supports changing status and weekly target but not creating new disciplines or editing metric definitions yet.

## GitHub

Create a new **private, empty** repository `life-os` in your GitHub account. Do not add a README or other files when creating it. In this directory:

```sh
git init
git add .
git commit -m "feat: initialize Life OS v0.1"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/life-os.git
git push -u origin main
```

Commit the `package-lock.json` produced by `npm install`. The included workflow runs logic tests, TypeScript checking, and a Next.js production build. It uses npm ci once a lockfile exists. It builds the local preview by default; it does not deploy to Firebase. `.env.local` is ignored. Never commit passwords or service account credentials.

## Optional hosting after local verification

This version uses static export, so it can be deployed with standard Firebase Hosting instead of App Hosting (which is more useful if server features are added later). After configuring `.env.local`, run:

```sh
npm run build
npx firebase-tools login
npx firebase-tools deploy --only hosting --project YOUR_PROJECT_ID
```

The build outputs `out/`; firebase.json points Hosting to that directory. Ensure the deployed build shows Firebase mode, not Local preview. A cloud sign-in page is publicly reachable; the owner-only Firestore rules protect private records. Use HTTPS and check the deployed rules. Firebase plan quotas and costs apply. Do not assume hosting or database usage will always be free.

## MVP acceptance checklist

- Dashboard shows 13 disciplines, correct categories and seven in weekly rotation.
- Filter by category/status; change a weekly target or status, refresh and check persistence.
- Log a practice session with optional numeric metrics and a reflection; confirm dashboard totals and history update.
- Delete a mistaken session; confirm totals update.
- Cloud: sign out, confirm data is inaccessible; sign in as owner, confirm persistence; test denial with a second account using Rules Playground/emulator or a temporary test account.

## Roadmap

- v0.2: create/edit disciplines and metric definitions, goals, next action, date picker and evidence-based skill milestones.
- v0.3: weekly planning, focus cycles, time budget, maintenance/rotation rules, weekly review.
- v0.4: practice evidence, projects, proficiency assessments, retention scheduling, trends and export/backups.
- Later: optional AI-assisted planning only once there is enough useful data.

## Verification status

Two dependency-free model tests passed on Node 22.16.0. npm registry DNS was unavailable in the generation environment, so dependencies could not be installed and no actual Next.js build, browser test, Firebase integration test, or rules deployment was performed. Run the commands above before using real data. GitHub repository and Firebase project have not been created or connected.

Official references: https://nextjs.org/docs/app/getting-started/installation · https://firebase.google.com/docs/web/setup · https://firebase.google.com/docs/firestore/security/rules-conditions · https://firebase.google.com/docs/hosting
