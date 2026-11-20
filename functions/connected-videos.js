const { createHash, randomUUID } = require("node:crypto");
const { onDocumentCreated, onDocumentDeleted } = require("firebase-functions/v2/firestore");
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { defineSecret, defineString } = require("firebase-functions/params");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

// Connected UGC upload credentials stay on the server, never in dashboard HTML.
const CLOUDINARY_CLOUD_NAME = defineString("CLOUDINARY_CLOUD_NAME", { default: "vt3fv11o" });
const CLOUDINARY_API_KEY = defineString("CLOUDINARY_API_KEY");
const CLOUDINARY_API_SECRET = defineSecret("CLOUDINARY_API_SECRET");
const db = getFirestore();

function signParams(params, secret) {
  const canonical = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== null && params[key] !== "")
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1").update(canonical + secret).digest("hex");
}

exports.signConnectedReelUpload = onCall(
  {
    region: "us-central1",
    cors: ["https://academylearner.vercel.app"],
    secrets: [CLOUDINARY_API_SECRET],
    maxInstances: 20,
  },
  async (request) => {
    if (!request.auth) throw new HttpsError("unauthenticated", "Login diperlukan untuk mengunggah video.");
    const uid = request.auth.uid;
    const now = Math.floor(Date.now() / 1000);
    const day = new Date().toISOString().slice(0, 10);
    const quotaRef = db.collection("connectedVideoUploadLimits").doc(uid);

    await db.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(quotaRef);
      const data = snapshot.exists ? snapshot.data() : {};
      const count = data.day === day ? Number(data.count || 0) : 0;
      if (count >= 3) {
        throw new HttpsError("resource-exhausted", "Batas unggah adalah 3 video per hari.");
      }
      transaction.set(quotaRef, { uid, day, count: count + 1, updatedAt: FieldValue.serverTimestamp() });
    });

    const publicId = `connected-reels/${uid}/${randomUUID()}`;
    const params = { public_id: publicId, timestamp: now };
    return {
      cloudName: CLOUDINARY_CLOUD_NAME.value(),
      apiKey: CLOUDINARY_API_KEY.value(),
      timestamp: now,
      publicId,
      signature: signParams(params, CLOUDINARY_API_SECRET.value()),
    };
  }
);

exports.deleteConnectedReel = onCall(
  {
    region: "us-central1",
    cors: ["https://academylearner.vercel.app"],
    secrets: [CLOUDINARY_API_SECRET],
    maxInstances: 20,
  },
  async (request) => {
    if (!request.auth) throw new HttpsError("unauthenticated", "Login diperlukan.");
    const videoId = String(request.data?.videoId || "");
    if (!/^[A-Za-z0-9_-]{8,180}$/.test(videoId)) {
      throw new HttpsError("invalid-argument", "ID video tidak valid.");
    }
    const videoRef = db.collection("connectedVideos").doc(videoId);
    const snapshot = await videoRef.get();
    if (!snapshot.exists) throw new HttpsError("not-found", "Video tidak ditemukan.");
    const video = snapshot.data();
    if (video.ownerUid !== request.auth.uid) {
      throw new HttpsError("permission-denied", "Kamu hanya dapat menghapus video sendiri.");
    }
    const publicId = String(video.publicId || "");
    if (!publicId.startsWith(`connected-reels/${request.auth.uid}/`)) {
      throw new HttpsError("failed-precondition", "Video tidak berada di folder Connected Reels.");
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const params = { invalidate: "true", public_id: publicId, timestamp };
    const form = new URLSearchParams({
      ...params,
      api_key: CLOUDINARY_API_KEY.value(),
      signature: signParams(params, CLOUDINARY_API_SECRET.value()),
    });
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUDINARY_CLOUD_NAME.value())}/video/destroy`,
      { method: "POST", body: form }
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !["ok", "not found"].includes(result.result)) {
      throw new HttpsError("internal", "Cloudinary gagal menghapus video.");
    }
    await videoRef.update({ status: "removed", removedAt: FieldValue.serverTimestamp() });
    return { success: true };
  }
);

// Idempotency markers make aggregate counters safe if an event is retried.
async function adjustCounter(event, field, delta) {
  if (!event.data) return;
  const videoRef = db.collection("connectedVideos").doc(event.params.videoId);
  const markerRef = videoRef.collection("_counterEvents").doc(`${field}_${event.id}`);
  await db.runTransaction(async (transaction) => {
    const marker = await transaction.get(markerRef);
    if (marker.exists) return;
    const video = await transaction.get(videoRef);
    if (!video.exists) return;
    transaction.create(markerRef, { field, delta, createdAt: FieldValue.serverTimestamp() });
    transaction.update(videoRef, { [field]: FieldValue.increment(delta) });
  });
}

exports.connectedReelLikeCreated = onDocumentCreated(
  "connectedVideos/{videoId}/likes/{uid}",
  (event) => adjustCounter(event, "likeCount", 1)
);
exports.connectedReelLikeDeleted = onDocumentDeleted(
  "connectedVideos/{videoId}/likes/{uid}",
  (event) => adjustCounter(event, "likeCount", -1)
);
exports.connectedReelViewCreated = onDocumentCreated(
  "connectedVideos/{videoId}/views/{uid}",
  (event) => adjustCounter(event, "viewCount", 1)
);
exports.connectedReelCommentCreated = onDocumentCreated(
  "connectedVideos/{videoId}/comments/{commentId}",
  (event) => adjustCounter(event, "commentCount", 1)
);
exports.connectedReelCommentDeleted = onDocumentDeleted(
  "connectedVideos/{videoId}/comments/{commentId}",
  (event) => adjustCounter(event, "commentCount", -1)
);
