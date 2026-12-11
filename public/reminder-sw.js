// Shows the evening streak reminder. It does not cache pages or intercept requests.
self.addEventListener("push", (event) => {
  event.waitUntil(
    self.registration.showNotification("Your streak ends tonight", {
      body: "Open Preplira before midnight to keep it going.",
      icon: "/preplira-icon-192.png",
      tag: "streak-reminder",
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/dashboard"));
});
