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
  const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

  const workspace = $("fjisSocialWorkspace");
  const groupModal = $("fjisGroupsModal"), shareModal = $("fjisSharingModal"), profileModal = $("fjisProfileSettings"), publicProfile = $("fjisPublicProfile");
  const messageOverlay = $("messageOverlay"), messageBox = $("messageBox");
  const socialPanels = [...document.querySelectorAll("[data-social-panel]")];
  let me = null, myDirectory = null, activeGroup = null, stopGroups = null, stopGroupMessages = null, groupMembers = [], shareTimer = null;
  let storyEngineTimer = null;
  const directoryCache = new Map();

  const close = (node) => { node?.classList.remove("open"); node?.setAttribute("aria-hidden", "true"); };
  const open = (node) => { node?.classList.add("open"); node?.setAttribute("aria-hidden", "false"); };

  /* ==========================================================================
     1. BERSIHKAN TEKS LIAR "IKON HTML DASHBOARD" & PANAH CAROUSEL
     ========================================================================== */
  function scrubStrayHeaderNodes() {
    [...document.body.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE && /ikon\s*html|dashboard/i.test(node.textContent || "")) {
        node.remove();
      }
    });
    document.querySelectorAll(".connected-broadcast-prev, .connected-broadcast-next, .fjis-feature-broadcast-prev, .fjis-feature-broadcast-next, #fjisOwnProfileBack").forEach((el) => el.remove());
  }

  /* ==========================================================================
     2. ENGINE STORY ILMU PENGETAHUAN & BERITA AUTO-UPDATE SETIAP 2 JAM
        (Satu akun memiliki beberapa slide story + foto profil + gambar + penjelasan)
     ========================================================================== */
  const KNOWLEDGE_NEWS_CHANNELS = [
    {
      uid: "connected_science_astro",
      name: "Astro & Fisika",
      username: "astrofisika.id",
      badge: "SAINS",
      ringClass: "is-science",
      avatar: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=200&q=80",
      bio: "Kanal resmi astrofisika, mekanika kuantum, dan eksplorasi antariksa Connected. Diperbarui otomatis setiap 2 jam.",
      stories: [
        {
          category: "Ilmu Pengetahuan · Astronomi",
          title: "Mengapa Lubang Hitam Membengkokkan Waktu?",
          image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
          explanation: "Menurut Relativitas Umum Einstein, massa ekstrem menciptakan kelengkungan ruang-waktu yang sangat dalam. Semakin dekat sebuah jam ke horizon peristiwa lubang hitam, semakin lambat detak waktunya dibandingkan pengamat di Bumi—fenomena ini disebut dilatasi waktu gravitasi."
        },
        {
          category: "Ilmu Pengetahuan · Fisika Kuantum",
          title: "Gelombang Gravitasi: Riak di Kain Semesta",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
          explanation: "Ketika dua bintang neutron atau lubang hitam bertabrakan miliaran tahun cahaya jauhnya, energi tabrakan mengirimkan gelombang gravitasi dengan kecepatan cahaya. Detektor laser LIGO mampu mengukur perubahan jarak lebih kecil dari seperseribu diameter proton."
        },
        {
          category: "Ilmu Pengetahuan · Kosmologi",
          title: "Radiasi Latar Belakang Gelombang Mikro Kosmik",
          image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80",
          explanation: "Foton tertua di alam semesta yang terlepas sekitar 380.000 tahun setelah Big Bang masih memenuhi seluruh ruang angkasa hari ini pada suhu 2,725 Kelvin, menjadi bukti langsung ekspansi awal semesta."
        }
      ]
    },
    {
      uid: "connected_science_bio",
      name: "Bio & Kimia Lab",
      username: "biokimia.lab",
      badge: "RISET",
      ringClass: "is-science",
      avatar: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=200&q=80",
      bio: "Eksplorasi biologi molekuler, genetika CRISPR, dan kimia material modern untuk pelajar.",
      stories: [
        {
          category: "Ilmu Pengetahuan · Biologi Molekuler",
          title: "Bagaimana CRISPR-Cas9 Menyunting Kode DNA?",
          image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80",
          explanation: "CRISPR bekerja seperti gunting molekuler yang dipandu oleh RNA pemandu (gRNA) untuk menemukan urutan basa DNA spesifik. Setelah memotong untai DNA target, sel dapat memperbaiki atau mengganti gen penyebab penyakit genetik secara presisi."
        },
        {
          category: "Ilmu Pengetahuan · Neurosains",
          title: "Plastisitas Sinaptik Saat Kamu Mempelajari Hal Baru",
          image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80",
          explanation: "Setiap kali kamu mengulang konsep belajar dengan jeda waktu (spaced repetition), koneksi sinapsis antar neuron di hipokampus memperkuat jalur sinyal listriknya melalui proses Long-Term Potentiation (LTP)."
        }
      ]
    },
    {
      uid: "connected_news_desk",
      name: "Connected News",
      username: "news.connected",
      badge: "BERITA",
      ringClass: "is-news",
      avatar: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=200&q=80",
      bio: "Ringkasan berita pendidikan, sains, teknologi, dan kebijakan kampus yang diperbarui setiap 2 jam.",
      stories: [
        {
          category: "Berita Terkini · Pendidikan & Riset",
          title: "Transformasi Literasi Sains dan AI di Kurikulum Nasional",
          image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80",
          explanation: "Berbagai perguruan tinggi dan sekolah menengah memperluas integrasi pemodelan data, eksperimen laboratorium terbuka, dan literasi kecerdasan buatan untuk memperkuat kemampuan penalaran analitis siswa menghadapi seleksi masuk perguruan tinggi."
        },
        {
          category: "Berita Terkini · Energi & Iklim",
          title: "Terobosan Baterai Solid-State dan Energi Surya Perovskite",
          image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
          explanation: "Peneliti material energi melaporkan peningkatan efisiensi sel surya tandem silikon-perovskite menembus 33%, membuka peluang penyimpanan energi bersih berdensitas tinggi dengan biaya produksi yang jauh lebih rendah."
        },
        {
          category: "Berita Terkini · Teknologi",
          title: "Komputasi Kuantum Mulai Dipakai untuk Simulasi Molekul Obat",
          image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
          explanation: "Algoritma kuantum hibrida kini dimanfaatkan untuk memetakan interaksi protein kompleks dalam hitungan jam, mempercepat tahap awal penemuan kandidat molekul obat baru."
        }
      ]
    },
    {
      uid: "connected_math_tech",
      name: "Logika & Math",
      username: "math.logic",
      badge: "EDU",
      ringClass: "is-science",
      avatar: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=200&q=80",
      bio: "Intuisi matematika, algoritma, dan pembuktian visual untuk mengasah penalaran kuantitatif.",
      stories: [
        {
          category: "Ilmu Pengetahuan · Matematika",
          title: "Mengapa Bilangan Prima Tak Terhingga Banyaknya?",
          image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=900&q=80",
          explanation: "Bukti klasik Euclid (300 SM): andai jumlah bilangan prima terbatas, kalikan semuanya lalu tambahkan 1. Bilangan baru ini tidak habis dibagi oleh bilangan prima mana pun dalam daftar tersebut—membuktikan selalu ada bilangan prima berikutnya."
        },
        {
          category: "Ilmu Pengetahuan · Teori Peluang",
          title: "Paradoks Ulang Tahun di Ruang Kelas",
          image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=80",
          explanation: "Hanya dibutuhkan 23 orang dalam satu ruangan agar peluang dua orang memiliki tanggal ulang tahun yang sama melampaui 50%, karena jumlah pasangan yang dibandingkan tumbuh secara kuadratik (253 pasangan)."
        }
      ]
    }
  ];

  function getTwoHourCycleSlot() {
    return Math.floor(Date.now() / TWO_HOURS_MS);
  }

  function formatTwoHourTimestamp(slotOffset = 0) {
    const slotTime = (getTwoHourCycleSlot() - slotOffset) * TWO_HOURS_MS;
    const diffMins = Math.max(1, Math.floor((Date.now() - slotTime) / 60000));
    if (diffMins < 60) return `Diperbarui ${diffMins} menit lalu · Siklus 2 jam`;
    return `Diperbarui 1 jam lalu · Auto-update tiap 2 jam`;
  }

  function buildActiveStoryChannels() {
    const slot = getTwoHourCycleSlot();
    return KNOWLEDGE_NEWS_CHANNELS.map((channel, idx) => {
      // Rotasi urutan story setiap 2 jam agar selalu terasa segar dan hidup
      const len = channel.stories.length;
      const shift = (slot + idx) % len;
      const rotatedStories = [
        ...channel.stories.slice(shift),
        ...channel.stories.slice(0, shift)
      ].map((s, sIdx) => ({
        ...s,
        timeLabel: formatTwoHourTimestamp(sIdx === 0 ? 0 : 0)
      }));
      return {
        ...channel,
        stories: rotatedStories
      };
    });
  }

  function ensureStoryViewerModal() {
    let viewer = $("cnStoryViewerModal");
    if (viewer) return viewer;
    viewer = document.createElement("div");
    viewer.id = "cnStoryViewerModal";
    viewer.className = "cn-story-viewer";
    viewer.hidden = true;
    viewer.innerHTML = `
      <div class="cn-story-stage">
        <div>
          <div class="cn-story-bars" id="cnStoryBars"></div>
          <div class="cn-story-head">
            <button type="button" class="cn-post-author-trigger" id="cnStoryAuthorBtn" style="color:#fff">
              <img id="cnStoryAuthorAvatar" src="" alt="Foto profil">
              <div class="cn-story-head-meta">
                <strong id="cnStoryAuthorName">Channel</strong>
                <span id="cnStoryTime">Diperbarui otomatis setiap 2 jam</span>
              </div>
            </button>
            <button type="button" class="cn-story-close" id="cnStoryCloseBtn" aria-label="Tutup story">×</button>
          </div>
        </div>
        <div class="cn-story-media-wrap">
          <img id="cnStoryImage" src="" alt="Visual story">
        </div>
        <div class="cn-story-tap-zones">
          <div id="cnStoryPrevZone" aria-label="Story sebelumnya"></div>
          <div id="cnStoryNextZone" aria-label="Story berikutnya"></div>
        </div>
        <article class="cn-story-explanation">
          <span class="cn-story-tag" id="cnStoryCategory">ILMU PENGETAHUAN</span>
          <h3 id="cnStoryTitle">Judul</h3>
          <p id="cnStoryText">Penjelasan</p>
        </article>
      </div>
    `;
    document.body.appendChild(viewer);
    return viewer;
  }

  function openChannelStoryViewer(channels, channelIndex = 0, slideIndex = 0) {
    const viewer = ensureStoryViewerModal();
    let cIdx = channelIndex;
    let sIdx = slideIndex;
    let progress = 0;
    let timer = null;

    const stopTimer = () => { if (timer) clearInterval(timer); timer = null; };
    const closeViewer = () => {
      stopTimer();
      viewer.hidden = true;
      document.body.style.overflow = "";
    };

    const renderSlide = () => {
      const ch = channels[cIdx];
      if (!ch) return closeViewer();
      const slide = ch.stories[sIdx];
      if (!slide) return closeViewer();

      const bars = $("cnStoryBars");
      bars.innerHTML = ch.stories.map((_, i) => `<span class="cn-story-bar"><i style="width:${i < sIdx ? "100%" : "0%"}"></i></span>`).join("");

      $("cnStoryAuthorAvatar").src = ch.avatar;
      $("cnStoryAuthorName").textContent = `${ch.name} (${sIdx + 1}/${ch.stories.length})`;
      $("cnStoryTime").textContent = slide.timeLabel;
      $("cnStoryImage").src = slide.image;
      $("cnStoryCategory").textContent = slide.category;
      $("cnStoryTitle").textContent = slide.title;
      $("cnStoryText").textContent = slide.explanation;

      $("cnStoryAuthorBtn").onclick = () => {
        closeViewer();
        window.dispatchEvent(new CustomEvent("fjis:open-user-profile", {
          detail: {
            uid: ch.uid,
            name: ch.name,
            username: ch.username,
            avatarUrl: ch.avatar,
            bio: ch.bio,
            editorialStories: ch.stories
          }
        }));
      };

      progress = 0;
      stopTimer();
      timer = setInterval(() => {
        progress += 2;
        const activeBar = bars.children[sIdx]?.querySelector("i");
        if (activeBar) activeBar.style.width = `${Math.min(100, progress)}%`;
        if (progress >= 100) {
          goNext();
        }
      }, 140);
    };

    const goNext = () => {
      const ch = channels[cIdx];
      if (sIdx + 1 < ch.stories.length) {
        sIdx += 1;
        renderSlide();
      } else if (cIdx + 1 < channels.length) {
        cIdx += 1;
        sIdx = 0;
        renderSlide();
      } else {
        closeViewer();
      }
    };

    const goPrev = () => {
      if (sIdx > 0) {
        sIdx -= 1;
        renderSlide();
      } else if (cIdx > 0) {
        cIdx -= 1;
        sIdx = Math.max(0, channels[cIdx].stories.length - 1);
        renderSlide();
      } else {
        sIdx = 0;
        renderSlide();
      }
    };

    $("cnStoryCloseBtn").onclick = closeViewer;
    $("cnStoryNextZone").onclick = goNext;
    $("cnStoryPrevZone").onclick = goPrev;

    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    renderSlide();
  }

  function renderAutoStoriesBar() {
    const track = $("fjisDashboardStories");
    if (!track) return;
    const channels = buildActiveStoryChannels();
    const pillsMarkup = channels.map((ch, idx) => `
      <button type="button" class="fjis-story-pill" data-cn-story-channel="${idx}" aria-label="Buka story ${esc(ch.name)}">
        <span class="fjis-story-ring ${esc(ch.ringClass)}">
          <span class="fjis-story-ring-inner">
            <img src="${esc(ch.avatar)}" alt="${esc(ch.name)}" loading="lazy">
          </span>
          <span class="fjis-story-badge">${ch.stories.length}</span>
        </span>
        <span class="fjis-story-pill-name">${esc(ch.name)}</span>
      </button>
    `).join("");

    // Sisipkan di awal track tanpa menghapus story user yang sudah ada
    track.querySelectorAll("[data-cn-story-channel], .fjis-dashboard-stories-loading").forEach((n) => n.remove());
    track.insertAdjacentHTML("afterbegin", pillsMarkup);

    track.querySelectorAll("[data-cn-story-channel]").forEach((btn) => {
      btn.onclick = () => openChannelStoryViewer(channels, Number(btn.dataset.cnStoryChannel), 0);
    });
  }

  function startTwoHourStoryEngine() {
    renderAutoStoriesBar();
    if (storyEngineTimer) clearInterval(storyEngineTimer);
    let lastSlot = getTwoHourCycleSlot();
    // Cek setiap 30 detik apakah siklus 2 jam telah berganti, lalu perbarui otomatis
    storyEngineTimer = setInterval(() => {
      const currentSlot = getTwoHourCycleSlot();
      if (currentSlot !== lastSlot) {
        lastSlot = currentSlot;
        renderAutoStoriesBar();
      }
    }, 30000);
  }

  /* ==========================================================================
     3. CAROUSEL GESER JARI TANPA PANAH + BACKSOUND VIDEO BERLANJUT KE SLIDE FOTO
     ========================================================================== */
  function enhanceSwipeCarouselsAndAudioContinuity(root = document) {
    // Hapus semua tombol panah kiri/kanan pada carousel
    root.querySelectorAll(".connected-broadcast-prev, .connected-broadcast-next, .fjis-feature-broadcast-prev, .fjis-feature-broadcast-next, [data-slide-prev], [data-slide-next]").forEach((btn) => btn.remove());

    // Aktifkan swipe horizontal mulus pada banner sorotan
    [["connectedBroadcastViewport", "connectedBroadcastTrack", "connectedBroadcastDots"],
     ["fjisFeatureBroadcastViewport", "fjisFeatureBroadcastTrack", null]].forEach(([vpId, trackId, dotsId]) => {
      const vp = document.getElementById(vpId);
      const track = document.getElementById(trackId);
      if (!vp || !track || vp.dataset.swipeReady === "1") return;
      vp.dataset.swipeReady = "1";
      vp.style.overflowX = "auto";
      vp.style.scrollSnapType = "x mandatory";
      [...track.children].forEach((slide) => {
        slide.style.flex = "0 0 100%";
        slide.style.scrollSnapAlign = "start";
      });
      if (dotsId) {
        const dots = document.getElementById(dotsId);
        vp.addEventListener("scroll", () => {
          const idx = Math.round(vp.scrollLeft / Math.max(1, vp.clientWidth));
          dots?.querySelectorAll("button").forEach((d, i) => d.classList.toggle("is-active", i === idx));
        }, { passive: true });
      }
    });

    // Kontinuitas audio video -> slide foto berikutnya di postingan carousel
    root.querySelectorAll("[data-carousel-post], .fjis-clip-carousel, .fjis-feed-carousel").forEach((carousel) => {
      if (carousel.dataset.audioContinuityReady === "1") return;
      carousel.dataset.audioContinuityReady = "1";

      const track = carousel.querySelector(".cn-swipe-track") || carousel;
      const slides = [...track.children];
      const leadVideo = carousel.querySelector("video");
      if (!leadVideo || slides.length <= 1) return;

      // Pastikan video tetap menyimpan sumber suara saat user menggeser ke slide foto berikutnya
      track.addEventListener("scroll", () => {
        const activeIdx = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        const activeSlide = slides[activeIdx];
        const hasPhoto = Boolean(activeSlide && activeSlide.querySelector("img") && !activeSlide.querySelector("video"));
        if (hasPhoto && !leadVideo.muted && leadVideo.paused && leadVideo.dataset.userPaused !== "1") {
          leadVideo.play().catch(() => {});
        }
      }, { passive: true });

      leadVideo.addEventListener("pause", () => {
        // Jika dijeda otomatis karena offscreen oleh browser saat slide digeser ke foto, lanjutkan sebagai backsound
        const rect = carousel.getBoundingClientRect();
        const isVisibleOnScreen = rect.bottom > 80 && rect.top < window.innerHeight - 80;
        const activeIdx = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (isVisibleOnScreen && activeIdx > 0 && !leadVideo.muted && leadVideo.dataset.userPaused !== "1") {
          leadVideo.play().catch(() => {});
        }
      });
    });
  }

  /* ==========================================================================
     4. POSTINGAN TEKS TANPA BATAS KATA + BACA SELENGKAPNYA / LEBIH SEDIKIT
     ========================================================================== */
  function collapseLongTextPosts(root = document) {
    root.querySelectorAll(".fjis-clip-caption, .fjis-feed-text-body, .fjis-experience-text, [data-post-text]").forEach((el) => {
      if (el.dataset.collapserInit === "1") return;
      const fullText = (el.textContent || "").trim();
      const paragraphs = fullText.split(/\n\s*\n/).filter(Boolean);
      const needsCollapse = paragraphs.length > 1 || fullText.length > 260;
      if (!needsCollapse) return;

      el.dataset.collapserInit = "1";
      const firstParagraph = paragraphs[0].length > 260
        ? paragraphs[0].slice(0, 260).trim() + "…"
        : paragraphs[0];

      let expanded = false;
      el.classList.add("cn-text-post-body");
      el.textContent = firstParagraph;

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "cn-text-toggle-btn";
      toggleBtn.textContent = "Baca selengkapnya";
      toggleBtn.onclick = (e) => {
        e.stopPropagation();
        expanded = !expanded;
        el.textContent = expanded ? fullText : firstParagraph;
        toggleBtn.textContent = expanded ? "Lebih sedikit" : "Baca selengkapnya";
      };

      el.insertAdjacentElement("afterend", toggleBtn);
    });
  }

  /* ==========================================================================
     5. KLIK FOTO PROFIL / NAMA USER -> BUKA PROFIL LENGKAP
     ========================================================================== */
  function bindProfileAvatarClicks() {
    // Klik foto profil sendiri di header dashboard -> buka profil sendiri
    const dashAvatar = $("dashboardAvatar");
    if (dashAvatar && !dashAvatar.dataset.profileBound) {
      dashAvatar.dataset.profileBound = "1";
      dashAvatar.title = "Buka profil saya";
      dashAvatar.addEventListener("click", () => {
        window.__fjisOpenOwnProfilePending = true;
        document.dispatchEvent(new CustomEvent("fjis:open-own-profile"));
      });
    }

    // Klik foto profil / nama user lain di feed atau komentar -> buka profil lengkap user tersebut
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-user-uid], [data-owner-uid]");
      if (!trigger) return;
      const targetUid = trigger.dataset.openUserUid || trigger.dataset.ownerUid;
      if (!targetUid) return;
      event.preventDefault();
      event.stopPropagation();
      if (me && targetUid === me.uid) {
        window.__fjisOpenOwnProfilePending = true;
        document.dispatchEvent(new CustomEvent("fjis:open-own-profile"));
      } else {
        window.dispatchEvent(new CustomEvent("fjis:open-user-profile", { detail: { uid: targetUid } }));
      }
    });
  }

  /* ==========================================================================
     6. SOSIAL, GRUP, PENCARIAN & EDIT PROFIL FULL SCREEN PUTIH (MODE TERANG)
     ========================================================================== */
  function avatarMarkup(user, cls = "fjis-social-avatar") {
    return user?.avatarUrl
      ? `<img class="${cls}" src="${esc(user.avatarUrl)}" alt="Foto profil ${esc(user.name || user.username || "user")}">`
      : `<span class="${cls} fjis-avatar-fallback">${esc((user?.name || user?.username || "S").slice(0, 1).toUpperCase())}</span>`;
  }

  function showShareResults(users) {
    const host = $("fjisShareResults");
    if (!host) return;
    host.innerHTML = users.length ? users.map((u) => `
      <article class="fjis-social-person">${avatarMarkup(u)}<div class="fjis-social-person-copy"><strong>${esc(u.name || u.username)}</strong><span>@${esc(u.username || "")}${u.status ? ` · ${esc(u.status)}` : ""}</span></div>
      <button type="button" data-view-profile="${esc(u.uid)}">Profil</button><button type="button" data-chat-profile="${esc(u.uid)}">Chat</button></article>`).join("") : `<p class="fjis-social-muted">Belum ada akun yang cocok. Cari dengan nama atau username yang sudah terdaftar.</p>`;
    host.querySelectorAll("[data-view-profile]").forEach((b) => b.onclick = () => showPublicProfile(users.find((u) => u.uid === b.dataset.viewProfile)));
    host.querySelectorAll("[data-chat-profile]").forEach((b) => b.onclick = () => openChat(users.find((u) => u.uid === b.dataset.chatProfile)));
  }

  function showPublicProfile(user) {
    if (!user) return;
    close(shareModal);
    window.dispatchEvent(new CustomEvent("fjis:open-user-profile", { detail: user }));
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
    if (!host) return;
    const rows = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.updatedAt?.toMillis?.() || b.createdAt?.toMillis?.() || 0) - (a.updatedAt?.toMillis?.() || a.createdAt?.toMillis?.() || 0));
    host.innerHTML = rows.length ? rows.map((g) => {
      const ownerIndex = (g.members || []).indexOf(g.ownerUid);
      const ownerName = g.ownerUid === me.uid ? "Anda" : (g.ownerName || (g.memberNames || [])[ownerIndex] || "Teman");
      const creatorLine = g.ownerUid === me.uid ? "Anda membuat grup" : `${esc(ownerName)} membuat grup bersama Anda`;
      const preview = g.lastMessage ? `Pesan terbaru: ${esc(g.lastMessage)}` : "Belum ada pesan · mulai obrolan";
      return `<button type="button" class="fjis-group-row ${activeGroup?.id === g.id ? "active" : ""}" data-group="${esc(g.id)}"><strong>${esc(g.name)}</strong><small class="fjis-group-created-by">${creatorLine} · ${(g.members || []).length} anggota</small><span class="fjis-group-last-message">${preview}</span></button>`;
    }).join("") : `<p class="fjis-social-muted">Belum ada grup. Buat grup belajar pertama kamu.</p>`;
    host.querySelectorAll("[data-group]").forEach((b) => b.onclick = () => openGroup(rows.find((g) => g.id === b.dataset.group)));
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
    stopGroups = onSnapshot(query(collection(db, "studyGroups"), where("members", "array-contains", me.uid), limit(50)), renderGroupList, (e) => {
      console.error("study groups listener", e);
      if ($("fjisGroupList")) $("fjisGroupList").innerHTML = `<p class="fjis-social-muted">Grup gagal dimuat (${esc(e.code || "error")}).</p>`;
    });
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
    });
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
      const data = await response.json();
      if (!response.ok || !data.secure_url) throw new Error(data?.error?.message || "Upload foto gagal.");
      avatarUrl = data.secure_url;
    }
    await setDoc(doc(db, "userDirectory", me.uid), {
      uid: me.uid,
      username: myDirectory.username,
      usernameLower: myDirectory.usernameLower,
      name: myDirectory.name,
      nameLower: myDirectory.nameLower,
      online: true,
      avatarUrl,
      status,
      city,
      grade,
      school,
      bio,
      interests,
      updatedAt: serverTimestamp()
    }, { merge: true });

    await setDoc(doc(db, "connectedProfiles", me.uid), {
      uid: me.uid,
      name: myDirectory.name,
      username: myDirectory.username,
      photoURL: avatarUrl,
      bio,
      updatedAt: serverTimestamp()
    }, { merge: true }).catch(() => {});

    myDirectory = { ...myDirectory, avatarUrl, status, city, grade, school, bio, interests };
    directoryCache.set(me.uid, myDirectory);
    window.dispatchEvent(new CustomEvent("fjis:profile-updated", { detail: myDirectory }));
    const side = $("sideAvatar");
    if (side && avatarUrl) { side.textContent = ""; side.style.backgroundImage = `url("${avatarUrl}")`; side.classList.add("has-photo"); }
    const topAvatar = $("dashboardAvatar");
    if (topAvatar && avatarUrl) { topAvatar.textContent = ""; topAvatar.style.backgroundImage = `url("${avatarUrl}")`; }
    renderProfilePreview();
    $("fjisProfileSaveStatus").textContent = "Profil tersimpan.";
    $("fjisProfilePhoto").value = "";
  }

  function openProfileEditor() {
    if (!myDirectory) return;
    // Paksa mode terang & layar penuh putih bersih
    document.body.classList.remove("fjis-dark");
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
      const topAvatar = $("dashboardAvatar");
      if (topAvatar) { topAvatar.textContent = ""; topAvatar.style.backgroundImage = `url("${myDirectory.avatarUrl}")`; }
    }
  }

  function showSocialPage(page) {
    if (page === "dashboard") {
      workspace?.classList.remove("open");
      workspace?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("fjis-social-open");
      [messageOverlay, groupModal, shareModal, profileModal, publicProfile].forEach(close);
      return;
    }
    if (page === "profile") {
      // Buka Edit Profil langsung full-screen putih bersih
      [messageOverlay, groupModal, shareModal, publicProfile].forEach(close);
      open(profileModal);
      openProfileEditor();
      return;
    }
    workspace?.classList.add("open");
    workspace?.setAttribute("aria-hidden", "false");
    document.body.classList.add("fjis-social-open");
    socialPanels.forEach((panel) => panel.classList.toggle("active", panel.dataset.socialPanel === page));
    document.querySelectorAll("[data-social-view]").forEach((button) => button.classList.toggle("active", button.dataset.socialView === page));
    if ($("fjisSocialPageTitle")) {
      $("fjisSocialPageTitle").textContent = ({ friends: "Friends", groups: "Grup belajar", sharing: "Berbagi", profile: "Edit Profil" })[page] || "Friends";
    }
    [messageOverlay, groupModal, shareModal, profileModal, publicProfile].forEach(close);
    if (page === "friends") {
      open(messageOverlay);
      messageBox?.classList.add("show-list");
    }
    if (page === "groups") open(groupModal);
    if (page === "sharing") open(shareModal);
  }

  function setup() {
    scrubStrayHeaderNodes();
    startTwoHourStoryEngine();
    enhanceSwipeCarouselsAndAudioContinuity(document);
    collapseLongTextPosts(document);
    bindProfileAvatarClicks();

    // Hapus batas 500 karakter pada input tulis postingan agar bebas menulis panjang
    const textPostInput = $("fjisDashboardTextPost");
    if (textPostInput) textPostInput.removeAttribute("maxlength");

    // Pantau feed dinamis agar carousel swipe, audio continuity, dan baca selengkapnya selalu aktif
    const feedObserver = new MutationObserver(() => {
      enhanceSwipeCarouselsAndAudioContinuity(document);
      collapseLongTextPosts(document);
    });
    const socialFeed = $("fjisDashboardSocialFeed");
    if (socialFeed) feedObserver.
