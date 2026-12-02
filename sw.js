// Service worker kecil PBMoney: hanya untuk menampilkan notifikasi sistem di Android dan menangani ketukan notifikasi.
// Letakkan di folder yang SAMA dengan index.html (HTTPS). Tidak memakai Firebase / layanan berbayar.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const d = event.notification.data || {};
  event.waitUntil((async () => {
    const list = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if ('focus' in c) { await c.focus(); if (d.kind) c.postMessage({ ntf: { k: d.kind, id: d.id } }); return; }
    }
    if (clients.openWindow) return clients.openWindow(self.registration.scope + (d.kind ? '#' + d.kind + '-' + d.id : ''));
  })());
});
