/* Spotify playlist discovery for Reels, Stories, and Notes.
   Spotify playback stays in its official embed. It is not exported or attached
   to user media; attached sounds come from the Connected licensed catalog or
   audio the uploader has rights to use. */
(() => {
  "use strict";

  const collections = [
    { id: "37i9dQZEVXbObFQZ3JLcXt", name: "Top 50 Indonesia", genre: "Pop · Indonesia", maker: "Spotify Charts", tags: "chart hits terbaru lokal" },
    { id: "37i9dQZEVXbMDoHDwVN2tF", name: "Top 50 Global", genre: "Pop · Global", maker: "Spotify Charts", tags: "chart dunia hits trending" },
    { id: "37i9dQZF1DX8vAahjzdXGC", name: "New Music Friday Indonesia", genre: "Rilisan baru · Indonesia", maker: "Spotify", tags: "rilisan baru pop rock indie" },
    { id: "37i9dQZF1DX9tPFwDMOaN1", name: "K-Pop ON!", genre: "K-Pop", maker: "Spotify", tags: "kpop korea hits" },
    { id: "37i9dQZF1DX4FcAKI5Nhzq", name: "K-Pop Rising", genre: "K-Pop", maker: "Spotify", tags: "kpop korea baru" },
    { id: "37i9dQZF1DX0XUsuxWHRQd", name: "RapCaviar", genre: "Hip-Hop · Rap", maker: "Spotify", tags: "rap hip hop" },
    { id: "37i9dQZF1DX10zKzsJ2jva", name: "¡Viva Latino!", genre: "Latin", maker: "Spotify", tags: "latin dance" },
    { id: "37i9dQZF1DX4dyzvuaRJ0n", name: "mint", genre: "Dance · Electronic", maker: "Spotify", tags: "dance electronic" },
    { id: "37i9dQZF1DX4WYpdgoIcn6", name: "Chill Hits", genre: "Chill · Pop", maker: "Spotify", tags: "chill pop santai" },
    { id: "37i9dQZF1DWXRqgorJj26U", name: "Rock Classics", genre: "Rock", maker: "Spotify", tags: "rock classics" },
    { id: "37i9dQZF1DWWQRwui0ExPn", name: "lofi beats", genre: "Lo-fi · Study", maker: "Spotify", tags: "lofi belajar fokus" },
    { id: "37i9dQZF1DX4sWSpwq3LiO", name: "Peaceful Piano", genre: "Piano · Instrumental", maker: "Spotify", tags: "piano instrumental tenang" },
    { id: "37i9dQZF1DWV7EzJMK2FUI", name: "Jazz in the Background", genre: "Jazz", maker: "Spotify", tags: "jazz background" },
    { id: "37i9dQZF1DX3SiCzCxMDOH", name: "Jazz for Study", genre: "Jazz · Study", maker: "Spotify", tags: "jazz belajar fokus" },
    { id: "37i9dQZF1DXcb6CQIjdqKy", name: "Top Christian & Gospel", genre: "Kristen · Global", maker: "Spotify", tags: "christian gospel" },
    { id: "37i9dQZF1DWVYgpMbMPJMz", name: "WorshipNow", genre: "Worship · Global", maker: "Spotify", tags: "worship praise" },
    { id: "37i9dQZF1DWVlWpJblBvap", name: "Worship Hits", genre: "Worship · Global", maker: "Spotify", tags: "worship hits" },
    { id: "37i9dQZF1DX8091X7wyurB", name: "Praise and Worship", genre: "Praise · Worship", maker: "Spotify", tags: "praise worship" },
    { id: "37i9dQZF1E4pU2qzJgVA15", name: "Christian Songs Music Radio", genre: "Rohani · Indonesia", maker: "Spotify", tags: "rohani indonesia" },
    { id: "1RKTgTQfrhmK0Rep9RA2L5", name: "Acoustic Rohani Indonesia", genre: "Rohani · Akustik", maker: "Firmantoko", tags: "rohani akustik indonesia" },
    { id: "1bPbn4mGUyY5JU9aYQU3nu", name: "Lagu Rohani Slow", genre: "Rohani · Indonesia", maker: "astrowj", tags: "rohani indonesia slow" },
    { id: "7dK7wsE7CnT47qz4xNff08", name: "English Christian Worship Songs", genre: "Worship · Inggris", maker: "glorialoh", tags: "worship english" },
    { id: "12KplC0PF8LZVGLLR49YD2", name: "Lagu Rohani Anak Kristen", genre: "Rohani · Anak", maker: "Spotify member", tags: "rohani anak" },
    { id: "37i9dQZF1DXcBWIGoYBM5M", name: "Today's Top Hits", genre: "Pop · Global", maker: "Spotify", tags: "pop hits trending global" }
  ];

  const icon = (name, text) => {
    const node = document.createElement(name);
    if (text) node.textContent = text;
    return node;
  };

  function pausePageMedia() {
    document.querySelectorAll("#videoFeed video, #videoFeed audio, .compose-preview video, .story-preview video, #soundPreviewPlayer, #noteAudioPreview, #storyAudioPreview, #storyPlaybackAudio")
      .forEach((media) => media.pause());
  }

  function init() {
    const anchors = [
      { selector: "#soundCatalog", label: "Spotify · Dengarkan playlist", detail: "Jelajahi chart dan playlist Spotify" },
      { selector: "#noteSoundSelect", label: "Spotify · Dengarkan playlist", detail: "Buka player Spotify" },
      { selector: "#storySoundSelect", label: "Spotify · Dengarkan playlist", detail: "Buka player Spotify" }
    ];
    const triggers = [];
    anchors.forEach((item) => {
      const target = document.querySelector(item.selector);
      if (!target || document.querySelector(`[data-reels-spotify-trigger="${item.selector.slice(1)}"]`)) return;
      const button = icon("button");
      button.type = "button";
      button.className = "reels-spotify-trigger";
      button.dataset.reelsSpotifyTrigger = item.selector.slice(1);
      button.setAttribute("aria-label", item.label);
      const mark = icon("span", "♫");
      mark.className = "reels-spotify-mark";
      mark.setAttribute("aria-hidden", "true");
      const copy = icon("span");
      const title = icon("strong", item.label);
      const detail = icon("small", item.detail);
      copy.append(title, detail);
      button.append(mark, copy);
      target.insertAdjacentElement("afterend", button);
      triggers.push(button);
    });
    if (!triggers.length) return;

    const overlay = icon("div");
    overlay.className = "reels-spotify-overlay";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "reelsSpotifyTitle");
    const panel = icon("section");
    panel.className = "reels-spotify-panel";
    const header = icon("header");
    header.className = "reels-spotify-header";
    const heading = icon("div");
    heading.append(icon("span", "♫ SPOTIFY PLAYLISTS"), icon("h2", "Dengarkan musik"));
    heading.querySelector("h2").id = "reelsSpotifyTitle";
    const close = icon("button", "×");
    close.type = "button";
    close.className = "reels-spotify-close";
    close.setAttribute("aria-label", "Tutup pemutar Spotify");
    header.append(heading, close);
    const search = icon("input");
    search.type = "search";
    search.className = "reels-spotify-search";
    search.placeholder = "Cari playlist, genre, atau suasana";
    search.setAttribute("aria-label", "Cari playlist Spotify");
    const body = icon("div");
    body.className = "reels-spotify-body";
    const list = icon("div");
    list.className = "reels-spotify-list";
    list.setAttribute("aria-label", "Daftar playlist Spotify");
    const player = icon("div");
    player.className = "reels-spotify-player";
    player.append(icon("span", "♫"), icon("strong", "Pilih playlist untuk mulai mendengarkan"), icon("small", "Pemutaran dilakukan melalui player resmi Spotify."));
    body.append(list, player);
    const note = icon("p", "Spotify di sini hanya untuk menjelajah dan mendengarkan. Untuk soundtrack yang menempel pada postingan, pilih Audio Connected atau audio yang hak pakainya kamu miliki.");
    note.className = "reels-spotify-note";
    panel.append(header, search, body, note);
    overlay.append(panel);
    document.body.append(overlay);

    let selectedId = "";
    let previousOverflow = "";
    let activeTrigger = null;
    function stopPlayer() {
      player.replaceChildren(icon("span", "♫"), icon("strong", "Pilih playlist untuk mulai mendengarkan"), icon("small", "Pemutaran dilakukan melalui player resmi Spotify."));
      selectedId = "";
    }
    function selectPlaylist(item) {
      selectedId = item.id;
      const iframe = icon("iframe");
      iframe.title = `Spotify playlist: ${item.name}`;
      iframe.src = `https://open.spotify.com/embed/playlist/${encodeURIComponent(item.id)}?theme=${document.body.classList.contains("dark") ? "0" : "1"}`;
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share";
      iframe.loading = "lazy";
      iframe.setAttribute("allowfullscreen", "");
      player.replaceChildren(iframe);
      list.querySelectorAll("[data-spotify-id]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.spotifyId === selectedId)));
    }
    function renderList() {
      const query = search.value.trim().toLocaleLowerCase("id");
      const matches = collections.filter((item) => `${item.name} ${item.genre} ${item.maker} ${item.tags}`.toLocaleLowerCase("id").includes(query));
      list.replaceChildren();
      if (!matches.length) {
        list.append(icon("p", "Playlist tidak ditemukan. Coba kata kunci lain."));
        return;
      }
      matches.forEach((item) => {
        const button = icon("button");
        button.type = "button";
        button.className = "reels-spotify-item";
        button.dataset.spotifyId = item.id;
        button.setAttribute("aria-pressed", String(item.id === selectedId));
        button.append(icon("span", "♫"));
        const copy = icon("span");
        copy.append(icon("strong", item.name), icon("small", `${item.genre} · ${item.maker}`));
        button.append(copy, icon("span", "▶"));
        button.addEventListener("click", () => selectPlaylist(item));
        list.append(button);
      });
    }
    function closeCatalog() {
      overlay.hidden = true;
      stopPlayer();
      document.body.style.overflow = previousOverflow;
      activeTrigger?.focus({ preventScroll: true });
    }
    triggers.forEach((button) => button.addEventListener("click", () => {
      pausePageMedia();
      activeTrigger = button;
      previousOverflow = document.body.style.overflow;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      search.value = "";
      renderList();
      search.focus({ preventScroll: true });
    }));
    search.addEventListener("input", renderList);
    close.addEventListener("click", closeCatalog);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) closeCatalog(); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !overlay.hidden) closeCatalog(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && !overlay.hidden) closeCatalog(); });
    window.addEventListener("pagehide", stopPlayer);
    renderList();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
