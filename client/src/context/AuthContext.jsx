import { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider, isFirebaseConfigured } from "../lib/firebase";

const AuthContext = createContext(null);

const notConfigured = () => {
  throw new Error("Firebase isn't set up yet — add your keys to client/.env");
};

// Creates the user's Firestore profile the first time they sign in
async function ensureProfile(user, role = "student") {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      name: user.displayName || user.email.split("@")[0],
      email: user.email,
      photoURL: user.photoURL || null,
      role,
      interests: [],
      createdAt: serverTimestamp(),
    });
    return { role };
  }
  return snap.data();
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setProfile(u ? await ensureProfile(u) : null);
      setLoading(false);
    });
  }, []);

  const login = async (email, password) => {
    if (!isFirebaseConfigured) notConfigured();
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (name, email, password, role) => {
    if (!isFirebaseConfigured) notConfigured();
    const { user: u } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(u, { displayName: name });
    setProfile(await ensureProfile({ ...u, displayName: name }, role));
  };

  const loginWithGoogle = async (role) => {
    if (!isFirebaseConfigured) notConfigured();
    const { user: u } = await signInWithPopup(auth, googleProvider);
    setProfile(await ensureProfile(u, role));
  };

  const logout = () => (isFirebaseConfigured ? signOut(auth) : null);

  return (
    <AuthContext.Provider
      value={{ user, profile, loading, login, signup, loginWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
