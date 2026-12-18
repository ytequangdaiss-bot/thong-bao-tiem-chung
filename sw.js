self.addEventListener('push', function (event) {
  let data = { title: 'Trạm Y tế Nam Sầm Sơn', body: 'Bạn có thông báo lịch hẹn mới.', url: './' };
  try {
    if (event.data) data = Object.assign(data, event.data.json());
  } catch (e) {}

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      data: { url: data.url || './' }
    })
  );
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(clients.openWindow(targetUrl));
});
