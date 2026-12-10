/* ==========================================================================
   CONNECTED — DASHBOARD SOCIAL INTEGRATION (HEADER, SWIPE CAROUSEL & REELS)
   Path: pages/dashboard-social.js
   ========================================================================== */

(function () {
  'use strict';

  // ========================================================================
  // 1. HEADER TOPBAR TER-PRESS KE ATAS (TANPA "HTML DASHBOARD")
  // ========================================================================
  function upgradeTopHeader() {
    // Hapus teks atau badge "HTML dashboard" di mana pun muncul
    document.querySelectorAll('header, nav, .topbar, .dashboard-header, .page-header').forEach(el => {
      el.querySelectorAll('*').forEach(child => {
        if (child.children.length === 0 && /html\s*dashboard/i.test(child.textContent || '')) {
          child.remove();
        }
      });
    });

    if (document.getElementById('cnUnifiedTopbar')) return;

    const existingHeader = document.querySelector('header.dashboard-header, .dashboard-topbar, header');
    const me = window.ConnectedProfileSystem
      ? window.ConnectedProfileSystem.getCurrentAuthUser()
      : { photoURL: '../assets/connected-brand.jpg', name: 'Connected' };

    const topbar = document.createElement('header');
    topbar.id = 'cnUnifiedTopbar';
    topbar.className = 'cn-topbar';
    topbar.innerHTML = `
      <div class="cn-topbar-left">
        <button type="button" class="cn-icon-btn" id="cnHamburgerBtn" aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <a href="./dashboard.html" class="cn-brand-wrap">
          <img class="cn-brand-logo" src="../assets/connected-brand.jpg" onerror="this.style.display='none'" alt="Connected">
          <span class="cn-brand-title">Connected</span>
        </a>
      </div>

      <div class="cn-topbar-right">
        <button type="button" class="cn-icon-btn" id="cnOpenReelsCreatorBtn" title="Buat Reels" aria-label="Buat Reels">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="4"></rect>
            <line x1="12" y1="8" x2="12" y2="16"></line>
            <line x1="8" y1="12" x2="16" y2="12"></line>
          </svg>
        </button>

        <button type="button" class="cn-icon-btn" id="cnNotifBtn" title="Notifikasi" aria-label="Notifikasi">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <span class="cn-notif-dot"></span>
        </button>

        <button type="button" class="cn-logout-btn" id="cnLogoutBtn">Keluar</button>

        <button type="button" class="cn-topbar-avatar-btn" id="cnTopbarAvatarBtn" title="Profil Saya">
          <img id="cnTopbarAvatarImg" src="${me.photoURL}" alt="Profil">
        </button>
      </div>
    `;

    if (existingHeader && existingHeader.parentNode) {
      existingHeader.style.display = 'none';
      existingHeader.parentNode.insertBefore(topbar, existingHeader);
    } else {
      document.body.insertBefore(topbar, document.body.firstChild);
    }

    // Sisipkan strip Story 2-jam tepat di bawah topbar
    if (!document.getElementById('cnStoriesStrip')) {
      const strip = document.createElement('section');
      strip.id = 'cnStoriesStrip';
      strip.className = 'cn-stories-strip';
      topbar.insertAdjacentElement('afterend', strip);
    }

    // Hubungkan tombol-tombol header ke aksi asli halaman
    document.getElementById('cnHamburgerBtn').addEventListener('click', () => {
      const legacyMenuBtn = document.querySelector('#menuToggle, .menu-toggle, .sidebar-toggle, [data-drawer-toggle]');
      if (legacyMenuBtn) {
        legacyMenuBtn.click();
      } else {
        const sidebar = document.querySelector('aside, .sidebar, .nav-drawer');
        if (sidebar) sidebar.classList.toggle('open');
      }
    });

    document.getElementById('cnNotifBtn').addEventListener('click', () => {
      const legacyNotif = document.querySelector('#notifToggle, .notif-btn, [data-notifications-open]');
      if (legacyNotif) legacyNotif.click();
    });

    document.getElementById('cnLogoutBtn').addEventListener('click', async () => {
      try {
        if (window.firebase && window.firebase.auth) {
          await window.firebase.auth().signOut();
        }
      } catch (_) {}
      window.location.href = './login.html';
    });

    document.getElementById('cnTopbarAvatarBtn').addEventListener('click', () => {
      if (window.ConnectedProfileSystem) {
        window.ConnectedProfileSystem.openProfile(null);
      }
    });

    document.getElementById('cnOpenReelsCreatorBtn').addEventListener('click', openReelsCreatorModal);
  }

  // ========================================================================
  // 2. CAROUSEL TOUCH-SWIPE MURNI + AUDIO VIDEO TETAP MENYALA DI SLIDE FOTO
  // ========================================================================
  function bindSwipeCarousel(carouselEl) {
    if (!carouselEl || carouselEl.dataset.cnSwipeBound === '1') return;
    carouselEl.dataset.cnSwipeBound = '1';

    // Hapus tombol panah < dan > di dalam carousel
    carouselEl.querySelectorAll('.carousel-prev, .carousel-next, .slide-prev, .slide-next, [data-slide-dir]').forEach(btn => btn.remove());

    const track = carouselEl.querySelector('.cn-swipe-track') || carouselEl.firstElementChild;
    if (!track) return;
    track.classList.add('cn-swipe-track');

    const slides = Array.from(track.children);
    if (slides.length <= 1) return;

    slides.forEach(s => s.classList.add('cn-swipe-slide'));

    let currentIdx = 0;
    let startX = 0;
    let deltaX = 0;
    let isDragging = false;
    let audioMuted = false;

    // Cari elemen video pertama di dalam slide untuk dijadikan sumber backsound lintas slide foto
    const primaryVideo = carouselEl.querySelector('video');
    let hiddenAudioMirror = null;

    if (primaryVideo) {
      primaryVideo.playsInline = true;
      primaryVideo.loop = true;

      const audioBtn = document.createElement('button');
      audioBtn.type = 'button';
      audioBtn.className = 'cn-audio-pill';
      audioBtn.textContent = '🔊 Suara Aktif';
      audioBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        audioMuted = !audioMuted;
        primaryVideo.muted = audioMuted;
        if (hiddenAudioMirror) hiddenAudioMirror.muted = audioMuted;
        audioBtn.textContent = audioMuted ? '🔇 Bisu' : '🔊 Suara Aktif';
      });
      carouselEl.appendChild(audioBtn);
    }

    // Indikator titik (dots) di bawah
    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'cn-swipe-dots';
    dotsWrap.innerHTML = slides.map((_, i) => `<span class="cn-swipe-dot ${i === 0 ? 'active' : ''}"></span>`).join('');
    carouselEl.appendChild(dotsWrap);
    const dots = Array.from(dotsWrap.querySelectorAll('.cn-swipe-dot'));

    function syncAudioAcrossSlides(targetIndex) {
      if (!primaryVideo) return;
      const activeSlide = slides[targetIndex];
      const hasOwnVideo = activeSlide && activeSlide.querySelector('video');

      if (hasOwnVideo) {
        if (hiddenAudioMirror) {
          hiddenAudioMirror.pause();
        }
        primaryVideo.muted = audioMuted;
        primaryVideo.play().catch(() => {});
      } else {
        // Saat user geser ke slide foto, suara dari video tetap berjalan sebagai backsound!
        if (!hiddenAudioMirror) {
          hiddenAudioMirror = new Audio(primaryVideo.currentSrc || primaryVideo.src);
          hiddenAudioMirror.loop = true;
        }
        hiddenAudioMirror.currentTime = primaryVideo.currentTime || 0;
        hiddenAudioMirror.muted = audioMuted;
        hiddenAudioMirror.play().catch(() => {
          // Fallback: tetap putar elemen video sumber di latar belakang agar audio tidak putus
          primaryVideo.muted = audioMuted;
          primaryVideo.play().catch(() => {});
        });
      }
    }

    function goToSlide(idx) {
      currentIdx = Math.max(0, Math.min(slides.length - 1, idx));
      track.style.transition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = `translateX(-${currentIdx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
      syncAudioAcrossSlides(currentIdx);
    }

    carouselEl.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      deltaX = 0;
      isDragging = true;
      track.style.transition = 'none';
    }, { passive: true });

    carouselEl.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      deltaX = e.touches[0].clientX - startX;
      const offsetPct = (-currentIdx * 100) + ((deltaX / carouselEl.offsetWidth) * 100);
      track.style.transform = `translateX(${offsetPct}%)`;
    }, { passive: true });

    carouselEl.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      if (deltaX < -42 && currentIdx < slides.length - 1) {
        goToSlide(currentIdx + 1);
      } else if (deltaX > 42 && currentIdx > 0) {
        goToSlide(currentIdx - 1);
      } else {
        goToSlide(currentIdx);
      }
    }, { passive: true });

    // Hentikan backsound otomatis saat postingan keluar dari layar
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          if (primaryVideo) primaryVideo.pause();
          if (hiddenAudioMirror) hiddenAudioMirror.pause();
        }
      });
    }, { threshold: 0.25 });
    observer.observe(carouselEl);
  }

  // ========================================================================
  // 3. MODAL PEMBUAT REELS & LAGU KEKINIAN (UTUH TANPA TERPOTONG)
  // ========================================================================
  let activeCameraStream = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let selectedReelTrack = null;
  let selectedReelFileDataUrl = null;

  function openReelsCreatorModal() {
    let modal = document.getElementById('cnReelsCreatorModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'cnReelsCreatorModal';
      modal.className = 'cn-reels-modal';
      modal.innerHTML = `
        <div class="cn-reels-topbar">
          <button type="button" class="cn-edit-cancel" id="cnCloseReelsBtn">Tutup</button>
          <h3>Buat Reels & Postingan</h3>
          <span style="width:44px;"></span>
        </div>

        <div class="cn-reels-workspace">
          <div class="cn-reels-stage-card">
            <video id="cnReelsCameraPreview" autoplay muted playsinline></video>
            <img id="cnReelsImagePreview" src="" alt="Preview" style="display:none;">
            <div class="cn-reels-stage-controls">
              <button type="button" class="cn-reels-pill-btn" id="cnStartCamBtn">📷 Kamera</button>
              <button type="button" class="cn-reels-pill-btn" id="cnRecordCamBtn" style="display:none;">⏺ Rekam</button>
              <label class="cn-reels-pill-btn">
                📁 Galeri
                <input type="file" id="cnReelGalleryInput" accept="video/*,image/*" style="display:none;">
              </label>
            </div>
          </div>

          <div class="cn-reels-controls-panel">
            <div class="cn-reels-box">
              <div class="cn-reels-box-title">
                <span>🎵 Tambah Lagu Kekinian</span>
                <span id="cnSelectedTrackBadge" style="font-size:11px;color:#525252;">Belum dipilih</span>
              </div>
              <div id="cnReelsMusicPickerHost"></div>
            </div>

            <div class="cn-reels-box">
              <div class="cn-reels-box-title">
                <span>✍️ Caption / Tulisan Panjang (Tanpa Batas Kata)</span>
              </div>
              <textarea id="cnReelsCaptionInput" rows="4" placeholder="Tulis cerita, catatan belajar, atau penjelasan lengkap di sini..." style="width:100%;padding:10px;border-radius:10px;border:1px solid #d4d4d4;color:#111111;background:#ffffff;font-size:13px;box-sizing:border-box;"></textarea>
            </div>
          </div>
        </div>

        <div class="cn-reels-footer">
          <span id="cnReelsStatusText" style="font-size:12px;color:#525252;">Siap dipublikasikan ke Feed & Profil</span>
          <button type="button" class="cn-edit-save" id="cnPublishReelBtn">Posting Sekarang</button>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById('cnCloseReelsBtn').addEventListener('click', closeReelsCreatorModal);

      document.getElementById('cnStartCamBtn').addEventListener('click', async () => {
        try {
          activeCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: true });
          const vid = document.getElementById('cnReelsCameraPreview');
          const img = document.getElementById('cnReelsImagePreview');
          img.style.display = 'none';
          vid.style.display = 'block';
          vid.srcObject = activeCameraStream;
          document.getElementById('cnRecordCamBtn').style.display = 'inline-block';
        } catch (_) {
          alert('Izin kamera tidak tersedia. Kamu tetap bisa memilih video/foto dari Galeri atau menulis postingan teks.');
        }
      });

      document.getElementById('cnRecordCamBtn').addEventListener('click', (e) => {
        if (!activeCameraStream) return;
        const btn = e.target;
        if (mediaRecorder && mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
          btn.classList.remove('recording');
          btn.textContent = '⏺ Rekam Ulang';
          return;
        }
        recordedChunks = [];
        mediaRecorder = new MediaRecorder(activeCameraStream);
        mediaRecorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) recordedChunks.push(ev.data);
        };
        mediaRecorder.onstop = () => {
          const blob = new Blob(recordedChunks, { type: 'video/mp4' });
          selectedReelFileDataUrl = URL.createObjectURL(blob);
          const vid = document.getElementById('cnReelsCameraPreview');
          vid.srcObject = null;
          vid.src = selectedReelFileDataUrl;
          vid.controls = true;
        };
        mediaRecorder.start();
        btn.classList.add('recording');
        btn.textContent = '⏹ Berhenti';
      });

      document.getElementById('cnReelGalleryInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        selectedReelFileDataUrl = url;
        const vid = document.getElementById('cnReelsCameraPreview');
        const img = document.getElementById('cnReelsImagePreview');
        if (file.type.startsWith('video/')) {
          img.style.display = 'none';
          vid.style.display = 'block';
          vid.srcObject = null;
          vid.src = url;
          vid.controls = true;
        } else {
          vid.style.display = 'none';
          img.style.display = 'block';
          img.src = url;
        }
      });

      document.getElementById('cnPublishReelBtn').addEventListener('click', () => {
        const caption = document.getElementById('cnReelsCaptionInput').value.trim();
        if (!caption && !selectedReelFileDataUrl) {
          alert('Tambahkan video, foto, atau tulisan terlebih dahulu.');
          return;
        }
        const me = window.ConnectedProfileSystem.getCurrentAuthUser();
        const isVideo = Boolean(selectedReelFileDataUrl && !document.getElementById('cnReelsImagePreview').style.display.includes('block'));
        const newPost = {
          id: `post_${Date.now()}`,
          ownerUid: me.uid,
          ownerName: me.name,
          ownerUsername: me.username,
          ownerPhoto: me.photoURL,
          mediaType: selectedReelFileDataUrl ? (isVideo ? 'video' : 'image') : 'text',
          mediaUrl: selectedReelFileDataUrl || '',
          caption,
          musicName: selectedReelTrack ? selectedReelTrack.title : '',
          musicArtist: selectedReelTrack ? selectedReelTrack.artist : '',
          musicUrl: selectedReelTrack ? selectedReelTrack.url : '',
          likeCount: 0,
          viewCount: 1,
          createdAt: Date.now()
        };

        try {
          const existing = JSON.parse(localStorage.getItem('connected_local_posts_v3') || '[]');
          existing.unshift(newPost);
          localStorage.setItem('connected_local_posts_v3', JSON.stringify(existing));
        } catch (_) {}

        closeReelsCreatorModal();
        window.ConnectedProfileSystem.openProfile(me);
      });
    }

    if (window.ConnectedMusicCatalog) {
      window.ConnectedMusicCatalog.renderMusicPicker('cnReelsMusicPickerHost', (track) => {
        selectedReelTrack = track;
        document.getElementById('cnSelectedTrackBadge').textContent = `${track.title} — ${track.artist}`;
      });
    }

    modal.classList.add('active');
  }

  function closeReelsCreatorModal() {
    if (window.ConnectedMusicCatalog) window.ConnectedMusicCatalog.stopPreview();
    if (activeCameraStream) {
      activeCameraStream.getTracks().forEach(t => t.stop());
      activeCameraStream = null;
    }
    const modal = document.getElementById('cnReelsCreatorModal');
    if (modal) modal.classList.remove('active');
  }

  // ========================================================================
  // 4. DELEGASI KLIK FOTO PROFIL & AUTO-SCAN FEED / POSTINGAN TEKS
  // ========================================================================
  function bindFeedEnhancements() {
    document.querySelectorAll('.cn-swipe-carousel, [data-carousel], .post-carousel').forEach(bindSwipeCarousel);

    // Ubah teks caption panjang di feed menjadi 1 paragraf + Baca selengkapnya
    document.querySelectorAll('.post-caption, .feed-caption, [data-expandable-caption]').forEach(el => {
      if (el.dataset.cnCaptionDone === '1') return;
      el.dataset.cnCaptionDone = '1';
      const raw = el.textContent || '';
      if (raw.length > 220 && window.ConnectedProfileSystem) {
        el.innerHTML = '';
        el.appendChild(window.ConnectedProfileSystem.createExpandableTextElement(raw));
      }
    });
  }

  document.addEventListener('click', (e) => {
    // Klik foto profil pada postingan/reels mana pun langsung membuka profil user tersebut
    const avatarTrigger = e.target.closest('[data-user-uid], .post-author-avatar, .reel-author-avatar, .feed-avatar');
    if (avatarTrigger && window.ConnectedProfileSystem) {
      e.preventDefault();
      e.stopPropagation();
      window.ConnectedProfileSystem.openProfile({
        uid: avatarTrigger.dataset.userUid || 'user_preview',
        name: avatarTrigger.dataset.userName || avatarTrigger.alt || 'Pengguna Connected',
        username: avatarTrigger.dataset.userUsername || 'pengguna.connected',
        photoURL: avatarTrigger.src || avatarTrigger.querySelector('img')?.src || ''
      });
    }

    // Intercept tombol Edit Profil lama di dashboard
    const editTrigger = e.target.closest('[data-edit-profile], #editProfileBtn, .btn-edit-profile');
    if (editTrigger && window.ConnectedProfileSystem) {
      e.preventDefault();
      e.stopPropagation();
      window.ConnectedProfileSystem.openWhiteFullscreenEditor();
    }

    // Intercept tombol Buat Reels lama di dashboard
    const reelsTrigger = e.target.closest('[data-open-reels-creator], #createReelBtn, .btn-create-reel');
    if (reelsTrigger) {
      e.preventDefault();
      e.stopPropagation();
      openReelsCreatorModal();
    }
  });

  function initDashboardSocial() {
    upgradeTopHeader();
    if (window.ConnectedStoryEngine) {
      window.ConnectedStoryEngine.start();
    }
    bindFeedEnhancements();

    const mo = new MutationObserver(() => {
      bindFeedEnhancements();
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboardSocial);
  } else {
    initDashboardSocial();
  }
})();
