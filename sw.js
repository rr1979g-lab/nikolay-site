/* nikolayshcherbakov.com service worker: makes the site installable and shows push notifications
   ("a new article is out"). Pages always come from the network; nothing is cached. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});

self.addEventListener("push", (event) => {
  let msg = {};
  try { msg = event.data ? event.data.json() : {}; } catch (_) { msg = {}; }
  const title = msg.title || "Nikolay Shcherbakov";
  event.waitUntil(self.registration.showNotification(title, {
    body: msg.body || "",
    icon: "/img/app/icon-192.png",
    badge: "/img/app/badge-96.png",
    image: msg.image || undefined,
    tag: msg.tag || "ns-article",
    data: { url: msg.url || "/" },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "/", self.location.origin);
  if (url.origin !== self.location.origin) return;
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.location.origin) && "focus" in w) { await w.navigate(url.href).catch(() => {}); return w.focus(); }
    }
    return self.clients.openWindow(url.href);
  })());
});
