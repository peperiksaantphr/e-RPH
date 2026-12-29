// Pekerja ringkas supaya telefon mengenali laman ini sebagai aplikasi. Tiada data disimpan.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* biar pelayar urus terus */ });
