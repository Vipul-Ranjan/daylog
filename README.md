# DayLog — deploy on Firebase (free Spark plan, no card needed)

1. Go to https://console.firebase.google.com → Add project (Analytics can be off).
2. Build → Authentication → Get started → Sign-in method → Google → Enable.
3. Build → Firestore Database → Create database → Production mode → region asia-south1 (Mumbai).
4. Project settings (gear) → Your apps → Web (</>) → register the app → copy the `firebaseConfig`
   object and paste its fields into `FIREBASE_CONFIG` at the top of the script in `public/index.html`.
5. Install Node.js (LTS), then in this folder:
       npm install -g firebase-tools
       firebase login
       firebase deploy --project YOUR_PROJECT_ID
   This publishes the site and the security rules in `firestore.rules`.
6. Open https://YOUR_PROJECT_ID.web.app and sign in. Use the browser menu → "Install app" /
   "Add to Home screen" to get it as an app on your phone or laptop.

Try it first without Firebase: open public/index.html directly — it runs in local mode (browser-only storage).
