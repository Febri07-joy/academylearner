/* ==========================================================================
   CONNECTED — TRENDING MUSIC & AUDIO ENGINE
   Path: js/connected-reels-spotify-catalog.js
   ========================================================================== */

(function () {
  'use strict';

  const TRENDING_TRACKS = [
    { id: 'tr-01', title: 'Sialan (Acoustic Viral)', artist: 'Adrian Khalif & Juicy Luicy', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3' },
    { id: 'tr-02', title: 'Gala Bunga Matahari', artist: 'Sal Priadi', genre: 'Indie', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-dreaming-big-31.mp3' },
    { id: 'tr-03', title: 'Mati-Matian', artist: 'Mahalini', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3' },
    { id: 'tr-04', title: 'Untungnya, Hidup Harus Tetap Berjalan', artist: 'Bernadya', genre: 'Indie', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-valley-sunset-127.mp3' },
    { id: 'tr-05', title: 'Satu Bulan', artist: 'Bernadya', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-just-chill-16.mp3' },
    { id: 'tr-06', title: 'Komang', artist: 'Raim Laode', genre: 'Acoustic', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-sun-and-his-daughter-580.mp3' },
    { id: 'tr-07', title: 'Nanti Kita Seperti Ini', artist: 'Batas Senja', genre: 'Indie', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-life-is-a-dream-837.mp3' },
    { id: 'tr-08', title: 'Lantas', artist: 'Juicy Luicy', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-getting-ready-46.mp3' },
    { id: 'tr-09', title: 'Birds of a Feather (Vibe Mix)', artist: 'Billie Eilish Edit', genre: 'Viral', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-hazy-after-hours-132.mp3' },
    { id: 'tr-10', title: 'Espresso Night Drive', artist: 'Sabrina Groove', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-dance-with-me-3.mp3' },
    { id: 'tr-11', title: 'Die With A Smile (Piano)', artist: 'Bruno & Gaga Session', genre: 'R&B', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3' },
    { id: 'tr-12', title: 'APT. Energy Beat', artist: 'ROSE & Bruno Mix', genre: 'Viral', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-hip-hop-02-738.mp3' },
    { id: 'tr-13', title: 'Midnight Study Session', artist: 'Connected Lo-Fi Lab', genre: 'Lo-fi', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-lo-fi-chill-666.mp3' },
    { id: 'tr-14', title: 'UTBK Focus Rain', artist: 'Kopi & Buku', genre: 'Lo-fi', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-rainy-day-125.mp3' },
    { id: 'tr-15', title: 'Jakarta Sore Hari', artist: 'Senja Jakarta', genre: 'R&B', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-smooth-jazz-644.mp3' },
    { id: 'tr-16', title: 'Dari Planet Lain', artist: 'Sal Priadi', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-island-beat-250.mp3' },
    { id: 'tr-17', title: 'Penjaga Hati', artist: 'Nadhif Basalamah', genre: 'Acoustic', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-sweet-acoustic-571.mp3' },
    { id: 'tr-18', title: 'Jiwa Yang Bersedih', artist: 'Ghea Indrawari', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-sad-piano-124.mp3' },
    { id: 'tr-19', title: 'Tak Segampang Itu', artist: 'Anggi Marito', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-emotional-piano-238.mp3' },
    { id: 'tr-20', title: 'Bermuara', artist: 'Rizky Febian & Mahalini', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-romantic-05-755.mp3' },
    { id: 'tr-21', title: 'Lamunan (Velocity Viral)', artist: 'Nusantara Remix', genre: 'Viral', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-deep-urban-623.mp3' },
    { id: 'tr-22', title: 'Garam & Madu (Slowed)', artist: 'Tenxi & Naykilla Vibe', genre: 'Hip-hop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-trap-beat-279.mp3' },
    { id: 'tr-23', title: 'Stecu Stecu (Trend)', artist: 'Faris Adam Edit', genre: 'Viral', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-funky-beat-249.mp3' },
    { id: 'tr-24', title: 'Niscaya', artist: 'Bilal Indrajaya', genre: 'Indie', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-vintage-vibes-685.mp3' },
    { id: 'tr-25', title: 'Perahu Kertas (Lofi)', artist: 'Maudy Ayunda Flip', genre: 'Lo-fi', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-chill-bro-494.mp3' },
    { id: 'tr-26', title: 'Evaluasi', artist: 'Hindia', genre: 'Indie', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-driving-ambition-32.mp3' },
    { id: 'tr-27', title: 'Secukupnya', artist: 'Hindia', genre: 'Indie', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-alternative-rock-632.mp3' },
    { id: 'tr-28', title: 'Bercinta Lewat Kata', artist: 'Donne Maula', genre: 'Acoustic', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-acoustic-guitar-121.mp3' },
    { id: 'tr-29', title: 'Seven (Clean Summer)', artist: 'Jungkook Vibe', genre: 'Pop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-pop-05-695.mp3' },
    { id: 'tr-30', title: 'Magnetic (Chiptune Pop)', artist: 'ILLIT Trend', genre: 'Viral', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-happy-days-131.mp3' },
    { id: 'tr-31', title: 'Supernova Hyper', artist: 'aespa Bass', genre: 'Electronic', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-electronic-future-242.mp3' },
    { id: 'tr-32', title: '3 AM Campus Walk', artist: 'Late Night Beats', genre: 'Hip-hop', duration: '0:30', url: 'https://assets.mixkit.co/music/preview/mixkit-urban-hip-hop-626.mp3' }
  ];

  const GENRES = ['Semua', 'Viral', 'Pop', 'Indie', 'Lo-fi', 'R&B', 'Hip-hop', 'Acoustic', 'Electronic'];

  let previewAudio = null;
  let playingTrackId = null;

  function stopPreview() {
    if (previewAudio) {
      previewAudio.pause();
      previewAudio.currentTime = 0;
      previewAudio = null;
    }
    playingTrackId = null;
    document.querySelectorAll('.cn-track-play-btn').forEach(btn => {
      btn.textContent = '▶ Putar';
    });
  }

  function togglePreview(track, btnEl) {
    if (playingTrackId === track.id) {
      stopPreview();
      return;
    }
    stopPreview();
    previewAudio = new Audio(track.url);
    previewAudio.loop = true;
    previewAudio.volume = 0.85;
    playingTrackId = track.id;
    if (btnEl) btnEl.textContent = '⏸ Jeda';
    previewAudio.play().catch(() => {
      stopPreview();
    });
  }

  function renderMusicPicker(containerId, onSelectTrack) {
    const root = document.getElementById(containerId);
    if (!root) return;

    let activeGenre = 'Semua';
    let keyword = '';
    let selectedId = null;

    root.innerHTML = `
      <div class="cn-music-search-row">
        <input type="text" id="${containerId}_search" placeholder="Cari lagu kekinian, artis, atau mood...">
      </div>
      <div class="cn-genre-chips" id="${containerId}_genres"></div>
      <div class="cn-track-list" id="${containerId}_list"></div>
    `;

    const genreBox = document.getElementById(`${containerId}_genres`);
    const listBox = document.getElementById(`${containerId}_list`);
    const searchInput = document.getElementById(`${containerId}_search`);

    function paintGenres() {
      genreBox.innerHTML = GENRES.map(g => `
        <button type="button" class="cn-genre-chip ${g === activeGenre ? 'active' : ''}" data-genre="${g}">${g}</button>
      `).join('');
      genreBox.querySelectorAll('.cn-genre-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          activeGenre = btn.dataset.genre;
          paintGenres();
          paintTracks();
        });
      });
    }

    function paintTracks() {
      const q = keyword.trim().toLowerCase();
      const filtered = TRENDING_TRACKS.filter(t => {
        const matchGenre = activeGenre === 'Semua' || t.genre === activeGenre;
        const matchText = !q || t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || t.genre.toLowerCase().includes(q);
        return matchGenre && matchText;
      });

      if (!filtered.length) {
        listBox.innerHTML = `<div style="padding:14px;text-align:center;font-size:12px;color:#525252;">Lagu tidak ditemukan.</div>`;
        return;
      }

      listBox.innerHTML = filtered.map(t => `
        <div class="cn-track-row ${selectedId === t.id ? 'selected' : ''}" data-track-id="${t.id}">
          <div class="cn-track-info">
            <strong>${t.title}</strong>
            <span>${t.artist} · ${t.genre} (${t.duration})</span>
          </div>
          <div class="cn-track-actions">
            <button type="button" class="cn-track-play-btn" data-act="play">${playingTrackId === t.id ? '⏸ Jeda' : '▶ Putar'}</button>
            <button type="button" class="cn-track-use-btn" data-act="use">${selectedId === t.id ? 'Dipilih ✓' : 'Pakai'}</button>
          </div>
        </div>
      `).join('');

      listBox.querySelectorAll('.cn-track-row').forEach(row => {
        const track = TRENDING_TRACKS.find(x => x.id === row.dataset.trackId);
        const playBtn = row.querySelector('[data-act="play"]');
        const useBtn = row.querySelector('[data-act="use"]');

        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          togglePreview(track, playBtn);
        });

        useBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectedId = track.id;
          paintTracks();
          if (typeof onSelectTrack === 'function') onSelectTrack(track);
        });
      });
    }

    searchInput.addEventListener('input', (e) => {
      keyword = e.target.value;
      paintTracks();
    });

    paintGenres();
    paintTracks();
  }

  window.ConnectedMusicCatalog = {
    tracks: TRENDING_TRACKS,
    genres: GENRES,
    renderMusicPicker,
    stopPreview
  };
})();
