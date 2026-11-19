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
    listPanel.hidden = Boolean(id && item);
    detail.hidden = !(id && item);
    if (!id || !item) {
      if (id) history.replaceState({}, "", location.pathname);
      return;
    }
    const tab = ["ringkasan","alur","syarat","strategi"].includes(currentTab()) ? currentTab() : "ringkasan";
    const tabs = [["ringkasan","Ringkasan"],["alur","Alur seleksi"],["syarat","Syarat awal"],["strategi","Strategi"]];
    let content = "";
    if (tab === "ringkasan") content = `<div class="kd-detail-grid"><article class="kd-detail-card kd-detail-main"><span class="kd-kicker">MENGENAL SEKOLAH</span><h2>Tentang ${esc(item.singkatan || item.nama)}</h2><p>${esc(item.detail || item.deskripsi)}</p><h3>Bidang yang dipelajari</h3><p>${esc(item.minat || item.bidang || item.deskripsi)}</p></article><aside class="kd-detail-card"><span class="kd-kicker">INFORMASI</span><dl><div><dt>Bidang</dt><dd>${esc(item.bidang || "Kedinasan")}</dd></div><div><dt>Instansi</dt><dd>${esc(item.instansi || item.kementerian || "Lihat portal resmi")}</dd></div><div><dt>Jadwal dan formasi</dt><dd>Ikuti pengumuman terbaru</dd></div></dl><a class="kd-official" href="${esc(item.website)}" target="_blank" rel="noopener noreferrer">Buka situs resmi ↗</a></aside></div>`;
    if (tab === "alur") content = `<article class="kd-detail-card"><span class="kd-kicker">PETA PROSES</span><h2>Alur seleksi</h2><p class="kd-muted">Urutan ini hanya gambaran persiapan. Tahapan aktual mengikuti pengumuman resmi ${esc(item.singkatan || item.nama)}.</p><ol class="kd-steps"><li><b>Teliti pengumuman terbaru</b><span>Pastikan program, kuota, jadwal, syarat, serta cara mendaftar cocok dengan periode berjalan.</span></li><li><b>Lengkapi pendaftaran dan dokumen</b><span>Gunakan data yang sama dengan dokumen kependudukan dan simpan bukti pendaftaran.</span></li><li><b>Ikuti seleksi yang dijadwalkan</b><span>Seleksi dapat mencakup SKD dan tahapan khusus instansi. Cek lokasi, aturan, dan kelengkapan sebelum hadir.</span></li><li><b>Pantau hasil melalui kanal resmi</b><span>Periksa pengumuman lanjutan, masa sanggah bila tersedia, dan instruksi registrasi.</span></li></ol><a class="kd-official" href="${esc(item.portal || item.website)}" target="_blank" rel="noopener noreferrer">Cek alur resmi ↗</a></article>`;
    if (tab === "syarat") content = `<article class="kd-detail-card"><span class="kd-kicker">CHECKLIST AWAL</span><h2>Persiapan syarat dan dokumen</h2><p class="kd-muted">Checklist ini untuk menata persiapan, bukan pengganti ketentuan penerimaan resmi.</p><div class="kd-checks">${[["identity","Identitas","Cocokkan NIK, nama, dan data lahir dengan dokumen resmi."],["education","Pendidikan","Siapkan rapor, ijazah atau SKL sesuai pengumuman."],["contact","Kontak","Pastikan email dan nomor ponsel tetap aktif."],["health","Kesehatan","Baca ketentuan pemeriksaan kesehatan atau fisik instansi."],["announcement","Pengumuman","Simpan pedoman resmi dan catat jadwal serta berkas yang diminta."]].map(([key,title,desc])=>`<label><input type="checkbox" data-check="${item.id}-${key}"><span><b>${title}</b><small>${desc}</small></span></label>`).join("")}</div><div class="kd-alert"><b>Ketentuan tiap sekolah berbeda.</b> Umur, nilai, tinggi badan, kesehatan, domisili, dokumen, dan biaya wajib dicek pada pengumuman resmi.</div><a class="kd-official" href="${esc(item.website)}" target="_blank" rel="noopener noreferrer">Baca persyaratan resmi ↗</a></article>`;
    if (tab === "strategi") content = `<article class="kd-detail-card"><span class="kd-kicker">RENCANA BELAJAR</span><h2>Strategi persiapan</h2><p class="kd-muted">Fokuskan latihan pada kebutuhan seleksi yang benar-benar diumumkan instansi.</p><div class="kd-advice-grid">${(item.fokus || []).map((text,index)=>`<div><span>0${index+1}</span><p>${esc(text)}</p></div>`).join("")}<div><span>04</span><p>Catat hasil latihan, evaluasi kesalahan, lalu ulangi materi yang masih lemah.</p></div></div><a class="kd-official" href="../tryout/tryout.html">Buka tryout Kedinasan →</a></article>`;
    detail.innerHTML = `<a class="kd-back" href="?">← Daftar sekolah</a><section class="kd-detail-hero"><span class="kd-school-icon">${esc(item.icon || "🏫")}</span><div><span class="kd-kicker">${esc(item.bidang || "SEKOLAH KEDINASAN")}</span><h1>${esc(item.singkatan || item.nama)}</h1><p>${esc(item.nama)} · ${esc(item.instansi || item.kementerian || "")}</p></div></section><nav class="kd-tabs" aria-label="Informasi sekolah">${tabs.map(([key,label])=>`<a class="${tab===key?"active":""}" href="${detailUrl(item.id,key)}" data-tab="${key}">${label}</a>`).join("")}</nav>${content}<p class="kd-source-note">Jadwal, formasi, biaya, program, dan persyaratan dapat berubah. Informasi resmi instansi menjadi acuan utama.</p>`;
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
