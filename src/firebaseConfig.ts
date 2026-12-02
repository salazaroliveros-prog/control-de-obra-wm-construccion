/**
 * Firebase Configuration for Dise-os-wm Application
 *
 * This file uses Vite's import.meta.env for environment variables.
 * Firebase config values are injected at build time via GitHub Actions secrets.
 *
 * @see https://firebase.google.com/docs/web/learn-more#config-object
 */

// Read config from Vite environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);     // Firestore database
export const auth = getAuth(app);        // Authentication
export const storage = getStorage(app);  // Storage for files

// Export types for use in components
export type { User } from 'firebase/auth';

// Initialize Auth state listener
export const onAuthStateChanged = (callback: (user: import('firebase/auth').User | null) => void) =>
  auth.onAuthStateChanged(callback);
