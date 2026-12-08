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

const TIKTOK_HOSTS = new Set(["tiktok.com", "www.tiktok.com", "m.tiktok.com", "vm.tiktok.com", "vt.tiktok.com"]);

function canonicalTikTokUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !TIKTOK_HOSTS.has(url.hostname.toLowerCase())) return "";
    const match = url.pathname.match(/^\/@([A-Za-z0-9._]+)\/video\/([0-9]+)\/?$/);
    return match ? `https://www.tiktok.com/@${match[1]}/video/${match[2]}` : "";
  } catch {
    return "";
  }
}

function canonicalFromPage(html) {
  const candidates = [
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1],
    html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)/i)?.[1],
  ].filter(Boolean);
  for (const candidate of candidates) {
    const canonical = canonicalTikTokUrl(candidate.replace(/&amp;/g, "&"));
    if (canonical) return canonical;
  }
  return "";
}

async function resolveTikTokOEmbed(url) {
  try {
    const endpoint = new URL("https://www.tiktok.com/oembed");
    endpoint.searchParams.set("url", url);
    const response = await fetch(endpoint, {
      headers: { accept: "application/json", "user-agent": "ConnectedAcademy/1.0 (+public-video-embed)" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return "";
    const data = await response.json();
    const html = String(data.html || "");
    const id = String(data.embed_product_id || data.id || html.match(/\/player\/v1\/([0-9]+)/)?.[1] || "");
    const authorUrl = String(data.author_url || "");
    const authorMatch = authorUrl.match(/https:\/\/(?:www\.)?tiktok\.com\/@([A-Za-z0-9._]+)/i);
    if (!/^[0-9]{5,30}$/.test(id) || !authorMatch) return "";
    return `https://www.tiktok.com/@${authorMatch[1]}/video/${id}`;
  } catch {
    return "";
  }
}

exports.resolveConnectedExternalPost = onCall(
  {
    region: "us-central1",
    cors: ["https://academylearner.vercel.app"],
    maxInstances: 10,
  },
  async (request) => {
    if (!request.auth) throw new HttpsError("unauthenticated", "Login diperlukan untuk memeriksa tautan.");
    const raw = String(request.data?.url || "").trim();
    if (raw.length > 2000) throw new HttpsError("invalid-argument", "Tautan terlalu panjang.");

    let current;
    try {
      current = new URL(raw);
    } catch {
      throw new HttpsError("invalid-argument", "Format tautan tidak valid.");
    }
    if (current.protocol !== "https:" || current.username || current.password || !TIKTOK_HOSTS.has(current.hostname.toLowerCase())) {
      throw new HttpsError("invalid-argument", "Gunakan tautan video TikTok publik yang disalin dari fitur Bagikan.");
    }

    let resolved = canonicalTikTokUrl(current.href);
    for (let redirectCount = 0; !resolved && redirectCount < 6; redirectCount += 1) {
      try {
        const response = await fetch(current, {
          redirect: "manual",
          headers: { accept: "text/html,application/xhtml+xml", "user-agent": "Mozilla/5.0 (compatible; ConnectedAcademy/1.0; +public-video-embed)" },
          signal: AbortSignal.timeout(8000),
        });
        const location = response.headers.get("location");
        if (response.status >= 300 && response.status < 400 && location) {
          const next = new URL(location, current);
          if (next.protocol !== "https:" || !TIKTOK_HOSTS.has(next.hostname.toLowerCase())) break;
          current = next;
          resolved = canonicalTikTokUrl(current.href);
          continue;
        }
        if (response.ok && /text\/html/i.test(response.headers.get("content-type") || "")) {
          const html = (await response.text()).slice(0, 700000);
          resolved = canonicalFromPage(html);
        }
        break;
      } catch {
        break;
      }
    }

    if (!resolved) resolved = await resolveTikTokOEmbed(current.href);
    if (!resolved && current.href !== raw) resolved = await resolveTikTokOEmbed(raw);
    if (!resolved) {
      throw new HttpsError("failed-precondition", "TikTok tidak menyediakan video publik untuk tautan ini. Pastikan videonya publik dan masih tersedia.");
    }
    return { platform: "tiktok", url: resolved };
  }
);
