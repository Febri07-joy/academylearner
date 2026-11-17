import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import {
  getMessaging,
  getToken,
  onMessage,
  isSupported
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyDH4Gdhb1ICZ-vne842Gn5Xp-m0ZHOMkgw",
  authDomain: "academy-fjis.firebaseapp.com",
  projectId: "academy-fjis",
  storageBucket: "academy-fjis.firebasestorage.app",
  messagingSenderId: "176549388983",
  appId: "1:176549388983:web:e4145fe81c0d1d01b7a332",
  measurementId: "G-Y10GNJ9LNM"
};

// Public VAPID key terbaru yang kamu kirim
const VAPID_KEY =
  "BMyAn2S5bgyHqqm2e0x4djFpXJ0WnpHDZmV3E-yAl_eG-FstG7GJyPv1UEeF9aZwIgfUYKGGGxzf2ZZ_kaKME2I";

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const button = document.getElementById("fjisEnablePush");
const status = document.getElementById("fjisPushStatus");

if (button && status) {
  let user = null;
  let foregroundListenerReady = false;

  onAuthStateChanged(auth, (currentUser) => {
    user = currentUser;
    button.disabled = !user;
    button.textContent = user
      ? "Aktifkan notifikasi update"
      : "Login untuk mengaktifkan notifikasi";

    if (!user) {
      status.textContent =
        "Login ke akun FJIS lalu kembali ke halaman ini untuk mengaktifkan notifikasi.";
    }
  });

  button.addEventListener("click", async () => {
    if (!user) {
      status.textContent = "Login dulu, lalu buka kembali halaman ini.";
      return;
    }

    if (!("Notification" in window) || !("serviceWorker" in navigator)) {
      status.textContent = "Browser ini belum mendukung notifikasi web.";
      return;
    }

    button.disabled = true;
    status.textContent = "Meminta izin notifikasi…";

    try {
      if (!(await isSupported())) {
        throw new Error("FCM tidak didukung browser ini.");
      }

      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        throw new Error("Izin notifikasi belum diberikan.");
      }

      const registration = await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js"
      );

      const messaging = getMessaging(app);
      const token = await getToken(messaging, {
        vapidKey: VAPID_KEY,
        serviceWorkerRegistration: registration
      });

      if (!token) {
        throw new Error("Browser belum memberi token notifikasi.");
      }

      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(token)
      );

      const tokenId = Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, "0")
      ).join("");

      const deviceRef = doc(
        collection(db, "pushSubscriptions", user.uid, "devices"),
        tokenId
      );

      await setDoc(
        deviceRef,
        {
          token,
          userAgent: navigator.userAgent.slice(0, 300),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );

      if (!foregroundListenerReady) {
        onMessage(messaging, (payload) => {
          const title =
            payload.notification?.title ||
            payload.data?.title ||
            "FJIS Academy punya update";

          const body =
            payload.notification?.body ||
            payload.data?.body ||
            "Ada pembaruan baru.";

          if (Notification.permission === "granted") {
            new Notification(title, {
              body,
              icon: "/assets/fjis-pwa-icon.svg"
            });
          }
        });

        foregroundListenerReady = true;
      }

      status.textContent =
        "Notifikasi aktif di perangkat ini. Kamu akan menerima update baru selama izin tetap aktif.";
      button.textContent = "Notifikasi aktif";
    } catch (error) {
      console.error("FCM opt-in", error);
      status.textContent =
        error.message || "Notifikasi gagal diaktifkan.";
      button.disabled = false;
    }
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/firebase-messaging-sw.js")
      .catch((error) => {
        console.error("FCM service worker", error);
      });
  });
}
