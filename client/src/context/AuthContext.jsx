import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider, isFirebaseConfigured } from "../lib/firebase";
import { me } from "../data/appData";

const AuthContext = createContext(null);

/* ───────── Demo mode ─────────
   Without Firebase keys, auth still works end-to-end using localStorage,
   so you can test sign up / login / roles / logout while designing.
   Any email + a 6+ character password logs you in. */
const DEMO_KEY = "ev-demo-session";
const demo = {
  read: () => {
    try { return JSON.parse(localStorage.getItem(DEMO_KEY)); } catch { return null; }
  },
  save: (s) => { try { localStorage.setItem(DEMO_KEY, JSON.stringify(s)); } catch { /* ignore */ } },
  clear: () => { try { localStorage.removeItem(DEMO_KEY); } catch { /* ignore */ } },
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const demoError = (code) => Object.assign(new Error(code), { code });
const nameFromEmail = (email) =>
  email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// Demo mode: any of the owner's emails (personal or Thapar ID) signs in as the owner's profile
const isOwner = (email = "") => {
  const e = email.toLowerCase();
  return e === me.email || e.startsWith("amberneal") || e.startsWith("asingh46");
};
const demoIdentity = (email, name) =>
  isOwner(email) ? { name: me.name, email: me.email } : { name: name || nameFromEmail(email), email };

function demoSession({ name, email, role, photoURL = null }) {
  const user = { uid: `demo-${email}`, displayName: name, email, photoURL };
  return { user, profile: { name, email, role, photoURL, interests: [] } };
}

/* ───────── Firebase profile doc (users/{uid}) ───────── */
async function ensureProfile(user, extra = {}) {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data();
  const profile = {
    name: extra.name || user.displayName || nameFromEmail(user.email),
    email: user.email,
    photoURL: user.photoURL || null,
    role: extra.role || "student",
    interests: [],
    createdAt: serverTimestamp(),
  };
  await setDoc(ref, profile);
  return profile;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  // Name + role chosen on the sign-up form, read when Firebase fires its auth event
  const pending = useRef({});

  useEffect(() => {
    if (!isFirebaseConfigured) {
      let s = demo.read();
      // Upgrade sessions saved by older builds (placeholder accounts, or a name built from the email)
      const oldEmail = s?.user?.email || "";
      if (oldEmail === "aarav@college.edu" || oldEmail === "amberneal@thapar.edu" || (isOwner(oldEmail) && (s.profile?.name !== me.name || oldEmail !== me.email))) {
        s = demoSession({ ...demoIdentity(me.email), role: s.profile?.role || "student" });
        demo.save(s);
      }
      if (s) { setUser(s.user); setProfile(s.profile); }
      setLoading(false);
      return;
    }
    return onAuthStateChanged(auth, async (u) => {
      try {
        setProfile(u ? await ensureProfile(u, pending.current) : null);
      } catch (err) {
        console.error("Profile load failed — check your Firestore rules", err);
        setProfile(u ? { name: u.displayName, email: u.email, role: "student" } : null);
      }
      pending.current = {};
      setUser(u);
      setLoading(false);
    });
  }, []);

  const startDemo = (data) => {
    const s = demoSession(data);
    demo.save(s);
    setUser(s.user);
    setProfile(s.profile);
    return s.profile;
  };

  // Returns the profile so the caller can route by role
  const login = async (email, password, role = "student") => {
    if (!isFirebaseConfigured) {
      await wait(500);
      if (password.length < 6) throw demoError("auth/invalid-credential");
      return startDemo({ ...demoIdentity(email), role });
    }
    const { user: u } = await signInWithEmailAndPassword(auth, email, password);
    const p = await ensureProfile(u);
    setProfile(p);
    return p;
  };

  const signup = async (name, email, password, role = "student") => {
    if (!isFirebaseConfigured) {
      await wait(600);
      if (password.length < 6) throw demoError("auth/weak-password");
      return startDemo({ ...demoIdentity(email, name), role });
    }
    pending.current = { name, role };
    const { user: u } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(u, { displayName: name });
    const p = await ensureProfile(u, { name, role });
    setUser({ ...u, displayName: name });
    setProfile(p);
    return p;
  };

  const loginWithGoogle = async (role = "student") => {
    if (!isFirebaseConfigured) {
      await wait(500);
      return startDemo({ ...demoIdentity(me.email), role, photoURL: null });
    }
    pending.current = { role };
    const { user: u } = await signInWithPopup(auth, googleProvider);
    const p = await ensureProfile(u, { role });
    setProfile(p);
    return p;
  };

  const resetPassword = async (email) => {
    if (!isFirebaseConfigured) return wait(500);
    return sendPasswordResetEmail(auth, email);
  };

  const updateUserProfile = async (changes) => {
    const next = { ...profile, ...changes };
    setProfile(next);
    if (!isFirebaseConfigured) {
      const s = demo.read();
      if (s) {
        const u = { ...s.user, displayName: next.name };
        demo.save({ user: u, profile: next });
        setUser(u);
      }
      return;
    }
    await updateDoc(doc(db, "users", user.uid), changes);
    if (changes.name) await updateProfile(auth.currentUser, { displayName: changes.name });
    setUser({ ...auth.currentUser });
  };

  const logout = async () => {
    if (!isFirebaseConfigured) demo.clear();
    else await signOut(auth);
    setUser(null);
    setProfile(null);
  };

  const value = {
    user,
    profile,
    loading,
    demoMode: !isFirebaseConfigured,
    isAdmin: profile?.role === "clubAdmin",
    displayName: profile?.name || user?.displayName || user?.email?.split("@")[0] || "",
    login,
    signup,
    loginWithGoogle,
    resetPassword,
    updateUserProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
