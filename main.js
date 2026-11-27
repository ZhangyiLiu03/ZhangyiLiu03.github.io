/* ==========================================================================
   Academic homepage — renderer
   Reads window.SITE (from data.js) and builds the page. You normally don't
   need to edit this file; change data.js instead.
   ========================================================================== */
(function () {
  "use strict";

  const S = window.SITE || {};
  const META = S.meta || {};
  const P = S.profile || {};
  const root = document.documentElement;

  /* ------------------------------------------------------------ Helpers */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nonEmpty = (x) => (Array.isArray(x) ? x.length > 0 : !!x);
  const ext = (url) => (/^https?:\/\//i.test(url) ? ' target="_blank" rel="noopener"' : "");

  const ICONS = {
    email: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/>',
    scholar: '<path d="M22 9 12 4 2 9l10 5 10-5Z"/><path d="M6 11v5c2.5 2.3 9.5 2.3 12 0v-5"/><path d="M22 9v5.5"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    twitter: '<path d="M4 4h4.5L20 20h-4.5Z"/><path d="M19.5 4 13.3 11M4.5 20l6.2-7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    orcid: '<circle cx="12" cy="12" r="10"/><path d="M8.5 10.5v6M8.5 7.6v.01M11.5 10.5h2a3 3 0 0 1 0 6h-2Z"/>',
    cv: '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z"/><path d="M14 2.5V8h5.5M8.5 13h7M8.5 17h4.5"/>',
    location: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>',
  };
  const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.link}</svg>`;

  const LINK_LABELS = {
    pdf: "PDF", arxiv: "arXiv", code: "Code", project: "Project", website: "Website",
    slides: "Slides", video: "Video", poster: "Poster", blog: "Blog", data: "Data",
    dataset: "Dataset", demo: "Demo", doi: "DOI", openreview: "OpenReview", talk: "Talk",
  };
  const pills = (links) =>
    Object.entries(links || {})
      .filter(([, url]) => url)
      .map(([k, url]) => `<a href="${esc(url)}"${ext(url)}>${esc(LINK_LABELS[k.toLowerCase()] || k)}</a>`)
      .join("");

  const initials = (P.name || "?")
    .split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  /* ----------------------------------------------------- Head / meta */
  if (META.accent) root.style.setProperty("--accent-base", META.accent);
  document.title = META.title || P.name || "Homepage";
  const desc = document.querySelector('meta[name="description"]');
  if (desc && META.description) desc.setAttribute("content", META.description);
  {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${META.accent || "#2b5f8e"}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="600" fill="#fff">${esc(initials)}</text></svg>`;
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = "data:image/svg+xml," + encodeURIComponent(svg);
    document.head.appendChild(link);
  }

  /* ------------------------------------------------------------ Theme */
  const toggle = document.getElementById("theme-toggle");
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.getAttribute("data-theme") || (mq.matches ? "dark" : "light");
  const syncToggle = () => {
    const dark = currentTheme() === "dark";
    toggle.innerHTML = icon(dark ? "sun" : "moon");
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    toggle.title = toggle.getAttribute("aria-label");
  };
  toggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
    syncToggle();
  });
  mq.addEventListener?.("change", syncToggle);
  syncToggle();

  /* ---------------------------------------------------------- Sidebar */
  function renderSidebar() {
    const avatar = P.avatar
      ? `<img class="avatar" id="avatar" src="${esc(P.avatar)}" alt="${esc(P.name)}">`
      : `<div class="avatar avatar-fallback" aria-hidden="true">${esc(initials)}</div>`;

    const items = [];
    if (P.location) items.push(`<li><span class="static">${icon("location")}<span>${esc(P.location)}</span></span></li>`);
    (P.links || [])
      .filter((l) => l && l.url)
      .forEach((l) => items.push(`<li><a href="${esc(l.url)}"${ext(l.url)}>${icon(l.icon || l.type)}<span>${esc(l.label)}</span></a></li>`));

    document.getElementById("sidebar").innerHTML = `
      ${avatar}
      <h1 class="profile-name">${esc(P.name)}</h1>
      ${P.nativeName ? `<div class="profile-native">${esc(P.nativeName)}</div>` : ""}
      ${P.title ? `<div class="profile-role">${esc(P.title)}</div>` : ""}
      ${P.affiliation ? `<div class="profile-affil">${P.affiliation}</div>` : ""}
      ${items.length ? `<ul class="profile-links">${items.join("")}</ul>` : ""}`;

    const img = document.getElementById("avatar");
    if (img) {
      img.addEventListener("error", () => {
        const fb = document.createElement("div");
        fb.className = "avatar avatar-fallback";
        fb.setAttribute("aria-hidden", "true");
        fb.textContent = initials;
        img.replaceWith(fb);
      }, { once: true });
    }
  }

  /* --------------------------------------------------------- Sections */
  const navItems = [];
  function section(id, title, inner, actions = "", navLabel) {
    const html = `
      <section class="section" id="${esc(id)}">
        <div class="section-head">
          <h2 class="section-title">${esc(title)}</h2>
          ${actions}
        </div>
        ${inner}
      </section>`;
    navItems.push({ id, label: navLabel || title, title, html });
    return html;
  }

  function renderAbout() {
    const A = S.about || {};
    navItems.push({ id: "about", label: "About" });
    const bio = (A.bio || []).map((p) => `<p>${p}</p>`).join("");
    const notice = A.notice ? `<div class="notice">${A.notice}</div>` : "";
    const C = A.contact || {};
    const wechat = C.qr
      ? `<span class="wechat"><button type="button" class="wechat-link" aria-describedby="wechat-pop">${esc(C.wechatLabel || "WeChat")}</button><span class="wechat-pop" id="wechat-pop" role="tooltip"><img src="${esc(C.qr)}" alt="WeChat QR code" width="148" height="148">${C.qrCaption ? `<span class="wechat-caption">${esc(C.qrCaption)}</span>` : ""}</span></span>`
      : esc(C.wechatLabel || "WeChat");
    const contact = C.text ? `<p class="contact-line">${C.text.replace("{wechat}", wechat)}</p>` : "";
    const interests = nonEmpty(A.interests)
      ? `<h3 class="sub-title">Research Interests</h3>
         <ul class="chips">${A.interests.map((t) => `<li class="chip">${esc(t)}</li>`).join("")}</ul>`
      : "";
    return `<section class="section section-about" id="about">
      <div class="bio">${bio}${contact}</div>${notice}${interests}
    </section>`;
  }

  function renderResearch() {
    const R = S.research || {};
    // Accept either { groups: [{ label, areas }] } or a flat { areas: [...] }.
    const groups = (R.groups || [{ label: "", areas: R.areas || [] }])
      .map((g) => ({ ...g, areas: (g.areas || []).filter((a) => a && a.title) }))
      .filter((g) => g.areas.length);
    if (!groups.length) return "";

    const area = (a) => `
      <li class="research-item">
        <h4 class="research-title">${esc(a.title)}</h4>
        ${a.description ? `<p class="research-desc">${a.description}</p>` : ""}
        ${nonEmpty(a.points) ? `<ul class="research-points">${a.points.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}
      </li>`;
    const rows = groups
      .map((g, i) => `
        <div class="research-group${i > 0 ? " is-secondary" : ""}">
          ${g.label ? `<h3 class="sub-title">${esc(g.label)}</h3>` : ""}
          <ul class="research-grid">${g.areas.map(area).join("")}</ul>
        </div>`)
      .join("");
    const intro = R.intro ? `<p class="section-note">${R.intro}</p>` : "";
    return section("research", R.title || "Research Interests", intro + rows, "", R.navLabel || "Research");
  }

  function renderNews() {
    const items = S.news || [];
    if (!items.length) return "";
    const limit = META.newsLimit ?? 6;
    const list = items
      .map((n, i) => `
        <li class="news-item${i >= limit ? " is-hidden" : ""}">
          <span class="news-date">${esc(n.date)}</span>
          <span class="news-text">${n.text}</span>
        </li>`)
      .join("");
    const more = items.length > limit
      ? `<button type="button" class="text-btn" id="news-more" data-count="${items.length}">Show all ${items.length} updates</button>`
      : "";
    return section("news", "News", `<ul class="news-list" id="news-list">${list}</ul>${more}`);
  }

  /* ----------------------------------------------------- Publications */
  const PUBS = S.publications || [];
  const HAS_SELECTED = PUBS.some((p) => p.selected);
  let pubView = HAS_SELECTED ? "selected" : "all";
  const myNames = (P.authorNames && P.authorNames.length ? P.authorNames : [P.name || ""])
    .map((n) => n.trim().toLowerCase());

  function renderAuthors(authors) {
    const list = Array.isArray(authors) ? authors : String(authors || "").split(/\s*,\s*/);
    return list
      .map((raw) => {
        const m = String(raw).match(/^(.*?)([*†‡§#]*)$/);
        const name = m[1].trim();
        const marks = m[2] ? `<sup>${esc(m[2])}</sup>` : "";
        const isMe = myNames.includes(name.toLowerCase());
        return (isMe ? `<span class="me">${esc(name)}</span>` : esc(name)) + marks;
      })
      .join(", ");
  }

  function pubItem(p) {
    const i = PUBS.indexOf(p);
    const titleUrl = p.url || (p.links && (p.links.pdf || p.links.arxiv)) || "";
    const title = titleUrl && titleUrl !== "#"
      ? `<a href="${esc(titleUrl)}"${ext(titleUrl)}>${esc(p.title)}</a>`
      : esc(p.title);
    const venueParts = [];
    if (p.venueShort) venueParts.push(`<span class="venue-tag">${esc(p.venueShort)}</span>`);
    if (p.venue) venueParts.push(`<em>${esc(p.venue)}</em>`);
    if (p.award) venueParts.push(`${p.venue ? " · " : ""}<span class="pub-award">${esc(p.award)}</span>`);

    const bibBtn = p.bibtex
      ? `<button type="button" data-bib="${i}" aria-expanded="false" aria-controls="bib-${i}">BibTeX</button>`
      : "";
    const linkHtml = pills(p.links) + bibBtn;

    return `
      <article class="pub${p.image ? " has-thumb" : ""}">
        ${p.image ? `<div class="pub-thumb"><img src="${esc(p.image)}" alt="" loading="lazy"></div>` : ""}
        <div class="pub-body">
          <div class="pub-title">${title}</div>
          <div class="pub-authors">${renderAuthors(p.authors)}</div>
          ${venueParts.length ? `<div class="pub-venue">${venueParts.join("")}</div>` : ""}
          ${p.note ? `<div class="pub-note">${p.note}</div>` : ""}
          ${linkHtml ? `<div class="pills">${linkHtml}</div>` : ""}
          ${p.bibtex ? `<div class="bibtex" id="bib-${i}" hidden><button type="button" class="copy-btn" data-copy="${i}">Copy</button><pre>${esc(p.bibtex.trim())}</pre></div>` : ""}
        </div>
      </article>`;
  }

  function renderPublications() {
    if (!PUBS.length) return "";
    const actions = HAS_SELECTED
      ? `<div class="seg" role="group" aria-label="Filter publications">
           <button type="button" data-view="selected">Selected</button>
           <button type="button" data-view="all">All</button>
         </div>`
      : "";
    const note = S.publicationsNote ? `<p class="section-note">${S.publicationsNote}</p>` : "";
    return section("publications", "Publications", `${note}<div id="pub-list"></div>`, actions);
  }

  function renderPubList() {
    const el = document.getElementById("pub-list");
    if (!el) return;
    let html = "";
    if (pubView === "selected") {
      html = PUBS.filter((p) => p.selected).map(pubItem).join("");
    } else {
      const sorted = [...PUBS].sort((a, b) => (b.year || 0) - (a.year || 0));
      let year = null;
      sorted.forEach((p) => {
        if (p.year !== year) {
          year = p.year;
          html += `<h3 class="pub-year">${esc(year ?? "Other")}</h3>`;
        }
        html += pubItem(p);
      });
    }
    el.innerHTML = html;
    document.querySelectorAll(".seg button").forEach((b) => {
      const on = b.dataset.view === pubView;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  /* --------------------------------------------------------------- CV */
  function entry(e) {
    const org = e.org
      ? `<div class="entry-org">${e.org}${e.location ? ` <span class="entry-loc">· ${esc(e.location)}</span>` : ""}</div>`
      : e.location ? `<div class="entry-org"><span class="entry-loc">${esc(e.location)}</span></div>` : "";
    return `
      <div class="entry">
        <div class="entry-main">
          ${e.title ? `<div class="entry-title">${e.title}</div>` : ""}
          ${org}
        </div>
        ${e.period ? `<div class="entry-period">${esc(e.period)}</div>` : ""}
        ${e.description ? `<div class="entry-desc">${e.description}</div>` : ""}
        ${nonEmpty(e.bullets) ? `<ul class="entry-bullets">${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
      </div>`;
  }

  function renderCV() {
    const cv = S.cv || {};
    const blocks = (cv.sections || []).filter((s) => nonEmpty(s.items));
    if (!blocks.length) return "";
    const inner = blocks
      .map((s) => `<h3 class="sub-title">${esc(s.title)}</h3>${s.items.map(entry).join("")}`)
      .join("");
    const actions = cv.pdf
      ? `<a class="btn" href="${esc(cv.pdf)}" target="_blank" rel="noopener">${icon("download")}Download PDF</a>`
      : "";
    return section("cv", "CV", inner, actions);
  }

  /* ------------------------------------------------------------ Talks */
  function renderTalks() {
    const talks = S.talks || [];
    if (!talks.length) return "";
    const inner = talks
      .map((t) => {
        const links = pills(t.links);
        return `
          <div class="talk">
            <span class="news-date">${esc(t.date)}</span>
            <div>
              <div class="talk-title">${esc(t.title)}</div>
              ${t.event ? `<div class="talk-event">${t.event}</div>` : ""}
              ${links ? `<div class="pills">${links}</div>` : ""}
            </div>
          </div>`;
      })
      .join("");
    return section("talks", "Talks", inner);
  }

  /* ------------------------------------------------------------ Extra */
  function renderExtras() {
    return (S.extraSections || [])
      .filter((x) => x && x.title)
      .map((x, i) => section(x.id || `extra-${i}`, x.title, `<div class="prose">${x.html || ""}</div>`, "", x.navLabel))
      .join("");
  }

  /* ------------------------------------------------------- Assemble */
  const RENDERERS = { research: renderResearch, news: renderNews, publications: renderPublications, cv: renderCV, talks: renderTalks, extras: renderExtras };
  // Home view: About + meta.sectionOrder. Every key in meta.pageOrder becomes its own page.
  const homeKeys = META.sectionOrder || ["research"];
  const pageKeys = META.pageOrder || ["publications", "cv", "extras"];

  renderSidebar();
  document.getElementById("brand").textContent = P.name || "";

  const homeHtml = renderAbout() + homeKeys.map((k) => (RENDERERS[k] ? RENDERERS[k]() : "")).join("");
  const homeNav = navItems.splice(0);
  const pages = [];
  pageKeys.forEach((k) => {
    if (RENDERERS[k]) RENDERERS[k]();
    pages.push(...navItems.splice(0)); // a renderer may add several sections (extras)
  });
  const PAGE_IDS = new Set(pages.map((p) => p.id));

  document.getElementById("content").innerHTML =
    `<div class="view" data-view="home">${homeHtml}</div>` +
    pages.map((p) => `<div class="view" data-view="${esc(p.id)}" hidden>${p.html}</div>`).join("");
  renderPubList();

  // The whole home view (About + its sections) gets a single menu entry.
  document.getElementById("nav").innerHTML = [...homeNav.slice(0, 1), ...pages]
    .map((n) => `<a href="#${esc(n.id)}" data-target="${esc(n.id)}">${esc(n.label)}</a>`)
    .join("");

  document.getElementById("footer").innerHTML = `
    <span>© ${new Date().getFullYear()} ${esc(P.name)}${S.footer ? ` · ${S.footer}` : ""}</span>
    ${META.lastUpdated ? `<span>Last updated: ${esc(META.lastUpdated)}</span>` : ""}`;

  /* ------------------------------------------------------- Behaviour */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      ta.remove();
    });
  }

  document.addEventListener("click", (ev) => {
    // WeChat QR: hover shows it on desktop; tap toggles it on touch screens.
    const wc = ev.target.closest(".wechat");
    document.querySelectorAll(".wechat.open").forEach((el) => { if (el !== wc) el.classList.remove("open"); });
    if (wc && ev.target.closest(".wechat-link")) { wc.classList.toggle("open"); return; }

    const t = ev.target.closest("button");
    if (!t) return;

    if (t.dataset.view) {
      pubView = t.dataset.view;
      renderPubList();
    } else if (t.dataset.bib !== undefined) {
      const box = document.getElementById(`bib-${t.dataset.bib}`);
      const open = box.hidden;
      box.hidden = !open;
      t.setAttribute("aria-expanded", String(open));
    } else if (t.dataset.copy !== undefined) {
      const p = PUBS[Number(t.dataset.copy)];
      copyText(p.bibtex.trim()).then(
        () => { t.textContent = "Copied"; setTimeout(() => (t.textContent = "Copy"), 1400); },
        () => { t.textContent = "Press ⌘/Ctrl+C"; }
      );
    } else if (t.id === "news-more") {
      const list = document.getElementById("news-list");
      const expanded = list.classList.toggle("expanded");
      t.textContent = expanded ? "Show less" : `Show all ${t.dataset.count} updates`;
    }
  });

  // Keep the WeChat QR popover inside the viewport on narrow screens.
  function placeWechatPop(wc) {
    const pop = wc.querySelector(".wechat-pop");
    if (!pop) return;
    pop.style.setProperty("--dx", "0px");
    const r = pop.getBoundingClientRect();
    const gutter = 12;
    let dx = 0;
    if (r.right > window.innerWidth - gutter) dx = window.innerWidth - gutter - r.right;
    if (r.left + dx < gutter) dx = gutter - r.left;
    pop.style.setProperty("--dx", `${Math.round(dx)}px`);
  }
  document.querySelectorAll(".wechat").forEach((wc) => {
    ["mouseenter", "focusin", "click"].forEach((e) => wc.addEventListener(e, () => placeWechatPop(wc)));
  });

  /* ---------------------------------------------------------- Routing */
  // #publications, #cv, #misc … show that page; any other hash shows the home view
  // and scrolls to the matching element (e.g. #research).
  const links = new Map([...document.querySelectorAll("#nav a")].map((a) => [a.dataset.target, a]));
  const views = [...document.querySelectorAll(".view")];
  const baseTitle = document.title;
  let currentPage = "home";

  const setActive = (id) => {
    links.forEach((a) => a.classList.remove("active"));
    links.get(id)?.classList.add("active");
  };
  const jumpTo = (top) => window.scrollTo({ top, behavior: "instant" });

  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const page = PAGE_IDS.has(id) ? id : "home";
    const changed = page !== currentPage;
    currentPage = page;
    views.forEach((v) => { v.hidden = v.dataset.view !== page; });

    if (page !== "home") {
      setActive(page);
      document.title = `${pages.find((p) => p.id === page).title} · ${baseTitle}`;
      jumpTo(0);
      return;
    }
    document.title = baseTitle;
    const target = id && document.getElementById(id);
    if (target) {
      if (changed) jumpTo(0);
      target.scrollIntoView({ behavior: changed ? "instant" : "smooth" });
      setActive("about");
    } else {
      jumpTo(0);
      setActive("about");
    }
  }
  window.addEventListener("hashchange", route);
  route();})();
