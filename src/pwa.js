// Register the service worker that makes the game installable and playable offline (#17).
if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(() => { /* offline play is a bonus; the game works without it */ });
  });
}
