import { getApps } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import {
  getFirestore, doc, collection, setDoc, deleteDoc, onSnapshot,
  serverTimestamp, writeBatch
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

(() => {
  const app = getApps()[0];
  if (!app) {
    console.error("Dashboard announcements: Firebase app belum siap.");
    return;
  }

  const db = getFirestore(app);
  const $ = (id) => document.getElementById(id);
  const CLOUD_NAME = "vt3fv11o";
  const VIDEO_PRESET = "fjis_snbt_media";
  const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
  // Reuse the already-secured homepage video schema and its public read rule.
  const announcementRef = doc(db, "homepageIntroVideos", "current");
  const viewer = $("fjisAnnouncementViewer");
  const empty = $("fjisAnnouncementEmpty");
  const manage = $("fjisAnnouncementManage");
  const accessForm = $("fjisAnnouncementAccessForm");
  const uploadForm = $("fjisAnnouncementUploadForm");
  const status = $("fjisAnnouncementStatus");
  const deleteButton = $("fjisAnnouncementDeleteButton");
  if (!viewer || !accessForm || !uploadForm || !status) return;

  let currentAnnouncement = null;
  let activeGrantId = "";
  let activeCode = "";

  function setStatus(message, type = "info") {
    status.textContent = message;
    status.dataset.state = type;
  }

  function renderAnnouncement(snapshot) {
    if (!snapshot.exists()) {
      currentAnnouncement = null;
      viewer.replaceChildren(empty);
      empty.hidden = false;
      empty.textContent = "Belum ada video pengumuman.";
      if (deleteButton) deleteButton.hidden = true;
      return;
    }

    currentAnnouncement = snapshot.data();
    const card = document.createElement("article");
    card.className = "fjis-announcement-video-card";
    const video = document.createElement("video");
    video.className = "fjis-announcement-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.src = currentAnnouncement.mediaUrl;
    video.setAttribute("aria-label", currentAnnouncement.title || "Video pengumuman Connected");
    const copy = document.createElement("div");
    copy.className = "fjis-announcement-copy";
    const title = document.createElement("h3");
    title.textContent = currentAnnouncement.title || "Pengumuman Connected";
    const description = document.createElement("p");
    description.textContent = currentAnnouncement.description || "";
    const date = document.createElement("small");
    const timestamp = currentAnnouncement.updatedAt || currentAnnouncement.createdAt;
    date.textContent = timestamp?.toDate
      ? "Diperbarui " + timestamp.toDate().toLocaleDateString("id-ID", { dateStyle: "long" })
      : "Connected · Student Learner";
    copy.append(title, description, date);
    card.append(video, copy);
    viewer.replaceChildren(card);
    if (deleteButton) deleteButton.hidden = !activeGrantId;
  }

  accessForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = accessForm.querySelector('button[type="submit"]');
    const code = $("fjisAnnouncementCode").value.trim();
    if (button) button.disabled = true;
    setStatus("Memeriksa kode akses…");
    try {
      if (code.length < 20) throw new Error("Masukkan kode akses yang valid.");
      const grantRef = doc(collection(db, "homepageIntroUploadGrants"));
      await setDoc(grantRef, { code, createdAt: serverTimestamp(), used: false });
      activeGrantId = grantRef.id;
      activeCode = code;
      uploadForm.hidden = false;
      if (manage) manage.open = true;
      if (deleteButton) deleteButton.hidden = !currentAnnouncement;
      $("fjisAnnouncementCode").value = "";
      setStatus("Kode benar. Kontrol video terbuka di perangkat ini.", "success");
    } catch (error) {
      console.error("dashboard announcement access", error);
      setStatus(error.code === "permission-denied"
        ? "Kode ditolak. Pastikan homepageIntroUploadCodes/current sudah berisi kode yang sama dan Rules terbaru sudah dipublish."
        : (error.message || "Verifikasi belum berhasil. Coba lagi."), "error");
    } finally {
      if (button) button.disabled = false;
    }
  });

  uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!activeGrantId || !activeCode) {
      setStatus("Verifikasi kode akses dulu untuk mengunggah.", "error");
      return;
    }
    const file = $("fjisAnnouncementFile").files?.[0];
    const title = $("fjisAnnouncementTitle").value.trim();
    const description = $("fjisAnnouncementDescription").value.trim() || title;
    if (!title) { setStatus("Isi judul video terlebih dahulu.", "error"); return; }
    if (!file || !file.type.startsWith("video/")) { setStatus("Pilih file video untuk diunggah.", "error"); return; }
    if (file.size > MAX_VIDEO_BYTES) { setStatus("Ukuran video maksimal 100 MB.", "error"); return; }

    const button = $("fjisAnnouncementUploadButton");
    if (button) { button.disabled = true; button.textContent = "Mengunggah…"; }
    setStatus("Mengunggah video… jangan tutup halaman dulu.");
    let cloudinaryAsset = null;
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("upload_preset", VIDEO_PRESET);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`, { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok || !result.secure_url) throw new Error(result?.error?.message || "Upload video ke Cloudinary gagal.");
      cloudinaryAsset = result;

      const batch = writeBatch(db);
      const grantRef = doc(db, "homepageIntroUploadGrants", activeGrantId);
      batch.set(announcementRef, {
        title,
        description,
        mediaUrl: result.secure_url,
        uploadGrantId: activeGrantId,
        createdAt: serverTimestamp()
      });
      batch.update(grantRef, { used: true });
      await batch.commit();
      activeGrantId = "";
      activeCode = "";
      uploadForm.reset();
      uploadForm.hidden = true;
      if (deleteButton) deleteButton.hidden = true;
      setStatus("Video berhasil ditampilkan untuk semua pengguna.", "success");
    } catch (error) {
      console.error("dashboard announcement upload", error);
      setStatus(cloudinaryAsset
        ? "Video sudah terunggah ke Cloudinary, tetapi Firestore menolak publikasi. Publish Rules homepageIntroVideos dan homepageIntroUploadGrants yang cocok."
        : (error.message || "Video belum berhasil diunggah. Coba lagi."), "error");
    } finally {
      if (button) { button.disabled = false; button.textContent = "Unggah / ganti video"; }
    }
  });

  deleteButton?.addEventListener("click", async () => {
    if (!activeGrantId || !activeCode || !currentAnnouncement) {
      setStatus("Verifikasi kode akses dulu untuk menghapus video.", "error");
      return;
    }
    if (!window.confirm("Hapus video pengumuman dari dashboard?")) return;
    deleteButton.disabled = true;
    try {
      const batch = writeBatch(db);
      batch.update(doc(db, "homepageIntroUploadGrants", activeGrantId), { used: true });
      batch.set(doc(db, "homepageIntroUploadCommands", "deleteCurrent"), {
        code: activeCode,
        action: "delete",
        createdAt: serverTimestamp()
      });
      batch.delete(announcementRef);
      await batch.commit();
      activeGrantId = "";
      activeCode = "";
      uploadForm.hidden = true;
      if (manage) manage.open = false;
      setStatus("Video dihapus. Masukkan kode lagi untuk mengunggah pengganti.", "success");
    } catch (error) {
      console.error("dashboard announcement delete", error);
      setStatus("Video belum berhasil dihapus. Pastikan Rules homepageIntroUploadCommands sudah dipublish.", "error");
    } finally {
      deleteButton.disabled = false;
    }
  });

  // Public listener: video remains visible to every visitor, even when logged out.
  onSnapshot(announcementRef, renderAnnouncement, (error) => {
    console.error("dashboard announcement listener", error);
    empty.hidden = false;
    empty.textContent = "Video belum bisa dimuat. Pastikan Rules homepageIntroVideos mengizinkan read publik.";
    viewer.replaceChildren(empty);
    setStatus("Firestore menolak pembacaan video pengumuman. Periksa Rules homepageIntroVideos.", "error");
  });
})();
