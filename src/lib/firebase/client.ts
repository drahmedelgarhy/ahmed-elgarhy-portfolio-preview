"use client";

import { Capacitor } from "@capacitor/core";
import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import {
  browserLocalPersistence,
  connectAuthEmulator,
  getAuth,
  initializeAuth,
  type Auth,
} from "firebase/auth";
import { connectFirestoreEmulator, getFirestore, type Firestore } from "firebase/firestore";
import { connectStorageEmulator, getStorage, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;
let storageInstance: FirebaseStorage | null = null;
let analyticsPromise: Promise<Analytics | null> | null = null;
let emulatorsConnected = false;
let appCheckInitialized = false;

export function hasFirebaseConfig(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

export function getFirebaseApp(): FirebaseApp {
  if (!appInstance) {
    appInstance = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  }
  return appInstance;
}

function maybeConnectEmulators(auth: Auth, db: Firestore, storage: FirebaseStorage) {
  if (
    emulatorsConnected ||
    typeof window === "undefined" ||
    process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS !== "true"
  ) {
    return;
  }

  emulatorsConnected = true;
  try {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
    connectStorageEmulator(storage, "127.0.0.1", 9199);
  } catch {
    // Ignore duplicate emulator initialization under hot reload.
  }
}

export function getFirebaseServices(): {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  storage: FirebaseStorage;
} {
  const app = getFirebaseApp();
  if (!authInstance) {
    if (typeof window !== "undefined" && Capacitor.isNativePlatform()) {
      try {
        authInstance = initializeAuth(app, { persistence: browserLocalPersistence });
      } catch {
        authInstance = getAuth(app);
      }
    } else {
      authInstance = getAuth(app);
    }
  }
  if (!dbInstance) dbInstance = getFirestore(app);
  if (!storageInstance) storageInstance = getStorage(app);

  maybeConnectEmulators(authInstance, dbInstance, storageInstance);

  if (
    typeof window !== "undefined" &&
    !appCheckInitialized &&
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY &&
    process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS !== "true"
  ) {
    appCheckInitialized = true;
    try {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY),
        isTokenAutoRefreshEnabled: true,
      });
    } catch {
      // Non-fatal if App Check is not yet enabled in console.
    }
  }

  return {
    app,
    auth: authInstance,
    db: dbInstance,
    storage: storageInstance,
  };
}

export async function getFirebaseAnalyticsSafe(): Promise<Analytics | null> {
  if (typeof window === "undefined" || !hasFirebaseConfig()) return null;
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => (supported ? getAnalytics(getFirebaseApp()) : null))
      .catch(() => null);
  }
  return analyticsPromise;
}
