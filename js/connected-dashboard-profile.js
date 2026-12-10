/* ==========================================================================
   CONNECTED — PUBLIC/PRIVATE PROFILE, TEXT GRID, READ-MORE & WHITE EDITOR
   Path: js/connected-dashboard-profile.js
   ========================================================================== */

(function () {
  'use strict';

  const LOCAL_PROFILE_KEY = 'connected_user_profile_v3';
  const LOCAL_FOLLOWS_KEY = 'connected_user_follows_v3';

  function getSavedLocalProfile() {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_PROFILE_KEY) || 'null');
    } catch (_) {
      return null;
    }
  }

  function saveLocalProfile(data) {
    try {
      localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function getFollowState() {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_FOLLOWS_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  function setFollowState(map) {
    try {
      localStorage.setItem(LOCAL_FOLLOWS_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function getCurrentAuthUser() {
    const saved = getSavedLocalProfile() || {};
    let fbUser = null;
    try {
      if (window.firebase && window.firebase.auth) {
        fbUser = window.firebase.auth().currentUser;
      }
    } catch (_) {}

    return {
      uid: (fbUser && fbUser.uid) || saved.uid || 'local_student_user',
      name: saved.name || (fbUser && fbUser.displayName) || 'Pelajar Connected',
      username: saved.username || 'pelajar.connected',
      photoURL: saved.photoURL || (fbUser && fbUser.photoURL) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
      status: saved.status || 'Fokus belajar',
      city: saved.city || 'Indonesia',
      bio: saved.bio || 'Belajar konsisten setiap hari menuju kampus impian.'
    };
  }

  // Koleksi postingan contoh & sinkronisasi Firestore
  function getSeedPostsForUser(user) {
    if (user.uid && user.uid.startsWith('bot_connected_')) {
      return [
        {
          id: `${user.uid}_p1`,
          ownerUid: user.uid,
          mediaType: 'text',
          caption: 'Ringkasan Konsep Kunci Hari Ini: Dalam mempelajari fisika dan matematika lanjut, memahami penurunan rumus dari hukum dasar jauh lebih efektif daripada menghafal rumus jadi.\n\nKetika kita memahami dari mana suatu persamaan berasal—misalnya hubungan antara usaha, energi kinetik, dan teorema impuls-momentum—maka variasi soal HOTS sesulit apa pun dapat diuraikan langkah demi langkah secara sistematis tanpa panik.',
          likeCount: 148,
          viewCount: 920
        },
        {
          id: `${user.uid}_p2`,
          ownerUid: user.uid,
          mediaType: 'image',
          mediaUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=700&q=80',
          caption: 'Catatan visual rangkuman materi mingguan untuk persiapan ujian.',
          likeCount: 215,
          viewCount: 1430
        }
      ];
    }

    return [
      {
        id: 'local_text_post_1',
        ownerUid: user.uid,
        mediaType: 'text',
        caption: 'Catatan Belajar Hari Ini: Konsistensi 90 menit fokus tanpa distraksi ponsel setiap malam ternyata jauh lebih berdampak dibanding belajar maraton semalam suntuk.\n\nMulai dari membedah 15 soal penalaran kuantitatif, mencatat pola jebakan soal, lalu mengulang kembali materi yang masih keliru keesokan paginya.',
        likeCount: 42,
        viewCount: 310
      },
      {
        id: 'local_reel_post_1',
        ownerUid: user.uid,
        mediaType: 'video',
        mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-student-studying-at-the-library-4723-large.mp4',
        caption: 'Suasana belajar sore sambil menyiapkan target tryout pekan ini.',
        likeCount: 87,
        viewCount: 640
      }
    ];
  }

  async function fetchUserPostsAndStats(targetUser) {
    let posts = [];
    let followersCount = targetUser.uid && targetUser.uid.startsWith('bot_') ? 1240 : 128;
    let followingCount = targetUser.uid && targetUser.uid.startsWith('bot_') ? 14 : 96;

    try {
      const fb = window.firebase;
      if (fb && fb.firestore && fb.auth && fb.auth().currentUser) {
        const db = fb.firestore();

        const profSnap = await db.collection('connectedProfiles').doc(targetUser.uid).get();
        if (profSnap.exists) {
          Object.assign(targetUser, profSnap.data());
        }

        const [followersSnap, followingSnap, videosSnap] = await Promise.all([
          db.collection('connectedProfiles').doc(targetUser.uid).collection('followers').get(),
          db.collection('connectedProfiles').doc(targetUser.uid).collection('following').get(),
          db.collection('connectedVideos')
            .where('ownerUid', '==', targetUser.uid)
            .where('status', '==', 'published')
            .get()
        ]);

        if (!followersSnap.empty) followersCount = followersSnap.size;
        if (!followingSnap.empty) followingCount = followingSnap.size;

        videosSnap.forEach(doc => {
          posts.push({ id: doc.id, ...doc.data() });
        });
      }
    } catch (_) {}

    // Gabungkan dengan postingan lokal milik user jika ada
    try {
      const localPosts = JSON.parse(localStorage.getItem('connected_local_posts_v3') || '[]')
        .filter(p => p.ownerUid === targetUser.uid);
      posts = [...localPosts, ...posts];
    } catch (_) {}

    if (!posts.length) {
      posts = getSeedPostsForUser(targetUser);
    }

    const totalLikes = posts.reduce((acc, p) => acc + (Number(p.likeCount) || 0), 0);
    const videosCount = posts.filter(p => p.mediaType === 'video' || p.mediaType === 'reel').length;

    return {
      user: targetUser,
      posts,
      postsCount: posts.length,
      videosCount,
      followersCount,
      followingCount,
      totalLikes
    };
  }

  // ========================================================================
  // 1. FORMAT TEKS PANJANG: 1 PARAGRAF + "BACA SELENGKAPNYA" / "LEBIH SEDIKIT"
  // ========================================================================
  function createExpandableTextElement(fullText) {
    const clean = String(fullText || '').trim();
    const wrap = document.createElement('div');
    wrap.className = 'cn-post-text-wrap';

    const p = document.createElement('p');
    p.className = 'cn-post-text-body';

    const paragraphs = clean.split(/\n\s*\n/);
    const firstPara = paragraphs[0] || clean;
    const isLong = paragraphs.length > 1 || clean.length > 220;

    if (!isLong) {
      p.textContent = clean;
      wrap.appendChild(p);
      return wrap;
    }

    const previewText = firstPara.length > 240 ? `${firstPara.slice(0, 240).trim()}...` : firstPara;
    let expanded = false;
    p.textContent = previewText;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cn-readmore-toggle';
    btn.textContent = 'Baca selengkapnya';

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      expanded = !expanded;
      p.textContent = expanded ? clean : previewText;
      btn.textContent = expanded ? 'Lebih sedikit' : 'Baca selengkapnya';
    });

    wrap.appendChild(p);
    wrap.appendChild(btn);
    return wrap;
  }

  // ========================================================================
  // 2. RENDER PROFIL LENGKAP (PRESS KE ATAS, TANPA PANAH POJOK KIRI)
  // ========================================================================
  function ensureProfileSheetDOM() {
    let sheet = document.getElementById('cnProfileSheet');
    if (sheet) return sheet;

    sheet = document.createElement('div');
    sheet.id = 'cnProfileSheet';
    sheet.className = 'cn-profile-sheet';
    sheet.innerHTML = `
      <div class="cn-profile-container">
        <div class="cn-profile-top-bar">
          <strong id="cnProfUsernameTop">@username</strong>
          <button type="button" class="cn-profile-close-x" id="cnProfCloseBtn" aria-label="Tutup Profil">✕</button>
        </div>

        <div class="cn-profile-hero">
          <img class="cn-profile-avatar-lg" id="cnProfAvatarImg" src="" alt="Foto Profil">
          <div class="cn-profile-stats">
            <div class="cn-stat-box">
              <strong id="cnStatPosts">0</strong>
              <span>Postingan</span>
            </div>
            <div class="cn-stat-box">
              <strong id="cnStatFollowers">0</strong>
              <span>Pengikut</span>
            </div>
            <div class="cn-stat-box">
              <strong id="cnStatFollowing">0</strong>
              <span>Diikuti</span>
            </div>
            <div class="cn-stat-box">
              <strong id="cnStatLikes">0</strong>
              <span>Total Like</span>
            </div>
          </div>
        </div>

        <div class="cn-profile-bio-block">
          <h2 id="cnProfDisplayName">Nama Pengguna</h2>
          <span class="cn-profile-status-pill" id="cnProfStatusPill">Belajar</span>
          <p id="cnProfBioText"></p>
        </div>

        <div class="cn-profile-actions" id="cnProfActionRow"></div>

        <div class="cn-profile-tabs">
          <button type="button" class="cn-profile-tab active" data-ptab="all">Semua</button>
          <button type="button" class="cn-profile-tab" data-ptab="video">Reels / Video</button>
          <button type="button" class="cn-profile-tab" data-ptab="text">Tulisan</button>
        </div>

        <div class="cn-profile-grid" id="cnProfileGrid"></div>
      </div>
    `;
    document.body.appendChild(sheet);

    document.getElementById('cnProfCloseBtn').addEventListener('click', () => {
      sheet.classList.remove('active');
    });

    return sheet;
  }

  function renderProfileGridItems(posts, filterTab) {
    const grid = document.getElementById('cnProfileGrid');
    if (!grid) return;

    const list = posts.filter(p => {
      if (filterTab === 'video') return p.mediaType === 'video' || p.mediaType === 'reel';
      if (filterTab === 'text') return p.mediaType === 'text' || !p.mediaUrl;
      return true;
    });

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;padding:28px 12px;text-align:center;color:#525252;font-size:13px;">Belum ada unggahan pada kategori ini.</div>`;
      return;
    }

    grid.innerHTML = '';
    list.forEach(post => {
      const tile = document.createElement('div');
      tile.className = 'cn-grid-tile';

      const isTextOnly = post.mediaType === 'text' || !post.mediaUrl;

      if (isTextOnly) {
        // Tampilkan kata-kata postingan secara langsung (bukan kotak gambar kosong)
        const textCard = document.createElement('div');
        textCard.className = 'cn-grid-text-tile';

        const snippet = document.createElement('div');
        snippet.className = 'cn-grid-text-snippet';
        snippet.textContent = post.caption || '';

        const footer = document.createElement('div');
        footer.className = 'cn-grid-tile-footer';
        footer.innerHTML = `<span>♥ ${post.likeCount || 0}</span><span>Tulisan</span>`;

        textCard.appendChild(snippet);
        textCard.appendChild(footer);
        tile.appendChild(textCard);
      } else if (post.mediaType === 'video' || post.mediaType === 'reel') {
        const vid = document.createElement('video');
        vid.src = post.mediaUrl;
        vid.muted = true;
        vid.preload = 'metadata';
        tile.appendChild(vid);

        const badge = document.createElement('span');
        badge.className = 'cn-grid-media-badge';
        badge.textContent = `▶ ${post.likeCount || 0}`;
        tile.appendChild(badge);
      } else {
        const img = document.createElement('img');
        img.src = post.mediaUrl;
        img.alt = 'Postingan';
        tile.appendChild(img);

        const badge = document.createElement('span');
        badge.className = 'cn-grid-media-badge';
        badge.textContent = `♥ ${post.likeCount || 0}`;
        tile.appendChild(badge);
      }

      tile.addEventListener('click', () => {
        openPostDetailModal(post);
      });

      grid.appendChild(tile);
    });
  }

  function openPostDetailModal(post) {
    let modal = document.getElementById('cnPostReaderModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'cnPostReaderModal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:9950;background:rgba(0,0,0,0.65);display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="width:min(520px,100%);max-height:85dvh;overflow-y:auto;background:#ffffff;color:#111111;border-radius:16px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.25);">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <strong style="font-size:15px;color:#111111;">Detail Postingan</strong>
          <button type="button" id="cnClosePostReader" style="width:32px;height:32px;border-radius:50%;border:1px solid #d4d4d4;background:#ffffff;color:#111111;font-weight:700;cursor:pointer;">✕</button>
        </div>
        <div id="cnPostReaderMedia"></div>
        <div id="cnPostReaderCaption"></div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid #ecece8;font-size:12px;font-weight:700;color:#111111;">
          ♥ ${post.likeCount || 0} Suka · 👁 ${post.viewCount || 0} Tayangan
        </div>
      </div>
    `;

    const mediaHost = document.getElementById('cnPostReaderMedia');
    if (post.mediaUrl) {
      if (post.mediaType === 'video' || post.mediaType === 'reel') {
        mediaHost.innerHTML = `<video src="${post.mediaUrl}" controls autoplay playsinline style="width:100%;max-height:360px;border-radius:12px;background:#000;margin-bottom:10px;"></video>`;
      } else {
        mediaHost.innerHTML = `<img src="${post.mediaUrl}" alt="Media" style="width:100%;max-height:360px;object-fit:cover;border-radius:12px;margin-bottom:10px;">`;
      }
    }

    const capHost = document.getElementById('cnPostReaderCaption');
    capHost.appendChild(createExpandableTextElement(post.caption || ''));

    document.getElementById('cnClosePostReader').addEventListener('click', () => {
      modal.remove();
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
  }

  async function openProfile(targetUserInput) {
    const sheet = ensureProfileSheetDOM();
    const me = getCurrentAuthUser();
    const targetUser = (!targetUserInput || targetUserInput.uid === me.uid)
      ? me
      : {
          uid: targetUserInput.uid,
          name: targetUserInput.name || 'Pengguna Connected',
          username: targetUserInput.username || 'user.connected',
          photoURL: targetUserInput.photoURL || me.photoURL,
          status: targetUserInput.status || 'Belajar',
          bio: targetUserInput.bio || 'Anggota komunitas belajar Connected.'
        };

    const isOwnProfile = targetUser.uid === me.uid;
    sheet.classList.add('active');

    document.getElementById('cnProfUsernameTop').textContent = `@${targetUser.username}`;
    document.getElementById('cnProfAvatarImg').src = targetUser.photoURL;
    document.getElementById('cnProfDisplayName').textContent = targetUser.name;
    document.getElementById('cnProfStatusPill').textContent = `${targetUser.status || 'Belajar'}${targetUser.city ? ' · ' + targetUser.city : ''}`;
    document.getElementById('cnProfBioText').textContent = targetUser.bio || '';

    const data = await fetchUserPostsAndStats(targetUser);
    document.getElementById('cnStatPosts').textContent = data.postsCount;
    document.getElementById('cnStatFollowers').textContent = data.followersCount;
    document.getElementById('cnStatFollowing').textContent = data.followingCount;
    document.getElementById('cnStatLikes').textContent = data.totalLikes;

    const actionRow = document.getElementById('cnProfActionRow');
    if (isOwnProfile) {
      actionRow.innerHTML = `
        <button type="button" class="cn-btn-solid-dark" id="cnOpenEditProfileBtn">Edit Profil</button>
        <button type="button" class="cn-btn-outline-light" id="cnShareOwnProfileBtn">Bagikan Profil</button>
      `;
      document.getElementById('cnOpenEditProfileBtn').addEventListener('click', openWhiteFullscreenEditor);
      document.getElementById('cnShareOwnProfileBtn').addEventListener('click', () => {
        if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
        alert('Tautan profil disalin!');
      });
    } else {
      const followMap = getFollowState();
      let isFollowing = Boolean(followMap[targetUser.uid]);
      actionRow.innerHTML = `
        <button type="button" class="${isFollowing ? 'cn-btn-outline-light' : 'cn-btn-solid-dark'}" id="cnToggleFollowBtn">
          ${isFollowing ? 'Mengikuti ✓' : 'Ikuti'}
        </button>
      `;
      document.getElementById('cnToggleFollowBtn').addEventListener('click', async (e) => {
        isFollowing = !isFollowing;
        followMap[targetUser.uid] = isFollowing;
        setFollowState(followMap);
        e.target.className = isFollowing ? 'cn-btn-outline-light' : 'cn-btn-solid-dark';
        e.target.textContent = isFollowing ? 'Mengikuti ✓' : 'Ikuti';

        const currentCount = Number(document.getElementById('cnStatFollowers').textContent) || 0;
        document.getElementById('cnStatFollowers').textContent = Math.max(0, currentCount + (isFollowing ? 1 : -1));

        try {
          const fb = window.firebase;
          if (fb && fb.firestore && fb.auth && fb.auth().currentUser) {
            const db = fb.firestore();
            const batch = db.batch();
            const followerRef = db.collection('connectedProfiles').doc(targetUser.uid).collection('followers').doc(me.uid);
            const followingRef = db.collection('connectedProfiles').doc(me.uid).collection('following').doc(targetUser.uid);
            if (isFollowing) {
              const ts = fb.firestore.FieldValue.serverTimestamp();
              batch.set(followerRef, { uid: me.uid, createdAt: ts });
              batch.set(followingRef, { uid: targetUser.uid, createdAt: ts });
            } else {
              batch.delete(followerRef);
              batch.delete(followingRef);
            }
            await batch.commit();
          }
        } catch (_) {}
      });
    }

    let currentTab = 'all';
    sheet.querySelectorAll('.cn-profile-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.ptab === currentTab);
      tab.onclick = () => {
        currentTab = tab.dataset.ptab;
        sheet.querySelectorAll('.cn-profile-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderProfileGridItems(data.posts, currentTab);
      };
    });

    renderProfileGridItems(data.posts, currentTab);
  }

  // ========================================================================
  // 3. EDITOR PROFIL FULL LAYAR WARNA PUTIH & TEKS HITAM
  // ========================================================================
  function openWhiteFullscreenEditor() {
    let editor = document.getElementById('cnEditProfileFullscreen');
    const me = getCurrentAuthUser();

    if (!editor) {
      editor = document.createElement('div');
      editor.id = 'cnEditProfileFullscreen';
      editor.className = 'cn-edit-profile-fullscreen';
      editor.innerHTML = `
        <div class="cn-edit-header">
          <button type="button" class="cn-edit-cancel" id="cnEditCancelBtn">Batal</button>
          <h3>Edit Profil</h3>
          <button type="button" class="cn-edit-save" id="cnEditSaveBtn">Simpan</button>
        </div>
        <div class="cn-edit-body">
          <div class="cn-edit-avatar-box">
            <img id="cnEditAvatarPreview" src="" alt="Preview Foto">
            <label class="cn-edit-photo-btn">
              Ganti Foto Profil
              <input type="file" id="cnEditPhotoInput" accept="image/*" style="display:none;">
            </label>
          </div>
          <div class="cn-field-group">
            <label for="cnEditName">Nama Lengkap</label>
            <input type="text" id="cnEditName" maxlength="80" placeholder="Masukkan nama lengkap">
          </div>
          <div class="cn-field-group">
            <label for="cnEditUsername">Username</label>
            <input type="text" id="cnEditUsername" maxlength="40" placeholder="username">
          </div>
          <div class="cn-field-group">
            <label for="cnEditStatus">Status Belajar</label>
            <select id="cnEditStatus">
              <option value="Belajar">Belajar</option>
              <option value="Fokus belajar">Fokus belajar</option>
              <option value="Sedang istirahat">Sedang istirahat</option>
              <option value="Mendengarkan musik">Mendengarkan musik</option>
              <option value="Sibuk">Sibuk</option>
            </select>
          </div>
          <div class="cn-field-group">
            <label for="cnEditCity">Kota / Asal Sekolah</label>
            <input type="text" id="cnEditCity" maxlength="80" placeholder="Contoh: Bandung · SMAN 3">
          </div>
          <div class="cn-field-group">
            <label for="cnEditBio">Bio</label>
            <textarea id="cnEditBio" rows="4" maxlength="500" placeholder="Tulis target belajar atau deskripsi singkat..."></textarea>
          </div>
        </div>
      `;
      document.body.appendChild(editor);

      document.getElementById('cnEditCancelBtn').addEventListener('click', () => {
        editor.classList.remove('active');
      });

      document.getElementById('cnEditPhotoInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          document.getElementById('cnEditAvatarPreview').src = reader.result;
        };
        reader.readAsDataURL(file);
      });

      document.getElementById('cnEditSaveBtn').addEventListener('click', async () => {
        const updated = {
          ...getCurrentAuthUser(),
          name: document.getElementById('cnEditName').value.trim() || 'Pelajar Connected',
          username: document.getElementById('cnEditUsername').value.trim().replace(/^@+/, '') || 'pelajar.connected',
          status: document.getElementById('cnEditStatus').value,
          city: document.getElementById('cnEditCity').value.trim(),
          bio: document.getElementById('cnEditBio').value.trim(),
          photoURL: document.getElementById('cnEditAvatarPreview').src
        };

        saveLocalProfile(updated);

        // Perbarui foto profil di header atas
        const topAvatar = document.querySelector('#cnTopbarAvatarImg');
        if (topAvatar) topAvatar.src = updated.photoURL;

        try {
          const fb = window.firebase;
          if (fb && fb.firestore && fb.auth && fb.auth().currentUser) {
            const uid = fb.auth().currentUser.uid;
            await fb.firestore().collection('connectedProfiles').doc(uid).set({
              uid,
              name: updated.name,
              username: updated.username,
              photoURL: updated.photoURL.startsWith('http') ? updated.photoURL : '',
              bio: updated.bio,
              updatedAt: fb.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
          }
        } catch (_) {}

        editor.classList.remove('active');
        openProfile(updated);
      });
    }

    document.getElementById('cnEditAvatarPreview').src = me.photoURL;
    document.getElementById('cnEditName').value = me.name;
    document.getElementById('cnEditUsername').value = me.username;
    document.getElementById('cnEditStatus').value = me.status || 'Fokus belajar';
    document.getElementById('cnEditCity').value = me.city || '';
    document.getElementById('cnEditBio').value = me.bio || '';

    editor.classList.add('active');
  }

  window.ConnectedProfileSystem = {
    getCurrentAuthUser,
    openProfile,
    openWhiteFullscreenEditor,
    createExpandableTextElement
  };
})();
