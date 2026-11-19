import { getApps, initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

(() => {
  const firebaseConfig = {
    apiKey: "AIzaSyDH4Gdhb1ICZ-vne842Gn5Xp-m0ZHOMkgw",
    authDomain: "academy-fjis.firebaseapp.com",
    projectId: "academy-fjis",
    storageBucket: "academy-fjis.firebasestorage.app",
    messagingSenderId: "176549388983",
    appId: "1:176549388983:web:e4145fe81c0d1d01b7a332",
    measurementId: "G-Y10GNJ9LNM"
  };
  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const body = document.body;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const pages = $$('[data-kd-page]');
  const validRoutes = new Set(pages.map(page => page.dataset.kdPage));

  function showRoute(route, updateHistory = false) {
    const selected = validRoutes.has(route) ? route : "home";
    pages.forEach(page => {
      const active = page.dataset.kdPage === selected;
      page.hidden = !active;
      page.setAttribute("aria-hidden", String(!active));
    });
    $$('[data-kd-route]').forEach(link => {
      const active = link.dataset.kdRoute === selected;
      if (link.matches("a")) {
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      }
    });
    if (updateHistory) history.replaceState(null, "", `${location.pathname}${location.search}#${selected}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", event => {
    const routeLink = event.target.closest("[data-kd-route]");
    if (routeLink) {
      event.preventDefault();
      const route = routeLink.dataset.kdRoute || "home";
      showRoute(route, true);
      const sidebar = $("#kedinasanSidebar"), backdrop = $("[data-kd-backdrop]"), toggle = $(".kd-side-toggle");
      sidebar?.classList.remove("open");
      backdrop?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      return;
    }
  });

  showRoute(decodeURIComponent(location.hash.slice(1) || "home"));
  window.addEventListener("hashchange", () => showRoute(decodeURIComponent(location.hash.slice(1) || "home")));

  const search = $("#kdSchoolSearch"), schoolCards = $$(".kd-school-card"), emptyState = $("#kdSchoolEmpty");
  search?.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase("id-ID");
    let visible = 0;
    schoolCards.forEach(card => {
      const match = !query || `${card.dataset.school || ""} ${card.textContent}`.toLocaleLowerCase("id-ID").includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    if (emptyState) emptyState.hidden = visible > 0;
  });
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      const input = $("#kdSchoolSearch");
      if (input) { event.preventDefault(); showRoute("schools", true); setTimeout(() => input.focus(), 0); }
    }
  });

  const themeButton = $(`[data-kd-theme-toggle]`);
  function setTheme(theme, persist = false) {
    const dark = theme === "dark";
    body.classList.toggle("fjis-dark", dark);
    if (themeButton) {
      themeButton.innerHTML = dark ? '☀ <span>Mode terang</span>' : '☾ <span>Mode gelap</span>';
      themeButton.setAttribute("aria-label", dark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
    }
    if (persist) localStorage.setItem("fjis-theme", dark ? "dark" : "light");
  }
  const savedTheme = localStorage.getItem("fjis-theme");
  setTheme(savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeButton?.addEventListener("click", () => setTheme(body.classList.contains("fjis-dark") ? "light" : "dark", true));

  $$('[data-kd-check]').forEach(input => {
    const key = `connected-kedinasan-check-${input.dataset.kdCheck}`;
    input.checked = localStorage.getItem(key) === "1";
    input.addEventListener("change", () => localStorage.setItem(key, input.checked ? "1" : "0"));
  });

  function setProfile(profile = {}) {
    const name = profile.name || profile.displayName || profile.username || "Profil saya";
    const username = profile.username ? `@${profile.username}` : (profile.email || "Akun pelajar");
    $$('[data-kd-name]').forEach(node => node.textContent = name);
    $$('[data-kd-username]').forEach(node => node.textContent = username);
    const initial = [...name.trim()][0]?.toLocaleUpperCase("id-ID") || "U";
    $$('[data-kd-initial]').forEach(node => node.textContent = initial);
    const avatarUrl = profile.avatarUrl || profile.photoURL || "";
    $$('[data-kd-avatar]').forEach(img => {
      if (!avatarUrl) { img.removeAttribute("src"); img.hidden = true; return; }
      img.hidden = false;
      img.src = avatarUrl;
      img.onerror = () => { img.hidden = true; };
    });
  }

  onAuthStateChanged(auth, async user => {
    if (!user) { setProfile({ name: "Profil saya", username: "Masuk untuk sinkron profil" }); return; }
    setProfile({ name: user.displayName || (user.email || "Pelajar").split("@")[0], email: user.email, photoURL: user.photoURL });
    try {
      const snapshot = await getDoc(doc(db, "userDirectory", user.uid));
      if (snapshot.exists()) setProfile({ ...user, ...snapshot.data() });
    } catch (error) {
      console.warn("Profil Kedinasan: gagal memuat foto profil dari userDirectory.", error.code || error);
    }
  });
})();
