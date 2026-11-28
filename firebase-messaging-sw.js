importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

const CACHE_NAME = "uniday-offline-v2";
const APP_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith(".apk")) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});

firebase.initializeApp({
  apiKey: "AIzaSyDyvBrSFXSo_LdkW8j9y5H_IZQorISHUrY",
  authDomain: "uniy-day.firebaseapp.com",
  projectId: "uniy-day",
  storageBucket: "uniy-day.firebasestorage.app",
  messagingSenderId: "559255914429",
  appId: "1:559255914429:web:c5d5f57760a5b85c5c74d4"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "🎓 تذكير UniDay";
  const options = {
    body: payload.notification?.body || "لديك تذكير جديد في UniDay",
    icon: "https://cdn-icons-png.flaticon.com/512/2997/2997322.png",
    badge: "https://cdn-icons-png.flaticon.com/512/2997/2997322.png",
    data: payload.data || {}
  };
  self.registration.showNotification(title, options);
});
