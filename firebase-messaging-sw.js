importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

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
  const title = payload.notification?.title || "🎓 تذكير من UniDay";
  const options = {
    body: payload.notification?.body || "لديك واجب اقترب موعد تسليمه!",
    icon: "https://cdn-icons-png.flaticon.com/512/2997/2997322.png",
    badge: "https://cdn-icons-png.flaticon.com/512/2997/2997322.png",
    vibrate: [200, 100, 200],
    data: { url: "https://abdoukhodja88-lgtm.github.io/Uniy_day/" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data?.url || "https://abdoukhodja88-lgtm.github.io/Uniy_day/")
  );
});
