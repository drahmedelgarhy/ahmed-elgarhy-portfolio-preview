"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Capacitor } from "@capacitor/core";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  getRedirectResult,
  GoogleAuthProvider,
  OAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithCredential,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { OWNER_ADMIN_EMAIL } from "@/data/verified-content";
import { trackAuthEvent } from "@/lib/analytics/tracking";
import type { Locale, UserProfile, UserRole } from "@/types/ecosystem";
import { getFirebaseServices, hasFirebaseConfig } from "./client";

interface RegisterInput {
  email: string;
  password: string;
  displayName: string;
  phone?: string;
  company?: string;
  preferredLocale: Locale;
}

interface UpdateUserInput {
  displayName?: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  preferredLocale?: Locale;
  deletionRequested?: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  role: UserRole | null;
  isAdmin: boolean;
  loading: boolean;
  authError: string | null;
  signInEmail: (email: string, password: string) => Promise<User>;
  signUpEmail: (input: RegisterInput) => Promise<User>;
  signInGoogle: (preferredLocale?: Locale) => Promise<User | null>;
  signInApple: (preferredLocale?: Locale) => Promise<User | null>;
  sendResetEmail: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  logout: () => Promise<void>;
  updateOwnProfile: (data: UpdateUserInput) => Promise<void>;
  deleteOwnAccount: (password?: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function checkOwnerEmail(email: string | null | undefined, verified: boolean): boolean {
  return Boolean(email && email.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase() && verified);
}

async function resolveIsAdmin(firebaseUser: User): Promise<boolean> {
  try {
    const tokenResult = await firebaseUser.getIdTokenResult();
    if (tokenResult.claims.admin === true || tokenResult.claims.role === "admin") {
      return true;
    }
  } catch {
    // Fallback to verified owner email check below.
  }
  return checkOwnerEmail(firebaseUser.email, firebaseUser.emailVerified);
}

async function upsertUserDoc(
  firebaseUser: User,
  extra?: Partial<UserProfile>,
  isAdminUser = false
): Promise<UserProfile> {
  const { db } = getFirebaseServices();
  const userRef = doc(db, "users", firebaseUser.uid);

  const fallbackProfile: UserProfile = {
    uid: firebaseUser.uid,
    email: firebaseUser.email || extra?.email || "",
    displayName:
      extra?.displayName ||
      firebaseUser.displayName ||
      firebaseUser.email?.split("@")[0] ||
      "Client",
    phone: extra?.phone || "",
    company: extra?.company || "",
    jobTitle: extra?.jobTitle || "",
    photoURL: firebaseUser.photoURL || "",
    role: isAdminUser ? "admin" : "client",
    preferredLocale: extra?.preferredLocale || "ar",
    emailVerified: firebaseUser.emailVerified,
  };

  try {
    const existing = await getDoc(userRef);
    if (!existing.exists()) {
      const payload = {
        uid: fallbackProfile.uid,
        email: fallbackProfile.email,
        displayName: fallbackProfile.displayName,
        phone: fallbackProfile.phone || "",
        company: fallbackProfile.company || "",
        jobTitle: fallbackProfile.jobTitle || "",
        photoURL: fallbackProfile.photoURL || "",
        role: isAdminUser ? "admin" : "client",
        preferredLocale: fallbackProfile.preferredLocale,
        emailVerified: firebaseUser.emailVerified,
        deletionRequested: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(userRef, payload);
      if (!isAdminUser) {
        try {
          await addDoc(collection(db, "notifications"), {
            recipientId: "admin",
            recipientRole: "admin",
            type: "new_inquiry",
            title: {
              ar: "تسجيل عميل جديد في البوابة",
              en: "New Client Portal Registration",
            },
            body: {
              ar: `${fallbackProfile.displayName} (${fallbackProfile.email})`,
              en: `${fallbackProfile.displayName} (${fallbackProfile.email})`,
            },
            link: "/admin/crm",
            read: false,
            relatedId: firebaseUser.uid,
            createdAt: serverTimestamp(),
          });
        } catch {
          // Non-blocking notification.
        }
      }
      return fallbackProfile;
    }

    const data = existing.data() as UserProfile;
    return {
      ...data,
      uid: firebaseUser.uid,
      email: firebaseUser.email || data.email,
      emailVerified: firebaseUser.emailVerified,
      role: isAdminUser ? "admin" : data.role || "client",
    };
  } catch {
    return fallbackProfile;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const hydrateUser = useCallback(async (firebaseUser: User | null) => {
    if (!firebaseUser) {
      setUser(null);
      setProfile(null);
      setIsAdmin(false);
      setLoading(false);
      return;
    }

    setUser(firebaseUser);
    const adminStatus = await resolveIsAdmin(firebaseUser);
    setIsAdmin(adminStatus);
    const synced = await upsertUserDoc(firebaseUser, undefined, adminStatus);
    setProfile(synced);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!hasFirebaseConfig()) {
      setLoading(false);
      return;
    }

    const { auth } = getFirebaseServices();
    getRedirectResult(auth).catch(() => {
      // Ignore empty redirect results.
    });

    const unsub = onAuthStateChanged(auth, (nextUser) => {
      hydrateUser(nextUser).catch(() => {
        setLoading(false);
      });
    });

    return () => unsub();
  }, [hydrateUser]);

  const signInEmail = useCallback(async (email: string, password: string) => {
    setAuthError(null);
    const { auth } = getFirebaseServices();
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    trackAuthEvent("login", "email");
    return cred.user;
  }, []);

  const signUpEmail = useCallback(async (input: RegisterInput) => {
    setAuthError(null);
    const { auth } = getFirebaseServices();
    const cred = await createUserWithEmailAndPassword(auth, input.email.trim(), input.password);
    if (input.displayName.trim()) {
      await updateProfile(cred.user, { displayName: input.displayName.trim() });
    }
    try {
      await sendEmailVerification(cred.user);
    } catch {
      // Continue even if verification dispatch throttles locally.
    }
    const adminStatus = await resolveIsAdmin(cred.user);
    const created = await upsertUserDoc(
      cred.user,
      {
        displayName: input.displayName.trim(),
        phone: input.phone?.trim() || "",
        company: input.company?.trim() || "",
        preferredLocale: input.preferredLocale,
      },
      adminStatus
    );
    setProfile(created);
    trackAuthEvent("sign_up", "email");
    return cred.user;
  }, []);

  const signInGoogle = useCallback(async (preferredLocale: Locale = "ar") => {
    setAuthError(null);
    const { auth } = getFirebaseServices();

    if (typeof window !== "undefined" && Capacitor.isNativePlatform()) {
      const { SocialLogin } = await import("@capgo/capacitor-social-login");
      const webClientId =
        process.env.NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
        "600865867376-2880nn0ameqdllh3ltlure6nq3bpi04f.apps.googleusercontent.com";
      const iOSClientId =
        process.env.NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID ||
        "600865867376-dcfcmm89417btojdft1e1kp413vtccnm.apps.googleusercontent.com";
      await SocialLogin.initialize({
        google: {
          webClientId: webClientId || undefined,
          iOSClientId: iOSClientId || undefined,
          iOSServerClientId: webClientId || undefined,
        },
        apple: {},
      });
      const res = await SocialLogin.login({
        provider: "google",
        options: { scopes: ["email", "profile"] },
      });
      const online = res.result as { idToken?: string | null; accessToken?: { token?: string } | null };
      if (!online?.idToken) {
        throw new Error(
          preferredLocale === "ar"
            ? "تعذر الحصول على رمز الدخول من Google. تأكد من إعدادات الحساب."
            : "Could not retrieve Google ID token."
        );
      }
      const credential = GoogleAuthProvider.credential(online.idToken, online.accessToken?.token || undefined);
      const result = await signInWithCredential(auth, credential);
      const adminStatus = await resolveIsAdmin(result.user);
      const synced = await upsertUserDoc(result.user, { preferredLocale }, adminStatus);
      setProfile(synced);
      setIsAdmin(adminStatus);
      trackAuthEvent("login", "google");
      return result.user;
    }

    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      const result = await signInWithPopup(auth, provider);
      const adminStatus = await resolveIsAdmin(result.user);
      const synced = await upsertUserDoc(result.user, { preferredLocale }, adminStatus);
      setProfile(synced);
      setIsAdmin(adminStatus);
      trackAuthEvent("login", "google");
      return result.user;
    } catch (err: unknown) {
      const code = typeof err === "object" && err && "code" in err ? String((err as { code: string }).code) : "";
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        await signInWithRedirect(auth, provider);
        return null;
      }
      throw err;
    }
  }, []);

  const signInApple = useCallback(async (preferredLocale: Locale = "ar") => {
    setAuthError(null);
    const { auth } = getFirebaseServices();

    if (typeof window !== "undefined" && Capacitor.isNativePlatform()) {
      const { SocialLogin } = await import("@capgo/capacitor-social-login");
      const webClientId =
        process.env.NEXT_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
        "600865867376-2880nn0ameqdllh3ltlure6nq3bpi04f.apps.googleusercontent.com";
      const iOSClientId =
        process.env.NEXT_PUBLIC_GOOGLE_IOS_CLIENT_ID ||
        "600865867376-dcfcmm89417btojdft1e1kp413vtccnm.apps.googleusercontent.com";
      await SocialLogin.initialize({
        google: {
          webClientId: webClientId || undefined,
          iOSClientId: iOSClientId || undefined,
          iOSServerClientId: webClientId || undefined,
        },
        apple: {},
      });
      const rawBytes = new Uint8Array(16);
      window.crypto.getRandomValues(rawBytes);
      const rawNonce = Array.from(rawBytes, (b) => b.toString(16).padStart(2, "0")).join("");
      const hashBuf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(rawNonce));
      const hashedNonce = Array.from(new Uint8Array(hashBuf), (b) => b.toString(16).padStart(2, "0")).join("");

      const res = await SocialLogin.login({
        provider: "apple",
        options: { scopes: ["email", "name"], nonce: hashedNonce },
      });
      const appleRes = res.result as {
        idToken?: string | null;
        profile?: { givenName?: string | null; familyName?: string | null; email?: string | null };
      };
      if (!appleRes?.idToken) {
        throw new Error(
          preferredLocale === "ar"
            ? "تعذر إتمام تسجيل الدخول بحساب Apple."
            : "Could not complete Sign in with Apple."
        );
      }
      const provider = new OAuthProvider("apple.com");
      const credential = provider.credential({ idToken: appleRes.idToken, rawNonce });
      const result = await signInWithCredential(auth, credential);
      const fullName = [appleRes.profile?.givenName, appleRes.profile?.familyName].filter(Boolean).join(" ").trim();
      if (fullName && !result.user.displayName) {
        try {
          await updateProfile(result.user, { displayName: fullName });
        } catch {
          // Non-blocking
        }
      }
      const adminStatus = await resolveIsAdmin(result.user);
      const synced = await upsertUserDoc(
        result.user,
        { preferredLocale, displayName: fullName || undefined },
        adminStatus
      );
      setProfile(synced);
      setIsAdmin(adminStatus);
      trackAuthEvent("login", "apple");
      return result.user;
    }

    const provider = new OAuthProvider("apple.com");
    provider.addScope("email");
    provider.addScope("name");
    provider.setCustomParameters({
      locale: preferredLocale === "ar" ? "ar" : "en",
    });

    try {
      const result = await signInWithPopup(auth, provider);
      const adminStatus = await resolveIsAdmin(result.user);
      const synced = await upsertUserDoc(result.user, { preferredLocale }, adminStatus);
      setProfile(synced);
      setIsAdmin(adminStatus);
      trackAuthEvent("login", "apple");
      return result.user;
    } catch (err: unknown) {
      const code = typeof err === "object" && err && "code" in err ? String((err as { code: string }).code) : "";
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        await signInWithRedirect(auth, provider);
        return null;
      }
      throw err;
    }
  }, []);

  const sendResetEmail = useCallback(async (email: string) => {
    const { auth } = getFirebaseServices();
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const resendVerificationEmail = useCallback(async () => {
    const { auth } = getFirebaseServices();
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const logout = useCallback(async () => {
    const { auth } = getFirebaseServices();
    await signOut(auth);
  }, []);

  const updateOwnProfile = useCallback(
    async (data: UpdateUserInput) => {
      if (!user) throw new Error("Not authenticated");
      const { db } = getFirebaseServices();
      if (data.displayName && data.displayName !== user.displayName) {
        await updateProfile(user, { displayName: data.displayName });
      }
      const nextPatch: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      if (data.displayName !== undefined) nextPatch.displayName = data.displayName;
      if (data.phone !== undefined) nextPatch.phone = data.phone;
      if (data.company !== undefined) nextPatch.company = data.company;
      if (data.jobTitle !== undefined) nextPatch.jobTitle = data.jobTitle;
      if (data.preferredLocale !== undefined) nextPatch.preferredLocale = data.preferredLocale;
      if (data.deletionRequested !== undefined) {
        nextPatch.deletionRequested = data.deletionRequested;
        nextPatch.deletionRequestedAt = data.deletionRequested ? new Date().toISOString() : null;
      }

      await setDoc(doc(db, "users", user.uid), nextPatch, { merge: true });
      setProfile((prev) => (prev ? { ...prev, ...data } : prev));
    },
    [user]
  );

  const deleteOwnAccount = useCallback(
    async (password?: string) => {
      const { auth, db } = getFirebaseServices();
      const currentUser = auth.currentUser;
      if (!currentUser) throw new Error("Not authenticated");

      if (password && currentUser.email) {
        const credential = EmailAuthProvider.credential(currentUser.email, password);
        await reauthenticateWithCredential(currentUser, credential);
      }

      try {
        await deleteDoc(doc(db, "users", currentUser.uid));
      } catch {
        // Proceed with Firebase Auth account deletion even if profile doc does not exist
      }

      await deleteUser(currentUser);
      setUser(null);
      setProfile(null);
      setIsAdmin(false);
    },
    []
  );

  const refreshProfile = useCallback(async () => {
    await hydrateUser(user);
  }, [hydrateUser, user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      role: user ? (isAdmin ? "admin" : profile?.role || "client") : null,
      isAdmin,
      loading,
      authError,
      signInEmail,
      signUpEmail,
      signInGoogle,
      signInApple,
      sendResetEmail,
      resendVerificationEmail,
      logout,
      updateOwnProfile,
      deleteOwnAccount,
      refreshProfile,
    }),
    [
      user,
      profile,
      isAdmin,
      loading,
      authError,
      signInEmail,
      signUpEmail,
      signInGoogle,
      signInApple,
      sendResetEmail,
      resendVerificationEmail,
      logout,
      updateOwnProfile,
      deleteOwnAccount,
      refreshProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
