self.addEventListener("push", event => {
  let message = {};
  try { message = event.data?.json() || {}; } catch { /* Display a generic alert if the payload is unreadable. */ }
  const path = /^\/admin(?:\/order\/LTG-[A-F0-9]{8})?$/.test(message.path || "") ? message.path : "/admin";
  event.waitUntil(self.registration.showNotification(message.title || "Letters to God Orders", {
    body: message.body || "Open Orders to check your latest payments.",
    icon: "/moon-icon-192.png",
    tag: message.tag,
    data: { path },
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(event.notification.data?.path || "/admin", self.location.origin);
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const matching = windows.find(client => new URL(client.url).pathname === target.pathname);
    if (matching) return matching.focus();
    const dashboard = windows.find(client => new URL(client.url).pathname === "/admin");
    if (dashboard) {
      const navigated = await dashboard.navigate(target.href).catch(() => null);
      if (navigated) return navigated.focus();
    }
    return self.clients.openWindow(target.href);
  })());
});
