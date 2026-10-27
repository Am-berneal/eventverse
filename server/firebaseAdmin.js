import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

// Download the key from Firebase Console → Project settings → Service accounts → Generate new private key.
// Save it as server/serviceAccountKey.json (it's in .gitignore — never commit it).
const keyPath = process.env.FIREBASE_SERVICE_ACCOUNT || "./serviceAccountKey.json";

let ready = false;
try {
  const serviceAccount = JSON.parse(readFileSync(keyPath, "utf8"));
  initializeApp({ credential: cert(serviceAccount) });
  ready = true;
} catch {
  console.warn(`⚠️  No Firebase service account found at ${keyPath} — protected routes will return 503.`);
}

export const firebaseReady = ready;
export const adminAuth = ready ? getAuth() : null;
export const adminDb = ready ? getFirestore() : null;
export { FieldValue };
