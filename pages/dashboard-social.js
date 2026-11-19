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
  const workspace = $("fjisSocialWorkspace");
  const groupModal = $("fjisGroupsModal"), shareModal = $("fjisSharingModal"), profileModal = $("fjisProfileSettings"), publicProfile = $("fjisPublicProfile");
  const messageOverlay = $("messageOverlay"), messageBox = $("messageBox");
  const socialPanels = [...document.querySelectorAll("[data-social-panel]")];
  let me = null, myDirectory = null, activeGroup = null, stopGroups = null, stopGroupMessages = null, groupMembers = [], shareTimer = null;
  const directoryCache = new Map();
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
    $("fjisPublicProfileBody").innerHTML = `<div class="fjis-public-profile">${avatarMarkup(user, "fjis-social-avatar fjis-social-avatar-large")}<h3>${esc(user.name || user.username)}</h3><p>@${esc(user.username || "")}</p><p>${esc(user.status || "Belum mengatur status")}</p>${user.grade ? `<p>${esc(user.grade)}</p>` : ""}${user.school ? `<p>${esc(user.school)}</p>` : ""}${user.city ? `<p>📍 ${esc(user.city)}</p>` : ""}${user.bio ? `<p class="fjis-public-bio">${esc(user.bio)}</p>` : ""}${user.interests ? `<p><strong>Minat:</strong> ${esc(user.interests)}</p>` : ""}<button type="button" data-public-chat="${esc(user.uid)}">Kirim pesan</button></div>`;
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
      } catch (error) { console.error("directory search", error); status.textContent = "Pencarian belum berhasil. Coba lagi sebentar lagi."; }
    }, 250);
  }
  function renderGroupList(snapshot) {
    const host = $("fjisGroupList");
    const rows = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.updatedAt?.toMillis?.() || b.createdAt?.toMillis?.() || 0) - (a.updatedAt?.toMillis?.() || a.createdAt?.toMillis?.() || 0));
    host.innerHTML = rows.length ? rows.map((g) => {
      const ownerIndex = (g.members || []).indexOf(g.ownerUid);
      const ownerName = g.ownerUid === me.uid ? "Anda" : (g.ownerName || (g.memberNames || [])[ownerIndex] || "Teman");
      const creatorLine = g.ownerUid === me.uid ? "Anda membuat grup" : `${esc(ownerName)} membuat grup bersama Anda`;
      const preview = g.lastMessage ? `Pesan terbaru: ${esc(g.lastMessage)}` : "Belum ada pesan · mulai obrolan";
      return `<button type="button" class="fjis-group-row ${activeGroup?.id === g.id ? "active" : ""}" data-group="${esc(g.id)}"><strong>${esc(g.name)}</strong><small class="fjis-group-created-by">${creatorLine} · ${(g.members || []).length} anggota</small><span class="fjis-group-last-message">${preview}</span></button>`;
    }).join("") : `<p class="fjis-social-muted">Belum ada grup. Buat grup belajar pertama kamu.</p>`;    host.querySelectorAll("[data-group]").forEach((b) => b.onclick = () => openGroup(rows.find((g) => g.id === b.dataset.group)));
    renderGroupShortcuts(rows);
  }
  function renderGroupShortcuts(groups) {
    const host = $("fjisSocialGroupShortcuts");
    if (!host) return;
    host.innerHTML = groups.length ? groups.map((g) => `<button type="button" class="fjis-social-group-shortcut ${activeGroup?.id === g.id ? "active" : ""}" data-social-group="${esc(g.id)}"><span class="fjis-social-group-icon">▦</span><strong>${esc(g.name)}</strong></button>`).join("") : `<p>Grup yang kamu ikuti akan tampil di sini.</p>`;
    host.querySelectorAll("[data-social-group]").forEach((button) => button.onclick = () => {
      const group = groups.find((item) => item.id === button.dataset.socialGroup);
      showSocialPage("groups");
      if (group) openGroup(group);
    });
  }
  function listenGroups() {
    stopGroups?.();
    stopGroups = onSnapshot(query(collection(db, "studyGroups"), where("members", "array-contains", me.uid), limit(50)), renderGroupList, (e) => { console.error("study groups listener", { code: e.code, uid: me?.uid, projectId: app.options.projectId }, e); const detail = e.code === "permission-denied" ? `Rules menolak daftar grup untuk UID ${esc(me?.uid || "tidak diketahui")}. Pastikan Rules grup sudah dipublish pada project ${esc(app.options.projectId || "Firebase aktif")} dan UID ini ada persis di field members.` : `Grup gagal dimuat (${esc(e.code || "error")}). Periksa koneksi Firebase.`; $("fjisGroupList").innerHTML = `<p class="fjis-social-muted">${detail}</p>`; });
  }
  function openGroup(group) {
    activeGroup = group;
    $("fjisGroupTitle").textContent = group.name;
    $("fjisGroupMembersLabel").textContent = `${(group.members || []).length} anggota`;
    $("fjisGroupChatForm").hidden = false;
    stopGroupMessages?.();
    const log = $("fjisGroupLog"); log.innerHTML = `<p class="fjis-social-muted">Memuat pesan grup…</p>`;
    stopGroupMessages = onSnapshot(query(collection(db, "studyGroups", group.id, "messages"), orderBy("createdAt", "asc"), limit(150)), async (snap) => {
      if (snap.empty) { log.innerHTML = `<p class="fjis-social-muted">Mulai obrolan belajar di grup ini.</p>`; return; }
      const messages = await Promise.all(snap.docs.map(async (d) => {
        const message = d.data();
        let person = message.senderUid === me.uid ? myDirectory : directoryCache.get(message.senderUid);
        if (!person && message.senderUid) {
          try { const profileSnap = await getDoc(doc(db, "userDirectory", message.senderUid)); person = profileSnap.exists() ? { uid: message.senderUid, ...profileSnap.data() } : {}; directoryCache.set(message.senderUid, person); }
          catch { person = {}; }
        }
        return { message, person: { ...person, name: message.senderName || person?.name || "Teman" } };
      }));
      log.innerHTML = messages.map(({ message: m, person }) => `<article class="fjis-group-message ${m.senderUid === me.uid ? "mine" : ""}">${avatarMarkup(person, "fjis-group-avatar")}<strong>${esc(m.senderName || "Teman")}</strong><p>${esc(m.text || "")}</p><time>${m.createdAt?.toDate?.().toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" }) || ""}</time></article>`).join("");
      log.scrollTop = log.scrollHeight;
    }, (e) => { console.error("group messages", e); log.innerHTML = `<p class="fjis-social-muted">Pesan belum bisa dimuat. Coba lagi sebentar lagi.</p>`; });    document.querySelectorAll("#fjisGroupList [data-group]").forEach((button) => button.classList.toggle("active", button.dataset.group === group.id));
  }
  function paintMembers() {
    $("fjisGroupInviteList").innerHTML = groupMembers.map((m, i) => `<span>${esc(m.name || m.username)} <button type="button" data-remove-member="${i}" aria-label="Hapus anggota">×</button></span>`).join("");
    $("fjisGroupInviteList").querySelectorAll("[data-remove-member]").forEach((b) => b.onclick = () => { groupMembers.splice(Number(b.dataset.removeMember), 1); paintMembers(); });
  }
  async function saveProfile() {
    if (!me || !myDirectory) return;
    const status = $("fjisProfileStatusSelect").value;
    const city = $("fjisProfileCity").value.trim().slice(0, 80);
    const grade = $("fjisProfileGrade").value.trim().slice(0, 40);
    const school = $("fjisProfileSchool").value.trim().slice(0, 120);
    const bio = $("fjisProfileBio").value.trim().slice(0, 500);
    const interests = $("fjisProfileInterests").value.trim().slice(0, 200);
    const file = $("fjisProfilePhoto").files?.[0];
    let avatarUrl = myDirectory.avatarUrl || "";
    if (file) {
      if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) throw new Error("Pilih foto maksimal 5 MB.");
      const form = new FormData(); form.append("file", file); form.append("upload_preset", IMAGE_PRESET);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: "POST", body: form });
      const data = await response.json(); if (!response.ok || !data.secure_url) throw new Error(data?.error?.message || "Upload foto gagal; cek preset Cloudinary.");
      avatarUrl = data.secure_url;
    }
    await setDoc(doc(db, "userDirectory", me.uid), { uid: me.uid, username: myDirectory.username, usernameLower: myDirectory.usernameLower, name: myDirectory.name, nameLower: myDirectory.nameLower, online: true, avatarUrl, status, city, grade, school, bio, interests, updatedAt: serverTimestamp() }, { merge: true });
    myDirectory = { ...myDirectory, avatarUrl, status, city, grade, school, bio, interests };
    directoryCache.set(me.uid, myDirectory);
    window.dispatchEvent(new CustomEvent("fjis:profile-updated", { detail: myDirectory }));
    const side = $("sideAvatar"); if (side && avatarUrl) { side.textContent = ""; side.style.backgroundImage = `url("${avatarUrl}")`; side.classList.add("has-photo"); }
    renderProfilePreview();
    $("fjisProfileSaveStatus").textContent = "Profil tersimpan. Foto dan biodata akan terlihat di Friends dan grup.";
    $("fjisProfilePhoto").value = "";
  }
  function openProfileEditor() {
    if (!myDirectory) return;
    $("fjisProfileStatusSelect").value = myDirectory.status || "Belajar";
    $("fjisProfileCity").value = myDirectory.city || "";
    $("fjisProfileGrade").value = myDirectory.grade || "";
    $("fjisProfileSchool").value = myDirectory.school || "";
    $("fjisProfileBio").value = myDirectory.bio || "";
    $("fjisProfileInterests").value = myDirectory.interests || "";
    $("fjisProfileSaveStatus").textContent = "Gunakan kota saja; jangan masukkan alamat rumah.";
    renderProfilePreview();
  }
  function renderProfilePreview() {
    if (!myDirectory) return;
    const avatar = $("fjisProfileAvatarPreview");
    avatar.textContent = myDirectory.avatarUrl ? "" : (myDirectory.name || myDirectory.username || "S").slice(0, 1).toUpperCase();
    avatar.style.backgroundImage = myDirectory.avatarUrl ? `url("${myDirectory.avatarUrl}")` : "none";
    $("fjisProfileDisplayName").textContent = myDirectory.name || myDirectory.username || "Student";
    $("fjisProfileUsername").textContent = "@" + (myDirectory.username || "student");
    if (myDirectory.avatarUrl) {
      const side = $("sideAvatar");
      if (side) { side.textContent = ""; side.style.backgroundImage = `url("${myDirectory.avatarUrl}")`; side.classList.add("has-photo"); }
    }
  }
  function showSocialPage(page) {
    if (page === "dashboard") {
      workspace.classList.remove("open");
      workspace.setAttribute("aria-hidden", "true");
      document.body.classList.remove("fjis-social-open");
      [messageOverlay, groupModal, shareModal, profileModal, publicProfile].forEach(close);
      return;
    }
    workspace.classList.add("open");
    workspace.setAttribute("aria-hidden", "false");
    document.body.classList.add("fjis-social-open");
    socialPanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.socialPanel === page));
    document.querySelectorAll("[data-social-view]").forEach((button) => button.classList.toggle("active", button.dataset.socialView === page));
    $("fjisSocialPageTitle").textContent = ({ friends: "Friends", groups: "Grup belajar", sharing: "Berbagi", profile: "Profil saya" })[page] || "Friends";
    [messageOverlay, groupModal, shareModal, profileModal, publicProfile].forEach(close);
    if (page === "friends") {
      open(messageOverlay);
      messageBox.classList.add("show-list");
    }
    if (page === "groups") open(groupModal);
    if (page === "sharing") open(shareModal);
    if (page === "profile") { open(profileModal); openProfileEditor(); }
  }
  function setup() {
    $("fjisFriendsMount").append(messageOverlay);
    $("fjisGroupsMount").append(groupModal);
    $("fjisSharingMount").append(shareModal, publicProfile);
    $("fjisProfileMount").append(profileModal);
    $("openMessages").onclick = () => showSocialPage("friends");
    $("openGroups").onclick = () => showSocialPage("groups");
    $("openSharing").onclick = () => showSocialPage("sharing");
    $("openProfileSettings").onclick = () => showSocialPage("profile");
    $("fjisSocialBack").onclick = () => showSocialPage("dashboard");
    document.querySelectorAll("[data-social-view]").forEach((button) => button.addEventListener("click", () => showSocialPage(button.dataset.socialView)));
    window.fjisOpenSocialPage = showSocialPage;
    $("fjisMobileChatBack")?.addEventListener("click", () => messageBox.classList.add("show-list"));
    $("closeMessages")?.addEventListener("click", () => showSocialPage("dashboard"));
    $("fjisThemeToggle")?.addEventListener("click", () => { const dark = !document.body.classList.contains("fjis-dark"); document.body.classList.toggle("fjis-dark", dark); localStorage.setItem("fjis-theme", dark ? "dark" : "light"); $("fjisThemeToggle").textContent = dark ? "☀️ Mode terang" : "🌙 Mode gelap"; });
    if (localStorage.getItem("fjis-theme") === "dark") { document.body.classList.add("fjis-dark"); $("fjisThemeToggle").textContent = "☀️ Mode terang"; }
    $("closeGroups")?.addEventListener("click", () => showSocialPage("dashboard"));
    $("closeSharing")?.addEventListener("click", () => showSocialPage("dashboard"));
    $("closeProfileSettings")?.addEventListener("click", () => showSocialPage("dashboard"));
    $("fjisPublicProfile")?.querySelector("[data-close-public]")?.addEventListener("click", () => close($("fjisPublicProfile")));
    [groupModal, shareModal, profileModal].forEach((m) => m?.addEventListener("click", (e) => { if (e.target === m) showSocialPage("dashboard"); }));
    $("fjisPublicProfile")?.addEventListener("click", (e) => { if (e.target === $("fjisPublicProfile")) close($("fjisPublicProfile")); });
    $("fjisProfilePhoto")?.addEventListener("change", (event) => {
      const file = event.target.files?.[0]; if (!file || !file.type.startsWith("image/")) return;
      const preview = $("fjisProfileAvatarPreview"); preview.textContent = ""; preview.style.backgroundImage = `url("${URL.createObjectURL(file)}")`;
    });
    $("fjisShareSearch")?.addEventListener("input", () => searchPeople("fjisShareSearch", "fjisShareResults", "fjisShareSearchStatus", () => {}));
    $("fjisGroupUserSearch")?.addEventListener("input", () => searchPeople("fjisGroupUserSearch", "fjisGroupUserResults", "fjisGroupUserStatus", (u) => { if (u && !groupMembers.some((m) => m.uid === u.uid)) groupMembers.push(u); paintMembers(); $("fjisGroupUserSearch").value = ""; $("fjisGroupUserResults").innerHTML = ""; }));
    $("fjisCreateGroupForm")?.addEventListener("submit", async (e) => {
      e.preventDefault(); if (!me) return;
      const name = $("fjisGroupName").value.trim(); if (name.length < 3) return $("fjisGroupCreateStatus").textContent = "Nama grup minimal 3 karakter.";
      const ownerName = myDirectory?.name || me.displayName || "Pemilik";
      const invitees = [...new Map(groupMembers.filter((m) => m.uid && m.uid !== me.uid).map((m) => [m.uid, m])).values()];
      const members = [me.uid, ...invitees.map((m) => m.uid)]; if (members.length < 2) return $("fjisGroupCreateStatus").textContent = "Tambahkan minimal satu teman ke grup.";
      const memberNames = [ownerName, ...invitees.map((m) => m.name || m.username || "Teman")];
      try { const ref = await addDoc(collection(db, "studyGroups"), { name, ownerUid: me.uid, ownerName, members, memberNames, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), lastMessage: "" }); $("fjisGroupName").value = ""; groupMembers = []; paintMembers(); $("fjisGroupCreateStatus").textContent = "Grup berhasil dibuat."; $("fjisCreateGroupForm")?.closest("details")?.removeAttribute("open"); openGroup({ id: ref.id, name, ownerUid: me.uid, ownerName, members, memberNames, lastMessage: "" }); }
      catch (error) { console.error("create group", { code: error.code, uid: me?.uid, projectId: app.options.projectId }, error); $("fjisGroupCreateStatus").textContent = error.code === "permission-denied" ? "Firestore menolak pembuatan grup. Publish Rules studyGroups yang mengizinkan ownerName, lalu coba lagi." : "Grup belum berhasil dibuat. Periksa koneksi lalu coba lagi."; }
    });
    $("fjisGroupChatForm")?.addEventListener("submit", async (e) => {       e.preventDefault();       if (!activeGroup || !me) return;       const input = $("fjisGroupMessage"), text = input.value.trim();       if (!text) return;       const sendButton = e.submitter || $("fjisGroupChatForm").querySelector('button[type="submit"]');       if (sendButton) sendButton.disabled = true;       try {         await addDoc(collection(db, "studyGroups", activeGroup.id, "messages"), {           senderUid: me.uid, senderName: myDirectory?.name || me.displayName || "Teman",           text, createdAt: serverTimestamp()         });         input.value = "";         $("fjisGroupChatStatus").textContent = "Terkirim.";         try {           await updateDoc(doc(db, "studyGroups", activeGroup.id), {             lastMessage: text.slice(0, 160), updatedAt: serverTimestamp()           });         } catch (metadataError) {           console.warn("Pesan terkirim; ringkasan grup belum diperbarui.", metadataError);         }       } catch (error) {         console.error("send group message", error);         $("fjisGroupChatStatus").textContent = "Pesan belum terkirim. Coba lagi sebentar lagi.";       } finally {         if (sendButton) sendButton.disabled = false;       }     });
    $("fjisProfileSettingsForm")?.addEventListener("submit", async (e) => { e.preventDefault(); const button = $("fjisProfileSave"); button.disabled = true; $("fjisProfileSaveStatus").textContent = "Menyimpan profil…"; try { await saveProfile(); } catch (error) { console.error("save profile", error); $("fjisProfileSaveStatus").textContent = error.message || "Profil gagal disimpan."; } finally { button.disabled = false; } });
    onAuthStateChanged(auth, async (user) => {
      me = user;
      if (!user) return;
      const fallbackName = user.displayName || (user.email || "student").split("@")[0] || "Student";
      myDirectory = {
        uid: user.uid,
        username: (user.email || "student").split("@")[0],
        usernameLower: (user.email || "student").split("@")[0].toLowerCase(),
        name: fallbackName,
        nameLower: fallbackName.toLowerCase(),
        online: true,
        avatarUrl: ""
      };
      directoryCache.set(user.uid, myDirectory);
      // Start group loading independently from optional directory/profile loading.
      listenGroups();
      try {
        const snap = await getDoc(doc(db, "userDirectory", user.uid));
        if (snap.exists()) {
          myDirectory = { uid: user.uid, ...snap.data() };
          directoryCache.set(user.uid, myDirectory);
        }
      } catch (error) {
        console.warn("social profile", error);
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup, { once: true }); else setup();
})();
