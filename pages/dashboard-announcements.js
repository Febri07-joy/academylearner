import { getApps } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, deleteDoc, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

(() => {
  const app = getApps()[0];
  if (!app) {
    console.error("Dashboard announcements: Firebase app belum siap.");
    return;
  }

  const auth = getAuth(app);
  const db = getFirestore(app);
  const $ = (id) => document.getElementById(id);
  const CLOUD_NAME = "vt3fv11o";
  const VIDEO_PRESET = "fjis_snbt_media";
  const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
  const announcementRef = doc(db, "dashboardAnnouncements", "current");
  const viewer = $("fjisAnnouncementViewer");
  const empty = $("fjisAnnouncementEmpty");
  const manage = $("fjisAnnouncementManage");
  const accessForm = $("fjisAnnouncementAccessForm");
  const uploadForm = $("fjisAnnouncementUploadForm");
  const status = $("fjisAnnouncementStatus");
  const deleteButton = $("fjisAnnouncementDeleteButton");
  if (!viewer || !accessForm || !uploadForm || !status) return;

  let user = null;
  let hasUploadGrant = false;
  let currentAnnouncement = null;
  let stopAnnouncement = null;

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
    video.setAttribute("aria-label", currentAnnouncement.title || "Video pengumuman FJIS Academy");
    const copy = document.createElement("div");
    copy.className = "fjis-announcement-copy";
    const title = document.createElement("h3");
    title.textContent = currentAnnouncement.title || "Pengumuman FJIS Academy";
    const description = document.createElement("p");
    description.textContent = currentAnnouncement.description || "";
    const date = document.createElement("small");
    const timestamp = currentAnnouncement.updatedAt || currentAnnouncement.createdAt;
    date.textContent = timestamp?.toDate
      ? "Diperbarui " + timestamp.toDate().toLocaleDateString("id-ID", { dateStyle: "long" })
      : "FJIS Academy";
    copy.append(title, description, date);
    card.append(video, copy);
    viewer.replaceChildren(card);
    if (deleteButton) {
      deleteButton.hidden = !user || !hasUploadGrant || currentAnnouncement.uploaderUid !== user.uid;
    }
  }

  async function unlockUploader(code) {
    if (!user) throw new Error("Masuk ke akun FJIS dulu untuk mengelola pengumuman.");
    if (!code) throw new Error("Masukkan kode akses uploader.");
    const grantRef = doc(db, "dashboardAnnouncementGrants", user.uid);
    await setDoc(grantRef, {
      uid: user.uid,
      code,
      createdAt: serverTimestamp()
    }, { merge: false });
    hasUploadGrant = true;
    uploadForm.hidden = false;
    if (manage) manage.open = true;
    if (currentAnnouncement?.uploaderUid === user.uid && deleteButton) deleteButton.hidden = false;
    $("fjisAnnouncementCode").value = "";
    setStatus("Akses uploader aktif di akun ini.", "success");
  }

  accessForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = accessForm.querySelector('button[type="submit"]');
    const code = $("fjisAnnouncementCode").value.trim();
    if (button) button.disabled = true;
    setStatus("Memeriksa kode akses…");
    try {
      await unlockUploader(code);
    } catch (error) {
      console.error("dashboard announcement access", error);
      setStatus(error.code === "permission-denied"
        ? "Kode tidak cocok atau akses belum tersedia."
        : (error.message || "Verifikasi belum berhasil. Coba lagi."), "error");
    } finally {
      if (button) button.disabled = false;
    }
  });

  uploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!user || !hasUploadGrant) {
      setStatus("Verifikasi kode akses dulu untuk mengunggah.", "error");
      return;
    }
    const file = $("fjisAnnouncementFile").files?.[0];
    const title = $("fjisAnnouncementTitle").value.trim();
    const description = $("fjisAnnouncementDescription").value.trim();
    if (!file || !file.type.startsWith("video/")) {
      setStatus("Pilih file video untuk diunggah.", "error");
      return;
    }
    if (file.size > MAX_VIDEO_BYTES) {
      setStatus("Ukuran video maksimal 100 MB.", "error");
      return;
    }

    const button = $("fjisAnnouncementUploadButton");
    if (button) { button.disabled = true; button.textContent = "Mengunggah…"; }
    setStatus("Mengunggah video… jangan tutup halaman dulu.");
    let cloudinaryAsset = null;
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("upload_preset", VIDEO_PRESET);
      const response = await fetch("https://api.cloudinary.com/v1_1/" + CLOUD_NAME + "/video/upload", {
        method: "POST",
        body: form
      });
      const result = await response.json();
      if (!response.ok || !result.secure_url) {
        throw new Error(result?.error?.message || "Upload video ke Cloudinary gagal.");
      }
      cloudinaryAsset = result;
      const uploaderName = user.displayName || (user.email || "FJIS uploader").split("@")[0];
      await setDoc(announcementRef, {
        title,
        description,
        mediaUrl: result.secure_url,
        uploaderUid: user.uid,
        uploaderName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }, { merge: false });
      $("fjisAnnouncementFile").value = "";
      setStatus("Video berhasil ditampilkan untuk semua pengguna.", "success");
    } catch (error) {
      console.error("dashboard announcement upload", error);
      setStatus(cloudinaryAsset
        ? "File sudah terunggah, tetapi belum bisa dipublikasikan. Periksa izin Firestore." 
        : (error.message || "Video belum berhasil diunggah. Coba lagi."), "error");
    } finally {
      if (button) { button.disabled = false; button.textContent = "Unggah / ganti video"; }
    }
  });

  deleteButton?.addEventListener("click", async () => {
    if (!user || !hasUploadGrant || currentAnnouncement?.uploaderUid !== user.uid) return;
    if (!window.confirm("Hapus video pengumuman dari dashboard?")) return;
    deleteButton.disabled = true;
    try {
      await deleteDoc(announcementRef);
      setStatus("Video dihapus dari dashboard. Kamu bisa mengunggah video pengganti.", "success");
    } catch (error) {
      console.error("dashboard announcement delete", error);
      setStatus("Video belum berhasil dihapus. Coba lagi.", "error");
    } finally {
      deleteButton.disabled = false;
    }
  });

  onAuthStateChanged(auth, async (currentUser) => {
    user = currentUser;
    stopAnnouncement?.();
    stopAnnouncement = null;
    hasUploadGrant = false;
    uploadForm.hidden = true;
    if (!user) {
      setStatus("Masuk ke akun FJIS untuk melihat dan mengelola pengumuman.");
      return;
    }
    stopAnnouncement = onSnapshot(announcementRef, renderAnnouncement, (error) => {
      console.error("dashboard announcement listener", error);
      setStatus("Video pengumuman belum bisa dimuat. Coba muat ulang halaman.", "error");
    });
    try {
      const grantSnap = await getDoc(doc(db, "dashboardAnnouncementGrants", user.uid));
      if (grantSnap.exists()) {
        hasUploadGrant = true;
        uploadForm.hidden = false;
        if (currentAnnouncement?.uploaderUid === user.uid && deleteButton) deleteButton.hidden = false;
      }
    } catch (error) {
      console.warn("dashboard announcement grant", error);
    }
  });
})();
