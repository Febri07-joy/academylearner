import { getApps } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc,
  query, where, orderBy, limit, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

(() => {
  const app = getApps()[0];
  if (!app) return console.error("Dashboard social: Firebase app belum diinisialisasi.");
  const auth = getAuth(app), db = getFirestore(app), $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const CLOUD_NAME = "vt3fv11o";
  const IMAGE_PRESET = "fjis_snbt_media";
  const groupModal = $("fjisGroupsModal"), shareModal = $("fjisSharingModal"), profileModal = $("fjisProfileSettings");
  let me = null, myDirectory = null, activeGroup = null, stopGroups = null, stopGroupMessages = null, groupMembers = [], shareTimer = null;
  const close = (node) => { node?.classList.remove("open"); node?.setAttribute("aria-hidden", "true"); };
  const open = (node) => { node?.classList.add("open"); node?.setAttribute("aria-hidden", "false"); };
  function avatarMarkup(user, cls = "fjis-social-avatar") {
    return user?.avatarUrl
      ? `<img class="${cls}" src="${esc(user.avatarUrl)}" alt="Foto profil ${esc(user.name || user.username || "user")}">`
      : `<span class="${cls} fjis-avatar-fallback">${esc((user?.name || user?.username || "S").slice(0, 1).toUpperCase())}</span>`;
  }
  function showShareResults(users) {
    const host = $("fjisShareResults");
    host.innerHTML = users.length ? users.map((u) => `
      <article class="fjis-social-person">${avatarMarkup(u)}<div class="fjis-social-person-copy"><strong>${esc(u.name || u.username)}</strong><span>@${esc(u.username || "")}${u.status ? ` · ${esc(u.status)}` : ""}</span></div>
      <button type="button" data-view-profile="${esc(u.uid)}">Profil</button><button type="button" data-chat-profile="${esc(u.uid)}">Chat</button></article>`).join("") : `<p class="fjis-social-muted">Belum ada akun yang cocok. Cari dengan nama atau username yang sudah terdaftar.</p>`;
    host.querySelectorAll("[data-view-profile]").forEach((b) => b.onclick = () => showPublicProfile(users.find((u) => u.uid === b.dataset.viewProfile)));
    host.querySelectorAll("[data-chat-profile]").forEach((b) => b.onclick = () => openChat(users.find((u) => u.uid === b.dataset.chatProfile)));
  }
  function showPublicProfile(user) {
    if (!user) return;
    $("fjisPublicProfileBody").innerHTML = `<div class="fjis-public-profile">${avatarMarkup(user, "fjis-social-avatar fjis-social-avatar-large")}<h3>${esc(user.name || user.username)}</h3><p>@${esc(user.username || "")}</p><p>${esc(user.status || "Belum mengatur status")}</p><p>${user.city ? `📍 ${esc(user.city)}` : "Lokasi belum dibagikan"}</p><button type="button" data-public-chat="${esc(user.uid)}">Kirim pesan</button></div>`;
    open($("fjisPublicProfile"));
    $("fjisPublicProfile").querySelector("[data-public-chat]").onclick = () => { close($("fjisPublicProfile")); openChat(user); };
  }
  function openChat(user) {
    if (!user) return;
    close(shareModal);
    $("openMessages")?.click();
    setTimeout(() => window.dispatchEvent(new CustomEvent("fjis:open-chat-user", { detail: user })), 80);
  }
  function searchPeople(inputId, resultsId, statusId, onSelect) {
    const input = $(inputId), results = $(resultsId), status = $(statusId);
    clearTimeout(shareTimer);
    shareTimer = setTimeout(async () => {
      const term = input.value.trim().replace(/^@/, "").toLowerCase();
      if (term.length < 2) { status.textContent = "Ketik minimal 2 karakter."; results.innerHTML = ""; return; }
      try {
        const [a, b] = await Promise.all([
          getDocs(query(collection(db, "userDirectory"), where("usernameLower", ">=", term), where("usernameLower", "<=", term + "\uf8ff"), limit(15))),
          getDocs(query(collection(db, "userDirectory"), where("nameLower", ">=", term), where("nameLower", "<=", term + "\uf8ff"), limit(15)))
        ]);
        const rows = new Map(); [...a.docs, ...b.docs].forEach((d) => { if (d.id !== me.uid) rows.set(d.id, { uid: d.id, ...d.data() }); });
        const users = [...rows.values()];
        status.textContent = users.length ? (inputId === "fjisShareSearch" ? "Pilih profil untuk melihat info atau memulai chat." : "Pilih akun yang ingin ditambahkan.") : "Akun tidak ditemukan.";
        if (inputId === "fjisShareSearch") { showShareResults(users); return; }
        results.innerHTML = users.map((u) => `<button type="button" class="fjis-social-pick" data-pick="${esc(u.uid)}">${avatarMarkup(u)}<span><strong>${esc(u.name || u.username)}</strong><small>@${esc(u.username || "")}</small></span><b>Tambah</b></button>`).join("");
        results.querySelectorAll("[data-pick]").forEach((b) => b.onclick = () => onSelect(users.find((u) => u.uid === b.dataset.pick)));
      } catch (error) { console.error("directory search", error); status.textContent = "Pencarian gagal. Periksa Firestore Rules userDirectory."; }
    }, 250);
  }
  function renderGroupList(snapshot) {
    const host = $("fjisGroupList");
    const rows = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    host.innerHTML = rows.length ? rows.map((g) => `<button type="button" class="fjis-group-row ${activeGroup?.id === g.id ? "active" : ""}" data-group="${esc(g.id)}"><strong>${esc(g.name)}</strong><small>${(g.members || []).length} anggota · ${esc(g.lastMessage || "Grup belajar")}</small></button>`).join("") : `<p class="fjis-social-muted">Belum ada grup. Buat grup belajar pertama kamu.</p>`;
    host.querySelectorAll("[data-group]").forEach((b) => b.onclick = () => openGroup(rows.find((g) => g.id === b.dataset.group)));
  }
  function listenGroups() {
    stopGroups?.();
    stopGroups = onSnapshot(query(collection(db, "studyGroups"), where("members", "array-contains", me.uid), limit(50)), renderGroupList, (e) => { console.error("study groups", e); $("fjisGroupList").innerHTML = `<p class="fjis-social-muted">Grup gagal dimuat. Pastikan Firestore Rules studyGroups sudah ditambahkan.</p>`; });
  }
  function openGroup(group) {
    activeGroup = group;
    $("fjisGroupTitle").textContent = group.name;
    $("fjisGroupMembersLabel").textContent = `${(group.members || []).length} anggota`;
    $("fjisGroupChatForm").hidden = false;
    stopGroupMessages?.();
    const log = $("fjisGroupLog"); log.innerHTML = `<p class="fjis-social-muted">Memuat pesan grup…</p>`;
    stopGroupMessages = onSnapshot(query(collection(db, "studyGroups", group.id, "messages"), orderBy("createdAt", "asc"), limit(150)), (snap) => {
      log.innerHTML = snap.empty ? `<p class="fjis-social-muted">Mulai obrolan belajar di grup ini.</p>` : snap.docs.map((d) => { const m = d.data(); return `<article class="fjis-group-message ${m.senderUid === me.uid ? "mine" : ""}"><strong>${esc(m.senderName || "Teman")}</strong><p>${esc(m.text || "")}</p><time>${m.createdAt?.toDate?.().toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" }) || ""}</time></article>`; }).join("");
      log.scrollTop = log.scrollHeight;
    }, (e) => { console.error("group messages", e); log.innerHTML = `<p class="fjis-social-muted">Pesan grup gagal dimuat. Periksa Rules.</p>`; });
    document.querySelectorAll("#fjisGroupList [data-group]").forEach((button) => button.classList.toggle("active", button.dataset.group === group.id));
  }
  function paintMembers() {
    $("fjisGroupInviteList").innerHTML = groupMembers.map((m, i) => `<span>${esc(m.name || m.username)} <button type="button" data-remove-member="${i}" aria-label="Hapus anggota">×</button></span>`).join("");
    $("fjisGroupInviteList").querySelectorAll("[data-remove-member]").forEach((b) => b.onclick = () => { groupMembers.splice(Number(b.dataset.removeMember), 1); paintMembers(); });
  }
  async function saveProfile() {
    if (!me || !myDirectory) return;
    const status = $("fjisProfileStatusSelect").value;
    const city = $("fjisProfileCity").value.trim().slice(0, 80);
    const file = $("fjisProfilePhoto").files?.[0];
    let avatarUrl = myDirectory.avatarUrl || "";
    if (file) {
      if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) throw new Error("Pilih foto maksimal 5 MB.");
      const form = new FormData(); form.append("file", file); form.append("upload_preset", IMAGE_PRESET);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: "POST", body: form });
      const data = await response.json(); if (!response.ok || !data.secure_url) throw new Error(data?.error?.message || "Upload foto gagal; cek preset Cloudinary.");
      avatarUrl = data.secure_url;
    }
    await setDoc(doc(db, "userDirectory", me.uid), { uid: me.uid, username: myDirectory.username, usernameLower: myDirectory.usernameLower, name: myDirectory.name, nameLower: myDirectory.nameLower, online: true, avatarUrl, status, city, updatedAt: serverTimestamp() }, { merge: true });
    myDirectory = { ...myDirectory, avatarUrl, status, city };
    const initials = String(myDirectory.name || "Student").split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("") || "S"; [$("sideAvatar"), $("dashboardAvatar")].forEach((node) => { if (!node) return; node.querySelector(".fjis-header-avatar-photo")?.remove(); if (avatarUrl) { node.textContent = ""; const image = document.createElement("img"); image.className = "fjis-header-avatar-photo"; image.src = avatarUrl; image.alt = ""; image.onerror = () => image.remove(); node.append(image); node.classList.add("has-photo"); } else { node.style.backgroundImage = ""; node.classList.remove("has-photo"); node.textContent = initials; } });
    close(profileModal);
  }
  function openProfileEditor() {
    if (!myDirectory) return;
    $("fjisProfileStatusSelect").value = myDirectory.status || "Belajar";
    $("fjisProfileCity").value = myDirectory.city || "";
    $("fjisProfileSaveStatus").textContent = "Foto profil, status, dan lokasi hanya ditampilkan sebagai informasi profil.";
    open(profileModal);
  }
  function setup() {
    $("openGroups")?.addEventListener("click", () => open(groupModal));
    $("openSharing")?.addEventListener("click", () => open(shareModal));
    $("openProfileSettings")?.addEventListener("click", openProfileEditor);
    $("fjisThemeToggle")?.addEventListener("click", () => { const dark = !document.body.classList.contains("fjis-dark"); document.body.classList.toggle("fjis-dark", dark); localStorage.setItem("fjis-theme", dark ? "dark" : "light"); $("fjisThemeToggle").textContent = dark ? "☀️ Mode terang" : "🌙 Mode gelap"; });
    if (localStorage.getItem("fjis-theme") === "dark") { document.body.classList.add("fjis-dark"); $("fjisThemeToggle").textContent = "☀️ Mode terang"; }
    $("closeGroups")?.addEventListener("click", () => close(groupModal));
    $("closeSharing")?.addEventListener("click", () => close(shareModal));
    $("closeProfileSettings")?.addEventListener("click", () => close(profileModal));
    $("fjisPublicProfile")?.querySelector("[data-close-public]")?.addEventListener("click", () => close($("fjisPublicProfile")));
    [groupModal, shareModal, profileModal, $("fjisPublicProfile")].forEach((m) => m?.addEventListener("click", (e) => { if (e.target === m) close(m); }));
    $("fjisShareSearch")?.addEventListener("input", () => searchPeople("fjisShareSearch", "fjisShareResults", "fjisShareSearchStatus", () => {}));
    $("fjisGroupUserSearch")?.addEventListener("input", () => searchPeople("fjisGroupUserSearch", "fjisGroupUserResults", "fjisGroupUserStatus", (u) => { if (u && !groupMembers.some((m) => m.uid === u.uid)) groupMembers.push(u); paintMembers(); $("fjisGroupUserSearch").value = ""; $("fjisGroupUserResults").innerHTML = ""; }));
    $("fjisCreateGroupForm")?.addEventListener("submit", async (e) => {
      e.preventDefault(); if (!me) return;
      const name = $("fjisGroupName").value.trim(); if (name.length < 3) return $("fjisGroupCreateStatus").textContent = "Nama grup minimal 3 karakter.";
      const members = [me.uid, ...groupMembers.map((m) => m.uid)]; if (members.length < 2) return $("fjisGroupCreateStatus").textContent = "Tambahkan minimal satu teman ke grup.";
      const memberNames = [myDirectory?.name || me.displayName || "Pemilik", ...groupMembers.map((m) => m.name || m.username)];
      try { const ref = await addDoc(collection(db, "studyGroups"), { name, ownerUid: me.uid, members, memberNames, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), lastMessage: "" }); $("fjisGroupName").value = ""; groupMembers = []; paintMembers(); $("fjisGroupCreateStatus").textContent = "Grup berhasil dibuat."; const snap = await getDoc(ref); openGroup({ id: ref.id, ...snap.data() }); }
      catch (error) { console.error("create group", error); $("fjisGroupCreateStatus").textContent = "Grup gagal dibuat. Pastikan Rules studyGroups sudah ditambahkan."; }
    });
    $("fjisGroupChatForm")?.addEventListener("submit", async (e) => { e.preventDefault(); if (!activeGroup || !me) return; const input = $("fjisGroupMessage"), text = input.value.trim(); if (!text) return; try { await addDoc(collection(db, "studyGroups", activeGroup.id, "messages"), { senderUid: me.uid, senderName: myDirectory?.name || me.displayName || "Teman", text, createdAt: serverTimestamp() }); await updateDoc(doc(db, "studyGroups", activeGroup.id), { lastMessage: text.slice(0, 160), updatedAt: serverTimestamp() }); input.value = ""; } catch (error) { console.error("send group message", error); $("fjisGroupChatStatus").textContent = "Pesan gagal dikirim. Periksa Rules grup."; } });
    $("fjisProfileSettingsForm")?.addEventListener("submit", async (e) => { e.preventDefault(); const button = $("fjisProfileSave"); button.disabled = true; $("fjisProfileSaveStatus").textContent = "Menyimpan profil…"; try { await saveProfile(); } catch (error) { console.error("save profile", error); $("fjisProfileSaveStatus").textContent = error.message || "Profil gagal disimpan."; } finally { button.disabled = false; } });
    onAuthStateChanged(auth, async (user) => {
      me = user; if (!user) return;
      try { const snap = await getDoc(doc(db, "userDirectory", user.uid)); myDirectory = snap.exists() ? { uid: user.uid, ...snap.data() } : { uid: user.uid, username: (user.email || "student").split("@")[0], usernameLower: (user.email || "student").split("@")[0].toLowerCase(), name: user.displayName || "Student", nameLower: (user.displayName || "Student").toLowerCase(), online: true, avatarUrl: "" }; listenGroups(); }
      catch (error) { console.warn("social profile", error); }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup, { once: true }); else setup();
})();

