self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.mode !== "navigate" || !request.url.startsWith(self.registration.scope)) return;

  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>LIORA Organizer</title><h1>Du bist offline</h1><p>Verbinde dich mit dem Internet, um deine Bereiche und Links zu laden.</p><a href="./">Erneut laden</a></html>',
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }
  )));
});
