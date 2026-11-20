const { onDocumentCreated, onDocumentUpdated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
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

// Pengumuman video homepage.
exports.notifyNewIntroVideo = onDocumentCreated(
  "homepageIntroVideos/{videoId}",
  async (event) => {
    if (event.params.videoId !== "current" || !event.data) return;
    const data = event.data.data();
    await broadcast(
      "Video pengenalan baru",
      data.title || "Video FJIS Academy sudah tersedia.",
      "/index.html#website-intro-video"
    );
  }
);

exports.notifyChangedIntroVideo = onDocumentUpdated(
  "homepageIntroVideos/{videoId}",
  async (event) => {
    if (event.params.videoId !== "current") return;
    const before = event.data.before.data();
    const after = event.data.after.data();
    if (before.mediaUrl === after.mediaUrl) return;
    await broadcast(
      "Video FJIS Academy diperbarui",
      after.title || "Video pengenalan sudah diperbarui.",
      "/index.html#website-intro-video"
    );
  }
);

// Pengumuman yang ditulis oleh admin ke siteUpdates/{updateId}.
exports.notifySiteUpdate = onDocumentCreated(
  "siteUpdates/{updateId}",
  async (event) => {
    if (!event.data) return;
    const data = event.data.data();
    await broadcast(
      data.title || "Update FJIS Academy",
      data.body || "Ada pembaruan baru.",
      data.url || "/"
    );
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
