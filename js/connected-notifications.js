import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import {
  getFirestore, collection, doc, getDoc, setDoc, serverTimestamp,
  query, orderBy, limit, where, onSnapshot,
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const config = {
  apiKey: "AIzaSyDH4Gdhb1ICZ-vne842Gn5Xp-m0ZHOMkgw",
  authDomain: "academy-fjis.firebaseapp.com",
  projectId: "academy-fjis",
  storageBucket: "academy-fjis.firebasestorage.app",
  messagingSenderId: "176549388983",
  appId: "1:176549388983:web:e4145fe81c0d1d01b7a332",
};
const app = getApps().length ? getApps()[0] : initializeApp(config);
const auth = getAuth(app);
const db = getFirestore(app);
const onDashboard = /\/dashboard\.html$/i.test(location.pathname);
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

const style = document.createElement("style");
style.textContent = `
.connected-updates-button{position:relative;min-width:42px;height:42px;border:1px solid #d8e3da;border-radius:14px;background:#fff;color:#173d2c;font-size:19px;cursor:pointer}
.connected-notify-badge{position:absolute;right:-5px;top:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#c51f3a;color:#fff;font:700 10px/18px system-ui;text-align:center}
 .connected-updates-panel{position:fixed;z-index:10000;right:16px;top:78px;width:min(390px,calc(100vw - 24px));max-height:min(76dvh,660px);overflow:auto;padding:14px;border:1px solid #d8e3da;border-radius:20px;background:#fff;color:#111!important;box-shadow:0 18px 60px #10281835}
.connected-updates-panel[hidden]{display:none}.connected-updates-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:3px 2px 12px}.connected-updates-head h2{margin:0;font:750 18px system-ui}.connected-updates-head button{width:36px;height:36px;border:0;border-radius:50%;background:#eef5ef;color:inherit;font-size:18px}
 .connected-update-item{display:block;width:100%;padding:12px;margin:0 0 8px;text-align:left;border:1px solid #e0e9e2;border-radius:14px;background:#f6faf7;color:#111!important;cursor:pointer}.connected-update-item strong,.connected-update-item small{display:block;color:#111!important}.connected-update-item small{margin-top:5px;color:#343b36!important;line-height:1.4}
 .connected-notify-optin{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 0 14px;border-bottom:1px solid #e3ebe5}.connected-notify-optin button{border:1px solid #d8e3da;border-radius:12px;padding:10px 12px;background:#fff;color:#111;font-weight:750}.connected-notify-optin p{width:100%;margin:0;color:#303833;font:12px/1.4 system-ui}
 .connected-notify-section{margin:12px 0 7px;font:750 12px/1.4 system-ui;color:#202622;text-transform:uppercase;letter-spacing:.06em}.connected-message-item{display:flex;align-items:center;gap:10px}.connected-message-item .connected-message-copy{min-width:0;flex:1}.connected-message-item .connected-message-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.connected-message-count{flex:none;border:1px solid #e0e9e2;border-radius:99px;background:#fff;color:#111;padding:3px 8px;font:800 11px system-ui}
 .connected-social-item{display:flex;align-items:center;gap:10px}.connected-social-item.is-unread{border-color:#e0e9e2;background:#fff}.connected-social-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border:1px solid #e0e9e2;border-radius:12px;background:#fff;color:#124d30;font-size:18px}.connected-social-copy{min-width:0;flex:1}.connected-social-copy strong,.connected-social-copy small{display:block;color:#111!important}.connected-social-copy strong{font-size:12px}.connected-social-copy small{margin-top:4px;color:#343b36!important;font-size:10px}
.connected-bottom-badge{position:absolute;top:2px;right:calc(50% - 30px);min-width:17px;height:17px;padding:0 4px;border-radius:99px;background:#c51f3a;color:#fff;font:700 10px/17px system-ui;box-shadow:0 1px 4px #0003}
 body.fjis-dark .connected-updates-button,body.dark .connected-updates-button,html.connected-dark .connected-updates-button{background:#fff;color:#173d2c;border-color:#d8e3da}
 body.fjis-dark .connected-updates-panel,body.dark .connected-updates-panel,html.connected-dark .connected-updates-panel{background:#fff!important;color:#111!important;border-color:#d8e3da}
 body.fjis-dark .connected-update-item,body.dark .connected-update-item,html.connected-dark .connected-update-item{background:#f6faf7;color:#111!important;border-color:#e0e9e2}
 body.fjis-dark .connected-update-item small,body.dark .connected-update-item small,html.connected-dark .connected-update-item small,body.fjis-dark .connected-social-copy small,body.dark .connected-social-copy small,html.connected-dark .connected-social-copy small{color:#343b36!important}
 body.fjis-dark .connected-social-item.is-unread,body.dark .connected-social-item.is-unread,html.connected-dark .connected-social-item.is-unread{background:#fff!important;border-color:#e0e9e2}body.fjis-dark .connected-social-icon,body.dark .connected-social-icon,html.connected-dark .connected-social-icon{background:#fff!important;border-color:#e0e9e2;color:#124d30}
@media(max-width:600px){.connected-updates-panel{right:10px;top:66px;width:calc(100vw - 20px);max-height:74dvh}}
`;
document.head.append(style);

const mount = document.querySelector(".top-actions")
  || document.querySelector(".header-actions")
  || document.querySelector(".fjis-dashboard-header .header-inner")
  || document.querySelector(".site-header .header-inner")
  || document.body;
const button = document.createElement("button");
button.className = "connected-updates-button";
button.id = "connectedUpdatesButton";
button.type = "button";
button.setAttribute("aria-label", "Notifikasi dan pesan baru");
button.title = "Notifikasi dan pesan baru";
button.innerHTML = '🔔 <span class="connected-notify-badge" id="connectedUpdatesBadge" hidden>0</span>';
mount.append(button);

const panel = document.createElement("aside");
panel.className = "connected-updates-panel";
panel.id = "connectedUpdatesPanel";
panel.hidden = true;
panel.setAttribute("aria-label", "Notifikasi Connected");
panel.innerHTML = '<div class="connected-updates-head"><h2>Notifikasi & pesan</h2><button type="button" id="connectedUpdatesClose" aria-label="Tutup">✕</button></div><div class="connected-notify-optin"><button type="button" data-fjis-enable-push>Aktifkan notifikasi di perangkat ini</button><p data-fjis-push-status>Login dan izinkan notifikasi browser untuk menerima push.</p></div><div id="connectedUpdatesList"><p>Masuk untuk melihat notifikasi.</p></div>';
document.body.append(panel);

const badge = document.getElementById("connectedUpdatesBadge");
const list = document.getElementById("connectedUpdatesList");
let stopEvents = null;
let stopSocialEvents = null;
let stopChats = null;
let uid = "";
let updateReadMs = 0;
let events = [];
let socialEvents = [];
let messageRows = [];
let chatStops = new Map();
let dashboardCounts = null;

function setAppBadge(count) {
  if (!navigator.setAppBadge) return;
  if (count > 0) navigator.setAppBadge(Math.min(count, 99)).catch(() => {});
  else navigator.clearAppBadge?.().catch(() => {});
}

function render() {
  const unreadEvents = events.filter((item) => item.ownerUid !== uid && (item.createdAt?.toMillis?.() || 0) > updateReadMs);
  const recentSocialEvents = socialEvents.filter((item) => {
    const createdAt = item.createdAt?.toMillis?.() || 0;
    const expiresAt = item.expiresAt?.toMillis?.() || 0;
    return createdAt > 0 && createdAt > Date.now() - 24 * 60 * 60 * 1000 && expiresAt > Date.now();
  });
  const unreadSocialEvents = recentSocialEvents.filter((item) => (item.createdAt?.toMillis?.() || 0) > updateReadMs);
  const unreadMessages = dashboardCounts?.messages ?? messageRows.reduce((sum, row) => sum + row.count, 0);
  const total = unreadMessages + unreadEvents.length + unreadSocialEvents.length;
  badge.hidden = total === 0;
  badge.textContent = total > 99 ? "99+" : String(total);
  setAppBadge(total);

  const chats = dashboardCounts?.conversations || messageRows;
  const chatHTML = chats.filter((row) => row.count > 0).sort((a, b) => b.updatedAt - a.updatedAt).map((row) => {
    const url = "/dashboard.html?reachNav=friends&reachMessageUID=" + encodeURIComponent(row.uid) + "&reachMessageName=" + encodeURIComponent(row.name || "Teman");
    return '<button type="button" class="connected-update-item connected-message-item" data-update-url="' + escapeHTML(url) + '"><span aria-hidden="true">💬</span><span class="connected-message-copy"><strong>' + escapeHTML(row.name || "Pesan baru") + '</strong><small>' + escapeHTML(row.preview || "Ada pesan yang belum dibaca.") + '</small></span><span class="connected-message-count">' + (row.count > 99 ? "99+" : row.count) + '</span></button>';
  }).join("");
  const eventHTML = unreadEvents.map((item) => '<button type="button" class="connected-update-item" data-update-url="' + escapeHTML(item.url || "/pages/reels.html") + '"><strong>▣ ' + escapeHTML(item.title || "Update Connected") + '</strong><small>' + escapeHTML(item.body || "Ada pembaruan baru.") + ' · ' + escapeHTML(item.createdAt?.toDate?.().toLocaleString("id-ID") || "Baru saja") + '</small></button>').join("");
  const socialHTML = recentSocialEvents.map((item) => {
    const actor = item.actorName || "Pengguna Connected";
    const messages = {
      video_like: ["Menyukai postingan Anda", "♥"],
      video_comment: ["Memberi komentar pada postingan Anda", "💬"],
      video_share: ["Membagikan postingan Anda", "↗"],
      video_repost: ["Memposting ulang postingan Anda", "↻"],
      profile_follow: ["Mulai mengikuti Anda", "＋"],
      story_like: ["Menyukai story Anda", "♥"],
      story_comment: ["Memberi komentar pada story Anda", "💬"],
      story_reply: ["Membalas story Anda", "↩"],
    };
    const [verb, icon] = messages[item.kind] || ["Berinteraksi dengan postingan Anda", "✦"];
    const target = item.storyId
      ? "/pages/reels.html?story=" + encodeURIComponent(item.storyId)
      : item.kind === "profile_follow"
        ? "/pages/dashboard.html"
        : "/pages/reels.html?video=" + encodeURIComponent(item.videoId || "");
    const unread = (item.createdAt?.toMillis?.() || 0) > updateReadMs;
    return '<button type="button" class="connected-update-item connected-social-item' + (unread ? ' is-unread' : '') + '" data-update-url="' + escapeHTML(target) + '"><span class="connected-social-icon" aria-hidden="true">' + icon + '</span><span class="connected-social-copy"><strong>' + escapeHTML(actor) + ' ' + escapeHTML(verb) + '</strong><small>' + escapeHTML(item.createdAt?.toDate?.().toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" }) || "Baru saja") + ' · tersimpan 24 jam</small></span></button>';
  }).join("");
  list.innerHTML = (chatHTML ? '<h3 class="connected-notify-section">Pesan belum dibaca</h3>' + chatHTML : "")
    + (socialHTML ? '<h3 class="connected-notify-section">Aktivitas Connected · 24 jam</h3>' + socialHTML : "")
    + (eventHTML ? '<h3 class="connected-notify-section">Pembaruan</h3>' + eventHTML : "")
    + (!chatHTML && !eventHTML && !socialHTML ? "<p>Semua sudah dibaca. Belum ada notifikasi baru.</p>" : "");
}

function watchChat(chatId, chatData) {
  if (chatStops.has(chatId)) return;
  const otherUid = (Array.isArray(chatData.members) ? chatData.members : []).find((member) => member !== uid);
  if (!otherUid) return;
  let stopRead = null;
  let stopMessages = null;
  let lastReadMs = 0;
  const updateChat = (snapshot) => {
    const incoming = snapshot.docs.map((message) => ({ id: message.id, ...message.data() }))
      .filter((message) => message.recipientUid === uid && (message.createdAt?.toMillis?.() || 0) > lastReadMs);
    const last = incoming[0];
    getDoc(doc(db, "userDirectory", otherUid)).then((profile) => {
      const data = profile.exists() ? profile.data() : {};
      messageRows = messageRows.filter((row) => row.chatId !== chatId);
      if (incoming.length) messageRows.push({
        chatId, uid: otherUid,
        name: data.name || data.username || "Teman",
        preview: String(last?.text || "Mengirim lampiran").slice(0, 110),
        count: incoming.length,
        updatedAt: last?.createdAt?.toMillis?.() || 0,
      });
      render();
    }).catch(() => render());
  };
  stopRead = onSnapshot(doc(db, "directChats", chatId, "readState", uid), (marker) => {
    lastReadMs = marker.exists() ? marker.data().lastReadAt?.toMillis?.() || 0 : 0;
    stopMessages?.();
    stopMessages = onSnapshot(query(collection(db, "directChats", chatId, "messages"), orderBy("createdAt", "desc"), limit(100)), updateChat, (error) => console.info("Connected unread message listener", error.code || ""));
  }, (error) => console.info("Connected read state listener", error.code || ""));
  chatStops.set(chatId, () => { stopRead?.(); stopMessages?.(); });
}

function startMessages(user) {
  if (onDashboard) return;
  stopChats?.();
  stopChats = onSnapshot(query(collection(db, "directChats"), where("members", "array-contains", user.uid)), (snapshot) => {
    const activeIds = new Set(snapshot.docs.map((item) => item.id));
    for (const [chatId, stop] of chatStops) {
      if (!activeIds.has(chatId)) { stop(); chatStops.delete(chatId); }
    }
    snapshot.docs.forEach((item) => watchChat(item.id, item.data()));
  }, (error) => console.info("Connected chat list listener", error.code || ""));
}

window.addEventListener("connected:unread-count", (event) => {
  if (event.detail?.uid === uid) { dashboardCounts = event.detail; render(); }
});

function start(user) {
  uid = user.uid;
  getDoc(doc(db, "userNotificationState", uid)).then((snapshot) => {
    if (snapshot.exists()) updateReadMs = snapshot.data().readAt?.toMillis?.() || 0;
    else {
      updateReadMs = Date.now();
      return setDoc(doc(db, "userNotificationState", uid), { readAt: serverTimestamp(), updatedAt: serverTimestamp() });
    }
  }).catch((error) => console.info("Connected notification state", error.code || ""));
  stopEvents = onSnapshot(query(collection(db, "notificationEvents"), orderBy("createdAt", "desc"), limit(40)), (snapshot) => {
    events = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    render();
  }, (error) => {
    list.innerHTML = "<p>Pembaruan belum dapat dimuat. Periksa Firestore Rules.</p>";
    console.warn("Connected update feed", error.code || "");
  });
  stopSocialEvents = onSnapshot(query(collection(db, "connectedNotifications", uid, "items"), orderBy("createdAt", "desc"), limit(100)), (snapshot) => {
    socialEvents = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    render();
  }, (error) => console.info("Connected social notification listener", error.code || ""));
  startMessages(user);
  if (window.connectedUnreadSnapshot?.uid === uid) dashboardCounts = window.connectedUnreadSnapshot;
}

function stop() {
  stopEvents?.(); stopEvents = null;
  stopSocialEvents?.(); stopSocialEvents = null;
  stopChats?.(); stopChats = null;
  for (const stopChat of chatStops.values()) stopChat();
  chatStops.clear(); events = []; socialEvents = []; messageRows = []; dashboardCounts = null; uid = ""; updateReadMs = 0;
  render();
}

onAuthStateChanged(auth, (user) => {
  stop();
  if (user) start(user);
  else list.innerHTML = "<p>Login untuk melihat notifikasi.</p>";
});

async function markUpdatesRead() {
  if (!uid) return;
  updateReadMs = Date.now();
  render();
  try {
    await setDoc(doc(db, "userNotificationState", uid), { readAt: serverTimestamp(), updatedAt: serverTimestamp() }, { merge: true });
  } catch (error) { console.info("Connected notification read marker", error.code || ""); }
}

button.addEventListener("click", () => { panel.hidden = !panel.hidden; if (!panel.hidden) markUpdatesRead(); });
document.getElementById("connectedUpdatesClose").addEventListener("click", () => { panel.hidden = true; });
list.addEventListener("click", (event) => {
  const item = event.target.closest("[data-update-url]");
  if (!item) return;
  try {
    const target = new URL(item.dataset.updateUrl, location.origin);
    if (target.origin === location.origin) location.href = target.href;
  } catch { /* Ignore malformed destinations. */ }
});
document.addEventListener("keydown", (event) => { if (event.key === "Escape") panel.hidden = true; });
