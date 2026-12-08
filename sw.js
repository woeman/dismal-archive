// Leave the illustrated folios and their media to the normal browser cache.
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      !request.url.startsWith(self.registration.scope)) return;

  event.respondWith(fetch(request).catch(() => new Response(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0a1412">
<title>Offline · Prudence</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0a1412; color: #f5ead5; font: 1.1rem/1.5 Georgia, serif; }
  main { max-width: 28rem; margin: 1.5rem; padding: 1.5rem 0; border-block: 1px solid #897448; }
  h1 { margin: 0; font-weight: normal; }
  a { color: #ead096; }
</style>
<main><h1>Prudence</h1><p>You’re offline. Reconnect to open the archive.</p><a href="">Try again</a></main>
</html>`, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } })));
});
