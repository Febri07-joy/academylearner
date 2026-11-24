const { onDocumentCreated, onDocumentUpdated } = require("firebase-functions/v2/firestore");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();

const db = getFirestore();
const messaging = getMessaging();
const MAX_TOKENS = 500;

function normalizeDeviceRows(rows) {
  const byToken = new Map();
  for (const row of rows) {
    const token = row?.data?.token;
    if (typeof token !== "string" || !token.length) continue;
    if (!byToken.has(token)) byToken.set(token, []);
    if (row.ref) byToken.get(token).push(row.ref);
  }
  return [...byToken.entries()].map(([token, refs]) => ({ token, refs }));
}

async function sendToDeviceRows(rows, title, body, url) {
  const devices = normalizeDeviceRows(rows);
  for (let start = 0; start < devices.length; start += MAX_TOKENS) {
    const batch = devices.slice(start, start + MAX_TOKENS);
    const result = await messaging.sendEachForMulticast({
      tokens: batch.map((device) => device.token),
      data: {
        title: String(title || "FJIS Academy punya update").slice(0, 100),
        body: String(body || "Ada pembaruan baru.").slice(0, 300),
        url: String(url || "/").slice(0, 500),
      },
      webpush: { headers: { Urgency: "high" } },
    });

    const staleRefs = [];
    result.responses.forEach((response, index) => {
      const code = response.error?.code;
      if (
        !response.success &&
        [
          "messaging/registration-token-not-registered",
          "messaging/invalid-registration-token",
        ].includes(code)
      ) {
        staleRefs.push(...batch[index].refs);
      }
    });
    if (staleRefs.length) {
      await Promise.all(staleRefs.map((ref) => ref.delete()));
    }
  }
}

async function sendToUsers(userIds, title, body, url) {
  const uniqueIds = [...new Set(
    (Array.isArray(userIds) ? userIds : []).filter(
      (uid) => typeof uid === "string" && uid.length
    )
  )];
  const snapshots = await Promise.all(
    uniqueIds.map((uid) =>
      db.collection("pushSubscriptions").doc(uid).collection("devices").get()
    )
  );
  const rows = snapshots.flatMap((snapshot) =>
    snapshot.docs.map((deviceDoc) => ({
      data: deviceDoc.data(),
      ref: deviceDoc.ref,
    }))
  );
  await sendToDeviceRows(rows, title, body, url);
}

async function broadcast(title, body, url) {
  const snapshot = await db.collectionGroup("devices").get();
  const rows = snapshot.docs.map((deviceDoc) => ({
    data: deviceDoc.data(),
    ref: deviceDoc.ref,
  }));
  await sendToDeviceRows(rows, title, body, url);
}

async function recordNotificationEvent(title, body, url, ownerUid = "system") {
  await db.collection("notificationEvents").add({
    kind: "update", ownerUid, title: String(title || "Update Connected").slice(0, 100),
    body: String(body || "Ada pembaruan baru.").slice(0, 300),
    url: String(url || "/").slice(0, 500), createdAt: FieldValue.serverTimestamp(),
  });
}

// Pengumuman video homepage.
exports.notifyNewIntroVideo = onDocumentCreated(
  "homepageIntroVideos/{videoId}",
  async (event) => {
    if (event.params.videoId !== "current" || !event.data) return;
    const data = event.data.data();
    const title = "Video pengenalan baru";
    const body = data.title || "Video FJIS Academy sudah tersedia.";
    const url = "/index.html#website-intro-video";
    await Promise.all([broadcast(title, body, url), recordNotificationEvent(title, body, url)]);
  }
);

exports.notifyChangedIntroVideo = onDocumentUpdated(
  "homepageIntroVideos/{videoId}",
  async (event) => {
    if (event.params.videoId !== "current") return;
    const before = event.data.before.data();
    const after = event.data.after.data();
    if (before.mediaUrl === after.mediaUrl) return;
    const title = "Video FJIS Academy diperbarui";
    const body = after.title || "Video pengenalan sudah diperbarui.";
    const url = "/index.html#website-intro-video";
    await Promise.all([broadcast(title, body, url), recordNotificationEvent(title, body, url)]);
  }
);

// Pengumuman yang ditulis oleh admin ke siteUpdates/{updateId}.
exports.notifySiteUpdate = onDocumentCreated(
  "siteUpdates/{updateId}",
  async (event) => {
    if (!event.data) return;
    const data = event.data.data();
    const title = data.title || "Update FJIS Academy";
    const body = data.body || "Ada pembaruan baru.";
    const url = data.url || "/";
    await Promise.all([broadcast(title, body, url), recordNotificationEvent(title, body, url)]);
  }
);

// Pesan langsung dikirim ke semua perangkat user penerima chat.
exports.notifyDirectMessage = onDocumentCreated(
  "directChats/{chatId}/messages/{messageId}",
  async (event) => {
    if (!event.data) return;
    const message = event.data.data();
    if (!message?.senderUid || !message?.text) return;
    const chat = await db.doc(`directChats/${event.params.chatId}`).get();
    if (!chat.exists || !Array.isArray(chat.data().members)) return;
    const recipients = chat.data().members.filter(
      (uid) => uid !== message.senderUid
    );
    let senderName = message.senderName;
    if (!senderName) {
      const senderProfile = await db.doc(`userDirectory/${message.senderUid}`).get();
      senderName = senderProfile.exists
        ? senderProfile.data().name || senderProfile.data().username
        : "Teman";
    }
    const sender = String(senderName || "Teman").slice(0, 70);
    await sendToUsers(
      recipients,
      `Pesan dari ${sender}`,
      message.text,
      "/dashboard.html?reachNav=friends"
    );
  }
);

// Undangan grup dikirim ke semua anggota selain pembuat grup.
exports.notifyStudyGroupInvite = onDocumentCreated(
  "studyGroups/{groupId}",
  async (event) => {
    if (!event.data) return;
    const group = event.data.data();
    if (!Array.isArray(group.members) || !group.ownerUid) return;
    const recipients = group.members.filter(
      (uid) => uid !== group.ownerUid
    );
    const owner = String(group.ownerName || "Teman").slice(0, 70);
    const name = String(group.name || "Grup belajar").slice(0, 70);
    await sendToUsers(
      recipients,
      "Undangan grup belajar",
      `${owner} mengundangmu ke grup ${name}.`,
      "/dashboard.html?reachNav=groups"
    );
  }
);

// Pesan grup dikirim ke semua anggota selain pengirim.
exports.notifyStudyGroupMessage = onDocumentCreated(
  "studyGroups/{groupId}/messages/{messageId}",
  async (event) => {
    if (!event.data) return;
    const message = event.data.data();
    if (!message?.senderUid || !message?.text) return;
    const group = await db.doc(`studyGroups/${event.params.groupId}`).get();
    if (!group.exists || !Array.isArray(group.data().members)) return;
    const recipients = group.data().members.filter(
      (uid) => uid !== message.senderUid
    );
    const groupName = String(group.data().name || "Grup belajar").slice(0, 70);
    let senderName = message.senderName;
    if (!senderName) {
      const senderProfile = await db.doc(`userDirectory/${message.senderUid}`).get();
      senderName = senderProfile.exists
        ? senderProfile.data().name || senderProfile.data().username
        : "Teman";
    }
    const sender = String(senderName || "Teman").slice(0, 70);
    await sendToUsers(
      recipients,
      groupName,
      `${sender}: ${message.text}`,
      "/dashboard.html?reachNav=groups"
    );
  }
);

// Public Connected short-video feed (signed Cloudinary uploads + safe counters).
Object.assign(exports, require("./connected-videos"));


// Push to opted-in devices when a user publishes a Connected Reel.
exports.notifyNewConnectedReel = onDocumentCreated(
  { document: "connectedVideos/{videoId}", region: "us-central1" },
  async (event) => {
    if (!event.data) return;
    const video = event.data.data();
    if (video.status !== "published" || !video.mediaUrl) return;
    const snapshot = await db.collectionGroup("devices").get();
    const rows = snapshot.docs.filter((deviceDoc) => deviceDoc.ref.parent.parent?.id !== video.ownerUid)
      .map((deviceDoc) => ({ data: deviceDoc.data(), ref: deviceDoc.ref }));
    await sendToDeviceRows(rows, "Video baru di Connected",
      String(video.ownerName || "Teman") + " membagikan video baru.",
      "/pages/reels.html?video=" + event.params.videoId);
  }
);

// Deliver private Reels/Story activity to the recipient's opted-in devices.
exports.notifyConnectedSocialActivity = onDocumentCreated(
  { document: "connectedNotifications/{recipientUid}/items/{notificationId}", region: "us-central1" },
  async (event) => {
    if (!event.data) return;
    const activity = event.data.data();
    const recipientUid = event.params.recipientUid;
    if (!recipientUid || !activity?.actorUid || activity.actorUid === recipientUid) return;
    const labels = {
      video_like: "menyukai Reels Anda",
      video_comment: "mengomentari Reels Anda",
      video_share: "membagikan Reels Anda",
      story_like: "menyukai story Anda",
    };
    const verb = labels[activity.kind];
    if (!verb) return;
    const actorName = String(activity.actorName || "Pengguna Connected").slice(0, 70);
    const targetUrl = activity.storyId
      ? "/pages/reels.html?story=" + encodeURIComponent(activity.storyId)
      : "/pages/reels.html?video=" + encodeURIComponent(activity.videoId || "");
    await sendToUsers(
      [recipientUid],
      actorName + " " + verb,
      "Buka Connected untuk melihat aktivitas terbaru.",
      targetUrl
    );
  }
);


exports.purgeExpiredConnectedNotes = onSchedule(
  { schedule: "every 60 minutes", timeZone: "Asia/Jakarta", region: "us-central1", maxInstances: 1 },
  async () => {
    const cutoff = new Date();
    let removed = 0;
    while (true) {
      const expired = await db.collection("connectedNotes")
        .where("expiresAt", "<=", cutoff)
        .limit(400)
        .get();
      if (expired.empty) break;
      const batch = db.batch();
      expired.docs.forEach((snapshot) => batch.delete(snapshot.ref));
      await batch.commit();
      removed += expired.size;
      if (expired.size < 400) break;
    }
    console.info("Purged expired Connected notes:", removed);
  }
);
