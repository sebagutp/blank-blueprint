//@ts-nocheck

// Minimal service worker to avoid 500s on /sw.js during development
// Does not cache or intercept anything

self.addEventListener('install', () => {
	self.skipWaiting();
});

self.addEventListener('activate', (event) => {
	event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
	// no-op
});


