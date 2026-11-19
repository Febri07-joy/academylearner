import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js';
import { getAuth, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js';
import { getFirestore, collection, doc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js';
import { getMessaging, getToken, onMessage, isSupported } from 'https://www.gstatic.com/firebasejs/12.4.0/firebase-messaging.js';

const firebaseConfig = {
  apiKey: 'AIzaSyDH4Gdhb1ICZ-vne842Gn5Xp-m0ZHOMkgw',
  authDomain: 'academy-fjis.firebaseapp.com',
  projectId: 'academy-fjis',
  storageBucket: 'academy-fjis.firebasestorage.app',
  messagingSenderId: '176549388983',
  appId: '1:176549388983:web:e4145fe81c0d1d01b7a332',
  measurementId: 'G-Y10GNJ9LNM'
};
// Public VAPID key terbaru dari pemilik project; decode-nya 65 byte (format P-256).
const VAPID_KEY = 'BMyAn2S5bgyHqqm2e0x4djFpXJ0WnpHDZmV3E-yAl_eG-FstG7GJyPv1UEeF9aZwIgfUYKGGGxzf2ZZ_kaKME2I';
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const button = document.getElementById('fjisEnablePush');
const status = document.getElementById('fjisPushStatus');
let messaging = null;
let foregroundListenerReady = false;
let registering = false;

async function registerDevice(user, askPermission) {
  if (!user || registering) return;
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    if (status) status.textContent = 'Browser ini belum mendukung notifikasi web.';
    return;
  }
  registering = true;
  if (button) button.disabled = true;
  if (status) status.textContent = askPermission ? 'Meminta izin notifikasi…' : 'Menyambungkan notifikasi yang sudah diizinkan…';
  try {
    if (!(await isSupported())) throw new Error('Notifikasi web tidak didukung browser ini.');
    let permission = Notification.permission;
    if (permission === 'default' && askPermission) permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      throw new Error(permission === 'denied'
        ? 'Izin notifikasi diblokir. Ubah izin situs di pengaturan browser.'
        : 'Izin notifikasi belum diberikan.');
    }
    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
    messaging = getMessaging(app);
    const token = await getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: registration });
    if (!token) throw new Error('Browser belum memberikan token notifikasi.');
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
    const tokenId = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    await setDoc(doc(collection(db, 'pushSubscriptions', user.uid, 'devices'), tokenId), {
      token, userAgent: navigator.userAgent.slice(0, 300), createdAt: serverTimestamp(), updatedAt: serverTimestamp()
    }, { merge: true });
    if (!foregroundListenerReady) {
      onMessage(messaging, payload => {
        const title = payload.notification?.title || payload.data?.title || 'Connected punya update';
        const body = payload.notification?.body || payload.data?.body || 'Ada pesan atau pembaruan baru.';
        if (Notification.permission === 'granted') new Notification(title, {
          body,
          icon: '/assets/connected-icon-192.png',
          data: { url: payload.data?.url || '/' }
        });
      });
      foregroundListenerReady = true;
    }
    if (status) status.textContent = 'Notifikasi aktif di perangkat ini.';
    if (button) button.textContent = 'Notifikasi aktif';
  } catch (error) {
    console.error('Connected push registration', error);
    if (status) status.textContent = error.message || 'Notifikasi gagal disambungkan.';
    if (button) button.disabled = false;
  } finally {
    registering = false;
  }
}

if (button && status) {
  onAuthStateChanged(auth, user => {
    button.disabled = !user;
    button.textContent = user ? 'Aktifkan notifikasi update' : 'Login untuk mengaktifkan notifikasi';
    if (!user) {
      status.textContent = 'Login ke akun Connected untuk mendaftarkan perangkat ini.';
    } else if ('Notification' in window && Notification.permission === 'granted') {
      // Permission was already granted by the user; refresh this device token without another prompt.
      registerDevice(user, false);
    }
  });
  button.addEventListener('click', () => {
    const user = auth.currentUser;
    if (!user) {
      status.textContent = 'Login dulu, lalu aktifkan notifikasi dari halaman ini.';
      return;
    }
    registerDevice(user, true);
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/firebase-messaging-sw.js')
    .catch(error => console.error('Connected messaging service worker', error)));
}
