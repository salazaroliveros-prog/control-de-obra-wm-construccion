/**
 * Firebase Configuration for Dise-os-wm Application
 *
 * This file uses Vite's import.meta.env for environment variables.
 * Firebase config values are injected at build time via GitHub Actions secrets.
 *
 * @see https://firebase.google.com/docs/web/learn-more#config-object
 */

import { initializeApp } from 'firebase/app'
import type { FirebaseOptions } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
} satisfies FirebaseOptions

const requiredConfigKeys: (keyof typeof firebaseConfig)[] = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
]
const missingConfigKeys = requiredConfigKeys.filter((key) => !firebaseConfig[key])

if (missingConfigKeys.length > 0) {
  throw new Error(`Missing Firebase configuration: ${missingConfigKeys.join(', ')}`)
}

export const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)
export const auth = getAuth(app)
export const storage = getStorage(app)

export type { User } from 'firebase/auth'
