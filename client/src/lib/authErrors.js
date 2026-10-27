// Turns Firebase error codes into messages a student would understand
const messages = {
  "auth/invalid-credential": "Wrong email or password",
  "auth/wrong-password": "Wrong email or password",
  "auth/user-not-found": "No account with that email",
  "auth/email-already-in-use": "That email already has an account — try logging in",
  "auth/weak-password": "Password needs at least 6 characters",
  "auth/invalid-email": "That email doesn't look right",
  "auth/too-many-requests": "Too many tries — wait a minute and try again",
  "auth/popup-closed-by-user": "Google sign-in was closed",
  "auth/popup-blocked": "Your browser blocked the Google popup — allow popups and retry",
  "auth/network-request-failed": "No internet connection",
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "Firebase API key is wrong — recheck client/.env (or delete it to use demo mode)",
  "auth/invalid-api-key": "Firebase API key is wrong — recheck client/.env (or delete it to use demo mode)",
  "auth/configuration-not-found": "Turn on Email/Password in Firebase → Authentication → Sign-in method",
  "auth/operation-not-allowed": "Turn on this sign-in method in Firebase → Authentication → Sign-in method",
  "auth/unauthorized-domain": "Add this domain in Firebase → Authentication → Settings → Authorized domains",
};

export const authError = (err) => messages[err?.code] || err?.message || "Something went wrong";
