/**
 * Setup file for Vitest test environment
 * Configures Jest Testing Library custom matchers
 * Provides mock Firebase environment variables for tests
 */

// Set up Firebase environment variables for test environment
// These are required because App.tsx initializes Firebase on mount
// Must be set before any Firebase imports
process.env.VITE_FIREBASE_API_KEY = 'test-api-key'
process.env.VITE_FIREBASE_AUTH_DOMAIN = 'test-project.firebaseapp.com'
process.env.VITE_FIREBASE_PROJECT_ID = 'test-project'
process.env.VITE_FIREBASE_STORAGE_BUCKET = 'test-project.appspot.com'
process.env.VITE_FIREBASE_MESSAGING_SENDER_ID = '123456789'
process.env.VITE_FIREBASE_APP_ID = '1:123456789:web:test123456789'
process.env.VITE_FIREBASE_MEASUREMENT_ID = 'G-TEST12345678'

// Testing Library custom matchers
import '@testing-library/jest-dom'
