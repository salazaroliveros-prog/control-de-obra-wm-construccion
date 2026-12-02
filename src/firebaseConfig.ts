/**
 * Firebase Configuration for Dise-os-wm Application
 *
 * This file contains the Firebase project configuration
 * extracted from the .env file with real credentials.
 *
 * @see https://firebase.google.com/docs/web/learn-more#config-object
 */

// Your web app's Firebase configuration from .env file
const firebaseConfig = {
  apiKey: "AIzaSyA4B9Z1QzS4Wm_7E6i_uae_AfRcekAVFDA",
  authDomain: "wm-constructora.firebaseapp.com",
  projectId: "wm-constructora",
  storageBucket: "wm-constructora.firebasestorage.app",
  messagingSenderId: "848475951616",
  appId: "1:848475951616:web:5308c86e87ab782dc9bee5",
  measurementId: "G-FSJ95SMB6H"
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
