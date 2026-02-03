const CACHE_NAME = "my-pwa-cache-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./app.js",
  "./logo.png"
];

// 1. Install Event: เก็บไฟล์ลง Cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching assets...");
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// 2. Fetch Event: เมื่อมีการขอข้อมูล ให้ดึงจาก Cache ก่อน ถ้าไม่มีค่อยต่อเน็ต
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});