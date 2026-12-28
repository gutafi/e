// قطافي — عامل الخدمة (لتثبيت التطبيق). لا يخزّن صفحات قديمة: كل شيء من الشبكة.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response('<meta charset="utf-8"><body dir="rtl" style="font-family:sans-serif;text-align:center;padding:40px">لا يوجد اتصال بالإنترنت</body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
