const { onDocumentCreated, onDocumentUpdated } = require("firebase-functions/v2/firestore");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();

const db = getFirestore();
const messaging = getMessaging();

async function broadcast(title, body, url) {
  const snapshot = await db.collectionGroup("devices").get();
  const devices = snapshot.docs.filter((item) => {
    const token = item.data().token;
    return typeof token === "string" && token.length > 0;
  });

  for (let start = 0; start < devices.length; start += 500) {
    const batch = devices.slice(start, start + 500);

    const result = await messaging.sendEachForMulticast({
      tokens: batch.map((item) => item.data().token),
      data: {
        title: String(title).slice(0, 100),
        body: String(body).slice(0, 300),
        url: String(url || "/").slice(0, 500),
      },
      webpush: {
        headers: { Urgency: "high" },
      },
    });

    const staleTokens = [];

    result.responses.forEach((response, index) => {
      const code = response.error?.code;

      if (
        !response.success &&
        [
          "messaging/registration-token-not-registered",
          "messaging/invalid-registration-token",
        ].includes(code)
      ) {
        staleTokens.push(batch[index].ref.delete());
      }
    });

    if (staleTokens.length) {
      await Promise.all(staleTokens);
    }
  }
}

exports.notifyNewIntroVideo = onDocumentCreated(
  "homepageIntroVideos/{videoId}",
  async (event) => {
    if (event.params.videoId !== "current") return;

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

exports.notifySiteUpdate = onDocumentCreated(
  "siteUpdates/{updateId}",
  async (event) => {
    const data = event.data.data();

    await broadcast(
      data.title || "Update FJIS Academy",
      data.body || "Ada pembaruan baru.",
      data.url || "/"
    );
  }
);
