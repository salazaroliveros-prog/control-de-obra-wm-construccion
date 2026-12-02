/**
 * Firebase Configuration for Dise-os-wm Application
 * 
 * This file contains the Firebase project configuration.
 * Replace the placeholder values with your actual Firebase project config.
 * 
 * @see https://firebase.google.com/docs/web/learn-more#config-object
 */

// TODO: Replace with your Firebase project configuration
// Go to https://console.firebase.google.com/ to create a project and get your config
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

/**
 * Firebase App Initialization
 * 
 * Initializes Firebase app only once. Uses modular SDK syntax.
 * Import { initializeApp } from "firebase/app";
 * Import { getFirestore } from "firebase/firestore";
 * Import { getAuth } from "firebase/auth";
 */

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