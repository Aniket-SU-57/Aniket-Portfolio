# Aniket Raj Portfolio

## Local development

1. Copy `.env.local.example` to `.env.local`.
2. Fill the Firebase configuration values and email credentials.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run development server:
   ```bash
   npm run dev
   ```

## Firebase setup

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. Log in and initialize your project if needed:
   ```bash
   firebase login
   firebase init
   ```
3. Deploy functions and hosting:
   ```bash
   npm run build
   firebase deploy --only hosting,functions
   ```

## Deploying as static site

The project is configured for a static export to `out` so it can be served from Firebase Hosting.

## Contact form workflow

- The frontend writes contact submissions into Firestore collection `contacts`.
- A Cloud Function listens to new documents and sends an email notification via Nodemailer.
- Environment variables are used only in Cloud Functions for credentials.
