/**
 * Register Service Worker for PWA functionality
 * Enables offline capabilities and push notifications
 */

// Only register if the browser supports service workers
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const url = new URL('../service-worker.js', window.location.href).href

    navigator.serviceWorker.register(url).then((registration) => {
      console.log('SW registered: scope', registration.scope)
    }).catch((registrationError) => {
      console.log('SW registration failed:', registrationError)
    })
  })
}