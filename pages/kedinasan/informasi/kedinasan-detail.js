document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("kedinasanList");
  const search = document.getElementById("searchInput");
  const searchAlias = document.getElementById("searchKedinasan");
  const detail = document.getElementById("kedinasanDetail");
  const listPanel = document.getElementById("kedinasanDirectory");
  const data = Array.isArray(window.DATA_KEDINASAN) ? window.DATA_KEDINASAN : (typeof DATA_KEDINASAN !== "undefined" ? DATA_KEDINASAN : []);
  if (!list || !detail || !listPanel) return;

  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const getItem = id => data.find(item => item.id === id);
  const query = new URLSearchParams(location.search);
  const currentId = () => new URLSearchParams(location.search).get("sekolah");
  const currentTab = () => new URLSearchParams(location.search).get("tab") || "ringkasan";
  const detailUrl = (id, tab="ringkasan") => `?sekolah=${encodeURIComponent(id)}&tab=${encodeURIComponent(tab)}`;

  function renderList(keyword="") {
    const q = keyword.trim().toLocaleLowerCase("id-ID");
    const rows = data.filter(item => `${item.nama} ${item.singkatan} ${item.bidang} ${item.instansi} ${item.deskripsi}`.toLocaleLowerCase("id-ID").includes(q));
    if (!rows.length) {
      list.innerHTML = '<div class="kd-empty"><span>⌕</span><b>Sekolah belum ditemukan</b><small>Coba nama kampus, singkatan, atau bidang lain.</small></div>';
      return;
    }
    list.innerHTML = rows.map(item => `<a class="kd-school-card" href="${detailUrl(item.id)}" aria-label="Lihat informasi ${esc(item.nama)}">
      <span class="kd-school-icon" aria-hidden="true">${esc(item.icon || "🏫")}</span><span class="kd-school-copy"><small>${esc(item.bidang || item.kategori || "Sekolah Kedinasan")}</small><b>${esc(item.singkatan || item.nama)}</b><span>${esc(item.nama)}</span><em>${esc(item.instansi || item.kementerian || "Instansi pemerintah")}</em></span><span class="kd-school-arrow" aria-hidden="true">→</span>
    </a>`).join("");
  }

  function renderDetail() {
    const id = currentId();
    const item = getItem(id);
    const guide = typeof KEDINASAN_GUIDES !== "undefined" ? KEDINASAN_GUIDES[id] : null;
    listPanel.hidden = Boolean(id && item);
    detail.hidden = !(id && item);
    if (!id || !item) {
      if (id) history.replaceState({}, "", location.pathname);
      return;
    }
    const tab = ["ringkasan","alur","syarat","strategi"].includes(currentTab()) ? currentTab() : "ringkasan";
    const tabs = [["ringkasan","Ringkasan"],["alur","Alur seleksi"],["syarat","Syarat awal"],["strategi","Strategi"]];
    const sourceCards = (guide?.sumber || [{label:"Situs resmi",url:item.website}]).map(source => `<a class="kd-source-card" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer"><span>SUMBER RESMI</span><b>${esc(source.label)}</b><em>Buka ↗</em></a>`).join("");
    let content = "";
    if (tab === "ringkasan") content = `<div class="kd-detail-grid"><article class="kd-detail-card kd-detail-main"><span class="kd-kicker">PROFIL & BIDANG</span><h2>${esc(item.singkatan || item.nama)}</h2><p>${esc(guide?.pengantar || item.detail || item.deskripsi)}</p><h3>Ruang belajar dan kompetensi</h3><div class="kd-topic-grid">${(guide?.fokus || [item.minat || item.bidang]).map((topic,i)=>`<div><span>0${i+1}</span><b>${esc(topic)}</b></div>`).join("")}</div></article><aside class="kd-detail-card kd-fact-card"><span class="kd-kicker">KARTU INFORMASI</span><dl><div><dt>Bidang</dt><dd>${esc(item.bidang || "Kedinasan")}</dd></div><div><dt>Instansi pembina</dt><dd>${esc(item.instansi || item.kementerian || "Cek situs resmi")}</dd></div><div><dt>Jalur dan periode</dt><dd>Ikuti pengumuman terbaru</dd></div><div><dt>Seleksi</dt><dd>Administrasi + tahap yang ditentukan instansi</dd></div></dl><a class="kd-official" href="${esc(item.website)}" target="_blank" rel="noopener noreferrer">Kunjungi portal utama ↗</a></aside></div><section class="kd-detail-card kd-source-section"><div class="kd-source-heading"><div><span class="kd-kicker">RUJUKAN PRIMER</span><h3>Mulai dari sumber resminya</h3></div><span class="kd-source-count">${(guide?.sumber || []).length || 1} tautan</span></div><div class="kd-source-grid">${sourceCards}</div></section>`;
    if (tab === "alur") content = `<article class="kd-detail-card"><span class="kd-kicker">PETA SELEKSI</span><h2>Alur penerimaan ${esc(item.singkatan || item.nama)}</h2><p class="kd-muted">Ringkasan ini membantu kamu menyiapkan langkah. Jadwal, urutan, dan metode resmi ditentukan panitia instansi.</p><ol class="kd-steps">${(guide?.alur || []).map((text,i)=>`<li><b>${String(i+1).padStart(2,"0")}</b><span>${esc(text)}</span></li>`).join("")}</ol><div class="kd-alert"><b>Catatan penting</b>Jangan menyamakan alur antar sekolah. Cek perubahan pengumuman, lokasi, tata tertib, serta hasil di kanal resmi.</div><div class="kd-source-grid">${sourceCards}</div></article>`;
    if (tab === "syarat") content = `<article class="kd-detail-card"><span class="kd-kicker">PERSIAPAN DOKUMEN</span><h2>Checklist awal pendaftaran</h2><p class="kd-muted">Checklist ini bisa kamu tandai. Syarat umur, nilai, kesehatan, wilayah, dan format dokumen hanya sah jika tercantum dalam pengumuman penerimaan terbaru.</p><div class="kd-checks">${(guide?.dokumen || ["Identitas","Ijazah/SKL","Pasfoto","Berkas sesuai pengumuman resmi"]).map((text,i)=>`<label><input type="checkbox" data-check="${item.id}-doc-${i}"><span><b>${String(i+1).padStart(2,"0")} · Periksa</b><small>${esc(text)}</small></span></label>`).join("")}</div><div class="kd-alert"><b>Jangan pakai syarat lama.</b> Ketentuan peserta, nilai, umur, tinggi badan, kesehatan, berkas, biaya, dan masa sanggah dapat berubah tiap periode.</div><div class="kd-source-grid">${sourceCards}</div></article>`;
    if (tab === "strategi") content = `<article class="kd-detail-card"><span class="kd-kicker">RENCANA BELAJAR</span><h2>Strategi khusus bidang ${esc(item.bidang || "kedinasan")}</h2><p class="kd-muted">Gunakan materi seleksi resmi sebagai prioritas. Rencana ini adalah cara belajar, bukan kisi-kisi atau jaminan kelulusan.</p><div class="kd-advice-grid">${(guide?.strategi || item.fokus || []).map((text,index)=>`<div><span>0${index+1}</span><p>${esc(text)}</p></div>`).join("")}</div><div class="kd-study-rhythm"><b>Ritme mingguan yang realistis</b><div><span>3×</span><p>Latihan materi prioritas dalam sesi pendek dan fokus.</p></div><div><span>1×</span><p>Simulasi dengan timer, lalu telaah setiap jawaban yang salah.</p></div><div><span>1×</span><p>Evaluasi progres, kesehatan, dan rencana pekan berikutnya.</p></div></div><a class="kd-official" href="../tryout/tryout.html">Mulai tryout Kedinasan →</a><div class="kd-source-grid">${sourceCards}</div></article>`;
    detail.innerHTML = `<a class="kd-back" href="?">← Semua sekolah</a><section class="kd-detail-hero"><span class="kd-school-icon">${esc(item.icon || "🏫")}</span><div><span class="kd-kicker">${esc(item.bidang || "SEKOLAH KEDINASAN")}</span><h1>${esc(item.singkatan || item.nama)}</h1><p>${esc(item.nama)} · ${esc(item.instansi || item.kementerian || "")}</p></div><span class="kd-hero-index">CONNECTED<br>GUIDE</span></section><nav class="kd-tabs" aria-label="Informasi sekolah">${tabs.map(([key,label])=>`<a class="${tab===key?"active":""}" href="${detailUrl(item.id,key)}" data-tab="${key}">${label}</a>`).join("")}</nav>${content}<p class="kd-source-note">Konten dirangkum dari portal resmi. Ketentuan final hanya mengikuti pengumuman resmi yang paling baru.</p>`;
    detail.querySelectorAll("[data-check]").forEach(input => {
      const key = `connected-kedinasan-${input.dataset.check}`;
      input.checked = localStorage.getItem(key) === "1";
      input.addEventListener("change", () => localStorage.setItem(key, input.checked ? "1" : "0"));
    });
    window.scrollTo({top:0,behavior:"smooth"});
  }

  renderList();
  if (search) search.addEventListener("input", () => renderList(search.value));
  if (searchAlias && searchAlias !== search) searchAlias.addEventListener("input", () => renderList(searchAlias.value));
  window.addEventListener("popstate", () => { renderDetail(); renderList(search?.value || ""); });
  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-tab]");
    if (!link) return;
    event.preventDefault(); history.pushState({}, "", link.href); renderDetail();
  });
  renderDetail();
});

/* Sambungkan foto profil dari sesi Firebase dan direktori profil jika diizinkan Rules. */
import("https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js").then(async appSdk => {
  const [authSdk, dbSdk] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js")
  ]);
  const config = {apiKey:"AIzaSyDH4Gdhb1ICZ-vne842Gn5Xp-m0ZHOMkgw",authDomain:"academy-fjis.firebaseapp.com",projectId:"academy-fjis",storageBucket:"academy-fjis.firebasestorage.app",messagingSenderId:"176549388983",appId:"1:176549388983:web:e4145fe81c0d1d01b7a332",measurementId:"G-Y10GNJ9LNM"};
  const app = appSdk.getApps().length ? appSdk.getApps()[0] : appSdk.initializeApp(config);
  const auth = authSdk.getAuth(app), db = dbSdk.getFirestore(app);
  authSdk.onAuthStateChanged(auth, async user => {
    const nameNode = document.querySelector("[data-profile-name]"), userNode = document.querySelector("[data-profile-user]"), image = document.querySelector("[data-profile-image]"), initial = document.querySelector("[data-profile-initial]");
    if (!nameNode) return;
    let profile = {name:user?.displayName || user?.email?.split("@")[0] || "Profil saya", username:user?.email || "Connected", photo:user?.photoURL || ""};
    if (user) {
      try {
        const snap = await dbSdk.getDoc(dbSdk.doc(db,"userDirectory",user.uid));
        if (snap.exists()) {
          const value = snap.data();
          profile = {...profile,name:value.displayName || value.name || value.fullName || value.username || profile.name,username:value.username ? `@${value.username}` : profile.username,photo:value.avatarUrl || value.photoURL || value.photoUrl || value.profileImage || profile.photo};
        }
      } catch (error) { console.info("Profil memakai data sesi Firebase; userDirectory tidak dapat dibaca.",error.code || "read-denied"); }
    }
    nameNode.textContent = profile.name;
    if (userNode) userNode.textContent = user ? profile.username : "Masuk untuk sinkron profil";
    if (initial) initial.textContent = [...profile.name][0]?.toLocaleUpperCase("id-ID") || "U";
    if (image) { if (profile.photo) { image.src = profile.photo; image.hidden = false; image.onerror = () => { image.hidden = true; }; } else { image.removeAttribute("src"); image.hidden = true; } }
  });
}).catch(error => console.info("Profil Firebase tidak tersedia; halaman tetap dapat digunakan.",error));

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const key = "fjis-theme";
  const button = document.querySelector("[data-theme-toggle]");
  const apply = mode => {
    const dark = mode === "dark";
    document.body.classList.toggle("fjis-dark", dark);
    if (button) { button.textContent = dark ? "☀️" : "🌙"; button.setAttribute("aria-label", dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"); }
  };
  apply(localStorage.getItem(key) || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  button?.addEventListener("click", () => { const mode = document.body.classList.contains("fjis-dark") ? "light" : "dark"; localStorage.setItem(key,mode); apply(mode); });
});
