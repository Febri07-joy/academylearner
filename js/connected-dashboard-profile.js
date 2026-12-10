import { getApps } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore, collection, doc, getDoc, getDocs, getCountFromServer, query, where, limit } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

(() => {
  const overlay = document.getElementById("fjisOwnProfileOverlay"), body = document.getElementById("fjisOwnProfileBody");
  if (!overlay || !body) return;
  const app = getApps()[0], auth = app ? getAuth(app) : null, db = app ? getFirestore(app) : null;
  let viewer = null, targetUid = null, profile = {}, ownPosts = [], ownReposts = [], activeTab = "posts", savedOverflow = "", loading = false, loadVersion = 0;
  const el = (tag, cls = "", text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = String(text); return n; };
  const safe = value => { try { const u = new URL(String(value || ""), location.href); return ["https:", 
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  "http:"].includes(u.protocol) ? u.href : ""; } catch { return ""; } };
  const stamp = value => value?.toDate?.() || value || null;
  const ms = value => { const d = stamp(value); return d ? new Date(d).getTime() || 0 : 0; };
  const count = value => Number.isFinite(Number(value)) ? new Intl.NumberFormat("id-ID").format(Number(value)) : "—";
  function avatar(target, url, name) { const src = safe(url); if (!src) { target.textContent = String(name || "P").trim().slice(0, 1).toUpperCase(); return; } const img = el("img"); img.src = src; img.alt = "Foto profil"; img.loading = "lazy"; img.referrerPolicy = "no-referrer"; img.onerror = () => { target.replaceChildren(document.createTextNode(String(name || "P").slice(0, 1).toUpperCase())); }; target.replaceChildren(img); }
  function close() { loadVersion++; loading = false; overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); document.body.style.overflow = savedOverflow; body.replaceChildren(); }
  function mediaInfo(item, slide) { const s = slide && typeof slide === "object" ? slide : {}; const url = safe(typeof slide === "string" ? slide : s.url || s.mediaUrl || s.src || (slide ? "" : item.mediaUrl || item.imageUrl || item.thumbnailUrl)); const kind = String(s.mediaType || s.type || item.mediaType || "").toLowerCase(); return { url, text: kind === "text", video: ["video", "external"].includes(kind) || /\.(mp4|webm|mov|m4v)(?:[?#].*)?$/i.test(url) || /\/video\/upload\//i.test(url), poster: safe(s.thumbnailUrl || s.poster || item.thumbnailUrl || item.posterUrl || "") }; }
  function itemsForTab() { return activeTab === "video" ? ownPosts.filter(p => ["video", "external"].includes(String(p.mediaType || "").toLowerCase())) : activeTab === "reposts" ? ownReposts : ownPosts; }
  function renderDetail(item) {
    body.replaceChildren(); const detail = el("article", "fjis-own-profile-detail"), back = el("button", "fjis-own-profile-detail-back", "← Kembali ke profil"); back.type = "button"; back.onclick = renderProfile;
    const author = el("div", "fjis-own-profile-detail-author"), photo = el("span", "fjis-own-profile-avatar"); avatar(photo, profile.avatarUrl || profile.photoURL || viewer?.photoURL, profile.name); author.append(photo, el("strong", "", profile.name || "Pelajar Connected"));
    if (String(item.mediaType || "").toLowerCase() === "text") {
      detail.append(back, author, el("p", "fjis-own-profile-detail-caption fjis-own-profile-text-post", item.caption || ""));
      const date = stamp(item.createdAt); if (date && !Number.isNaN(new Date(date).getTime())) detail.append(el("time", "fjis-own-profile-detail-date", new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(date))));
      body.append(detail); return;
    }
    const stage = el("div", "fjis-own-profile-detail-media"), slides = Array.isArray(item.slides) && item.slides.length ? item.slides : [null]; let index = 0;
    const draw = () => { stage.replaceChildren(); const m = mediaInfo(item, slides[index]); if (!m.url) stage.append(el("p", "fjis-own-profile-empty", "Media postingan tidak memiliki pratinjau.")); else if (m.video) { const v = el("video"); v.src = m.url; v.controls = true; v.playsInline = true; v.preload = "metadata"; if (m.poster) v.poster = m.poster; stage.append(v); } else { const img = el("img"); img.src = m.url; img.alt = "Media postingan"; img.referrerPolicy = "no-referrer"; stage.append(img); }
      if (slides.length > 1) { const pos = el("span", "fjis-own-profile-detail-position", `${index + 1} / ${slides.length}`), controls = el("div", "fjis-own-profile-detail-controls"), prev = el("button", "", "‹"), next = el("button", "", "›"); prev.type = next.type = "button"; prev.setAttribute("aria-label", "Media sebelumnya"); next.setAttribute("aria-label", "Media berikutnya"); prev.onclick = () => { index = (index - 1 + slides.length) % slides.length; draw(); }; next.onclick = () => { index = (index + 1) % slides.length; draw(); }; controls.append(prev, next); stage.append(pos, controls); }
    }; draw();
    detail.append(back, author, stage, el("p", "fjis-own-profile-detail-caption", item.caption || ""));
    const date = stamp(item.createdAt); if (date && !Number.isNaN(new Date(date).getTime())) detail.append(el("time", "fjis-own-profile-detail-date", new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(new Date(date))));
    if (item.mediaUrl || item.mediaType === "video" || item.mediaType === "carousel") { const link = el("a", "fjis-own-profile-open-reels", "Buka di Reels untuk berinteraksi ↗"); link.href = `./reels.html?video=${encodeURIComponent(item.id || "")}`; detail.append(link); }
    body.append(detail);
  }
  function renderProfile() {
    body.replaceChildren(); if (!viewer) { body.append(el("p", "fjis-own-profile-message", "Masuk ke Connected untuk melihat profil.")); return; }
    const isOwnProfile = targetUid === viewer.uid;
    const shell = el("section", "fjis-own-profile-content"), heading = el("section", "fjis-own-profile-heading"), photo = el("div", "fjis-own-profile-avatar"); avatar(photo, profile.avatarUrl || profile.photoURL || (isOwnProfile ? viewer.photoURL : ""), profile.name || (isOwnProfile ? viewer.displayName : "Pelajar Connected"));
    const identity = el("div", "fjis-own-profile-identity"); identity.append(el("h1", "", profile.name || (isOwnProfile ? viewer.displayName : "Pelajar Connected") || "Pelajar Connected"), el("p", "", "@" + String(profile.username || "pelajar").replace(/^@/, "")));
    const stats = el("div", "fjis-own-profile-stats"); [[profile.postCount, "postingan"], [profile.followersCount, "pengikut"], [profile.followingCount, "mengikuti"]].forEach(([n, label]) => { const box = el("div", "fjis-own-profile-stat"); box.append(el("strong", "", count(n)), el("span", "", label)); stats.append(box); }); identity.append(stats); heading.append(photo, identity); shell.append(heading);
    if (profile.bio) shell.append(el("p", "fjis-own-profile-bio", profile.bio));
    if (isOwnProfile) { const controls = el("div", "fjis-own-profile-controls"), edit = el("button", "fjis-own-profile-edit", "Edit profil"), logout = el("button", "fjis-own-profile-edit fjis-own-profile-logout", "Keluar"); edit.type = logout.type = "button"; edit.onclick = () => { close(); document.getElementById("openProfileSettings")?.click(); }; logout.onclick = () => document.getElementById("logoutButton")?.click(); controls.append(edit, logout); shell.append(controls); }
    const more = el("details", "fjis-own-profile-more"); more.append(el("summary", "", "Lainnya")); const fields = el("dl", "fjis-own-profile-fields");
    [["Status", profile.status], ["Kelas / jenjang", profile.grade], ["Sekolah / kampus", profile.school], ["Kota", profile.city], ["Tentang saya", profile.bio], ["Minat", profile.interests]].forEach(([label, value]) => { fields.append(el("dt", "", label), el("dd", "", value || "Belum diisi")); }); more.append(fields); shell.append(more);
    const tabs = el("nav", "fjis-own-profile-tabs"); tabs.setAttribute("aria-label", "Kategori postingan profil"); [["posts", "Postingan"], ["video", "Video / Reels"], ["reposts", "Posting ulang"]].forEach(([key, label]) => { const b = el("button", "fjis-own-profile-tab" + (activeTab === key ? " is-active" : ""), label); b.type = "button"; b.setAttribute("aria-pressed", String(activeTab === key)); b.onclick = () => { activeTab = key; renderProfile(); }; tabs.append(b); }); shell.append(tabs);
    const grid = el("div", "fjis-own-profile-grid"), entries = itemsForTab(); if (!entries.length) grid.append(el("p", "fjis-own-profile-empty", activeTab === "reposts" ? "Belum ada postingan ulang." : "Belum ada postingan di tab ini."));
    entries.forEach(item => { const card = el("button", "fjis-own-profile-tile"); card.type = "button"; card.setAttribute("aria-label", "Buka postingan " + String(item.caption || "Connected").slice(0, 80)); const m = mediaInfo(item, Array.isArray(item.slides) ? item.slides[0] : null); if (m.url && m.video) { const v = el("video", "fjis-own-profile-thumb"); v.src = m.url; v.muted = true; v.playsInline = true; v.preload = "metadata"; if (m.poster) v.poster = m.poster; card.append(v); card.append(el("span", "fjis-own-profile-tile-kind", "▶")); } else if (m.url) { const img = el("img", "fjis-own-profile-thumb"); img.src = m.url; img.alt = "Pratinjau postingan"; img.loading = "lazy"; img.referrerPolicy = "no-referrer"; card.append(img); } else card.append(el("span", "fjis-own-profile-text-tile", item.caption || "Postingan Connected")); if (Array.isArray(item.slides) && item.slides.length > 1) card.append(el("span", "fjis-own-profile-tile-count", item.slides.length + " foto/video")); card.onclick = () => renderDetail(item); grid.append(card); });
    shell.append(grid); body.append(shell);
  }
  async function loadProfile() {
    if (!viewer || !db || loading) return; loading = true; const requestVersion = loadVersion; body.replaceChildren(el("p", "fjis-own-profile-message", "Memuat profil dan postingan…")); const uid = targetUid || viewer.uid, isOwnProfile = uid === viewer.uid;
    const postCountQuery = query(collection(db, "connectedVideos"), where("ownerUid", "==", uid), where("status", "==", "published")); const postQuery = query(postCountQuery, limit(120));
    const result = await Promise.allSettled([getDoc(doc(db, "userDirectory", uid)), isOwnProfile ? getDoc(doc(db, "users", uid)) : Promise.resolve(null), getDocs(postQuery), getCountFromServer(postCountQuery), getCountFromServer(collection(db, "connectedProfiles", uid, "followers")), getCountFromServer(collection(db, "connectedProfiles", uid, "following")), getDocs(query(collection(db, "connectedProfiles", uid, "reposts"), limit(100)))]);
    if (requestVersion !== loadVersion) return;
    const value = i => result[i].status === "fulfilled" ? result[i].value : null, directory = value(0), privateSnap = value(1), postSnap = value(2), postCountSnap = value(3);
    const dir = directory?.exists() ? directory.data() : {}, own = privateSnap?.exists() ? privateSnap.data() : {};
    profile = { ...own, ...dir, name: dir.name || dir.displayName || own.name || (isOwnProfile ? viewer.displayName : "") || "Pelajar Connected", username: dir.username || own.username || (isOwnProfile ? String(viewer.email || "").split("@")[0] : "pelajar"), avatarUrl: dir.avatarUrl || dir.photoURL || own.avatarUrl || (isOwnProfile ? viewer.photoURL : "") || "", photoURL: dir.avatarUrl || dir.photoURL || own.avatarUrl || (isOwnProfile ? viewer.photoURL : "") || "", postCount: postCountSnap?.data()?.count ?? (postSnap?.size || 0), followersCount: value(4)?.data()?.count, followingCount: value(5)?.data()?.count };
    ownPosts = postSnap ? postSnap.docs.map(row => ({ id: row.id, ...row.data() })).filter(p => p.status === "published").sort((a, b) => ms(b.createdAt) - ms(a.createdAt)) : [];
    ownReposts = []; const repostSnap = value(6); if (repostSnap) { const resolved = await Promise.allSettled(repostSnap.docs.map(async row => { const relation = row.data(), id = String(relation.videoId || row.id), snap = await getDoc(doc(db, "connectedVideos", id)); return snap.exists() && snap.data().status === "published" ? { id, ...snap.data(), repostedAt: relation.createdAt, isRepost: true } : null; })); ownReposts = resolved.filter(x => x.status === "fulfilled" && x.value).map(x => x.value).sort((a, b) => ms(b.repostedAt) - ms(a.repostedAt)); }
    if (requestVersion !== loadVersion) return; loading = false; if (overlay.classList.contains("open")) renderProfile();
  }
  function open(uid) { targetUid = uid || viewer?.uid || null; if (!overlay.classList.contains("open")) savedOverflow = document.body.style.overflow; loadVersion++; loading = false; overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; renderProfile(); loadProfile(); }
  document.addEventListener("fjis:open-own-profile", () => { window.__fjisOpenOwnProfilePending = false; open(viewer?.uid); });
  document.addEventListener("fjis:open-community-profile", event => { const uid = String(event.detail?.uid || ""); if (uid && viewer && uid !== viewer.uid) open(uid); else if (uid) open(viewer?.uid); });
  if (window.__fjisOpenOwnProfilePending) open(viewer?.uid); document.getElementById("fjisOwnProfileBack")?.addEventListener("click", close);
  overlay.addEventListener("click", event => { if (event.target === overlay) close(); }); document.addEventListener("keydown", event => { if (event.key === "Escape" && overlay.classList.contains("open")) close(); });
  window.addEventListener("fjis:profile-updated", event => { if (!event.detail || event.detail.uid === (targetUid || viewer?.uid)) { profile = { ...profile, ...(event.detail || {}) }; if (overlay.classList.contains("open")) renderProfile(); } });
  if (auth) onAuthStateChanged(auth, user => { viewer = user; if (user && overlay.classList.contains("open")) { if (!targetUid) targetUid = user.uid; loadVersion++; loading = false; loadProfile(); } else if (!user && overlay.classList.contains("open")) renderProfile(); });
})();



