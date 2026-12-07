/* ============================================================
   EXPLORE ALGERIA — Interactions & motion
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Shared header / footer ---------------- */
  const NAV = [
    { label: "Accueil", href: "index.html", key: "home" },
    { label: "Destinations", href: "destinations.html", key: "destinations" },
    { label: "Régions", href: "regions.html", key: "regions" },
    { label: "Itinéraires", href: "itineraire.html", key: "itineraire" },
    { label: "Conseils", href: "conseils.html", key: "conseils" },
    { label: "À propos", href: "a-propos.html", key: "apropos" }
  ];

  const brandSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18 8 8l4 6 3-4 7 8"/><circle cx="17" cy="6" r="2"/></svg>`;

  function buildHeader() {
    const host = $("#site-header");
    if (!host) return;
    const page = document.body.dataset.page || "";
    const links = NAV.map(item =>
      `<li><a href="${item.href}" class="${page === item.key ? "active" : ""}">${item.label}</a></li>`
    ).join("");
    host.innerHTML = `
      <header class="site-header" id="top">
        <div class="nav-wrap">
          <a href="index.html" class="brand" aria-label="Explore Algeria, accueil">
            <span class="brand-mark">${brandSVG}</span>
            <span>Explore <span class="accent">Algeria</span></span>
          </a>
          <ul class="nav-links">${links}
            <li><a href="contact.html" class="nav-cta ${page === "contact" ? "active" : ""}">Contact</a></li>
          </ul>
          <button class="menu-toggle" aria-label="Ouvrir le menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>`;
  }

  function buildFooter() {
    const host = $("#site-footer");
    if (!host) return;
    const year = new Date().getFullYear();
    host.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand">
                <span class="brand-mark">${brandSVG}</span>
                <span>Explore <span class="accent">Algeria</span></span>
              </a>
              <p>De la Méditerranée au Sahara, découvrir l'Algérie autrement. Un guide de découverte simple, visuel et accessible.</p>
              <div class="socials">
                <a href="https://www.ont.dz/fr/" target="_blank" rel="noopener" aria-label="ONT">◎</a>
                <a href="https://visitalgeria.dz/fr/map" target="_blank" rel="noopener" aria-label="Visit Algeria">✦</a>
                <a href="https://www.mta.gov.dz/" target="_blank" rel="noopener" aria-label="Ministère du Tourisme">◈</a>
              </div>
            </div>
            <div class="footer-col">
              <h5>Découvrir</h5>
              <ul>
                <li><a href="destinations.html">Destinations</a></li>
                <li><a href="regions.html">Régions</a></li>
                <li><a href="itineraire.html">Itinéraires</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h5>Préparer</h5>
              <ul>
                <li><a href="conseils.html">Conseils pratiques</a></li>
                <li><a href="contact.html">Contact</a></li>
                <li><a href="a-propos.html">À propos</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h5>Sources utiles</h5>
              <ul>
                <li><a href="https://www.ont.dz/fr/" target="_blank" rel="noopener">Office National du Tourisme</a></li>
                <li><a href="https://visitalgeria.dz/fr/map" target="_blank" rel="noopener">Visit Algeria</a></li>
                <li><a href="https://www.mta.gov.dz/" target="_blank" rel="noopener">Ministère du Tourisme</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${year} Explore Algeria — Projet pédagogique, contenu indicatif.</span>
            <span>Les informations pratiques doivent être vérifiées avant le départ.</span>
          </div>
        </div>
      </footer>`;
  }

  buildHeader();
  buildFooter();

  /* ---------------- Navigation & scroll ---------------- */
  function initNav() {
    const toggle = $(".menu-toggle");
    const links = $(".nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = document.body.classList.toggle("menu-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      });
      $$("a", links).forEach(a => a.addEventListener("click", () => {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      }));
    }

    const header = $(".site-header");
    const progress = $("#progress");
    const hero = $(".home-hero, .page-hero, .detail-hero");
    const onScroll = () => {
      const y = window.scrollY;
      // Keep the inverted (light) header while the hero is still behind the
      // navbar, then restore the normal dark-on-glass header once it has passed.
      const navHeight = header ? header.offsetHeight : 70;
      const solid = hero ? hero.getBoundingClientRect().bottom <= navHeight : y > 30;
      if (header) header.classList.toggle("scrolled", solid);
      if (progress) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }
  initNav();

  /* ---------------- Motion ---------------- */
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger || reduceMotion) return;
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    // Staggered entrances
    $$("[data-reveal-group]").forEach(group => {
      const items = $$("[data-reveal-item]", group);
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0,
        y: 48,
        rotationX: 6,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform",
        scrollTrigger: { trigger: group, start: "top 82%", once: true }
      });
    });

    // Single reveals
    $$(".reveal:not([data-reveal-item])").forEach(el => {
      gsap.from(el, {
        opacity: 0,
        y: 34,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    // Parallax backgrounds
    $$(".hero-bg, .detail-bg").forEach(bg => {
      gsap.fromTo(bg,
        { yPercent: -5, scale: 1.12 },
        {
          yPercent: 5,
          scale: 1.12,
          ease: "none",
          scrollTrigger: { trigger: bg.parentElement, start: "top top", end: "bottom top", scrub: true }
        }
      );
    });

    // Floating ambient orbs
    $$(".orb").forEach((orb, i) => {
      gsap.to(orb, {
        y: i % 2 === 0 ? 60 : -50,
        x: i % 2 === 0 ? 30 : -25,
        duration: 9 + i,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
      });
    });

    // Gentle float on the glass search panel
    const panel = $(".qs-wrap");
    if (panel) {
      gsap.to(panel, {
        y: -12,
        duration: 4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
      });
    }
  }
  window.addEventListener("load", initMotion);

  /* ---------------- 3D tilt on cards ---------------- */
  function initTilt() {
    if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
    $$("[data-tilt]").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--ry", ((px - 0.5) * 8).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - py) * 8).toFixed(2) + "deg");
      });
      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    });
  }
  initTilt();

  /* ---------------- Destination filtering ---------------- */
  function initFilters() {
    const grid = $("#destination-grid");
    if (!grid) return;
    const cards = $$(".card[data-region][data-type][data-duration]", grid);
    const chips = $$(".filter-chip");
    const noResults = $("#no-results");
    const state = { region: "all", type: "all", duration: "all" };

    // Pre-select from URL params (coming from the hero quick search)
    const params = new URLSearchParams(location.search);
    ["region", "type", "duration"].forEach(key => {
      const val = params.get(key);
      if (val) state[key] = val;
    });

    function apply() {
      let shown = 0;
      cards.forEach(card => {
        const ok =
          (state.region === "all" || card.dataset.region === state.region) &&
          (state.type === "all" || card.dataset.type === state.type) &&
          (state.duration === "all" || card.dataset.duration === state.duration);
        card.classList.toggle("is-hidden", !ok);
        if (ok) shown++;
      });
      chips.forEach(chip => {
        if (!chip.dataset.group) return;
        chip.classList.toggle("active", chip.dataset.value === state[chip.dataset.group]);
      });
      if (noResults) noResults.style.display = shown ? "none" : "block";
    }

    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        const group = chip.dataset.group;
        if (!group) return;
        state[group] = chip.dataset.value;
        apply();
      });
    });

    apply();
  }
  initFilters();

  /* ---------------- Home quick search ---------------- */
  function initQuickSearch() {
    const form = $("#quick-search-form");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(form);
      const params = new URLSearchParams();
      ["region", "type", "duration"].forEach(k => {
        const v = data.get(k);
        if (v && v !== "all") params.set(k, v);
      });
      const list = window.DESTINATIONS || [];
      const matches = list.filter(d =>
        (!params.get("region") || d.region === params.get("region")) &&
        (!params.get("type") || d.typeKey === params.get("type")) &&
        (!params.get("duration") || d.durationKey === params.get("duration"))
      );
      const result = $("#quick-result");
      if (result) {
        result.textContent = matches.length
          ? `${matches.length} idée${matches.length > 1 ? "s" : ""} de voyage trouvée${matches.length > 1 ? "s" : ""} — ouverture des résultats…`
          : "Aucune fiche ne correspond, essayez d'élargir vos critères.";
      }
      if (matches.length) {
        setTimeout(() => {
          location.href = "destinations.html" + (params.toString() ? "?" + params.toString() : "");
        }, 650);
      }
    });
  }
  initQuickSearch();

  /* ---------------- Destination detail page ---------------- */
  function initDetail() {
    const root = $("#detail-root");
    if (!root) return;
    const params = new URLSearchParams(location.search);
    const id = params.get("id") || "alger";
    const d = (window.DESTINATIONS || []).find(x => x.id === id) || (window.DESTINATIONS || [])[0];
    if (!d) return;

    const set = (sel, value) => { const el = $(sel, root); if (el) el.textContent = value; };

    const bg = $(".detail-bg", root);
    if (bg) bg.style.backgroundImage = `url('${d.image}')`;

    set("#detail-name", d.name);
    set("#detail-tagline", d.tagline);
    set("#detail-region", d.region);
    set("#detail-type", d.type);
    set("#detail-duration", d.duration);
    set("#detail-map", d.map);
    set("#detail-intro", d.intro);
    set("#detail-when", d.when);
    set("#detail-how", d.how);
    set("#detail-tip", d.tip);
    set("#detail-verified", d.verified);

    const highlights = $("#detail-highlights", root);
    if (highlights) highlights.innerHTML = d.highlights.map(x => `<li>${x}</li>`).join("");

    const sources = $("#detail-sources", root);
    if (sources) {
      sources.innerHTML = (window.OFFICIAL_SOURCES || []).map(s =>
        `<a class="source-link" href="${s.url}" target="_blank" rel="noopener"><span>↗</span> ${s.label}</a>`
      ).join("");
    }
    document.title = `${d.name} — Explore Algeria`;

    // Related destinations
    const related = $("#related-grid", root);
    if (related) {
      const others = (window.DESTINATIONS || []).filter(x => x.id !== d.id).slice(0, 3);
      related.innerHTML = others.map(o => `
        <a class="card" href="destination.html?id=${o.id}" data-tilt>
          <div class="card-media"><img src="${o.image}" alt="Photo de ${o.name}" loading="lazy"></div>
          <div class="card-body">
            <div class="meta">${o.region} · ${o.type}</div>
            <h3>${o.name}</h3>
            <p>${o.tagline}</p>
            <span class="card-link">Découvrir <span>→</span></span>
          </div>
        </a>`).join("");
      initTilt();
    }
  }
  initDetail();

  /* ---------------- Contact form (frontend demo) ---------------- */
  function initContact() {
    const form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const success = $(".form-success", form.parentElement);
      if (success) success.style.display = "block";
      form.reset();
    });
  }
  initContact();
})();
