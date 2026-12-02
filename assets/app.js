(function () {
  "use strict";

  const OWNER = "AdrianKazi";
  const PROJECTS = window.PROJECTS.map((p, i) => ({
    kind: "project",
    ...p,
    _i: i,
    slug: p.slug || p.repo.replace(/^https:\/\/github\.com\/[^/]+\//, "").replace(/\/.*$/, ""),
  }));
  const SECTIONS = window.SECTIONS;
  const PROFILE = window.PROFILE;

  const LANG_COLORS = { "Jupyter Notebook": "#DA5B0B", Python: "#3572A5", HTML: "#e34c26", JavaScript: "#f1e05a" };

  const ICONS = {
    repo: '<path d="M3.25 13.75V3.25a1.5 1.5 0 0 1 1.5-1.5h8.5v10H4.75a1.5 1.5 0 0 0-1.5 1.5Zm0 0a1.5 1.5 0 0 0 1.5 1h1.75M9.5 14.75h3.75v-3"/><path d="M6 14.75v-2.5h3.5v2.5l-1.75-1-1.75 1Z"/>',
    link: '<path d="M6.75 9.25a3 3 0 0 0 4.25 0l2.25-2.25a3 3 0 0 0-4.25-4.25l-.75.75M9.25 6.75a3 3 0 0 0-4.25 0L2.75 9A3 3 0 0 0 7 13.25l.75-.75"/>',
    file: '<path d="M9.25 1.75H4a1.25 1.25 0 0 0-1.25 1.25v10A1.25 1.25 0 0 0 4 14.25h8A1.25 1.25 0 0 0 13.25 13V5.75l-4-4Z"/><path d="M9.25 1.75v4h4M5.5 9h5M5.5 11.5h3"/>',
    browser: '<rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1.5"/><path d="M1.75 5.5h12.5M4 3.9h.01M5.75 3.9h.01"/>',
    star: '<path d="m8 1.75 1.9 3.9 4.3.6-3.1 3 .75 4.25L8 11.5l-3.85 2 .75-4.25-3.1-3 4.3-.6L8 1.75Z"/>',
    book: '<path d="M1.75 2.75h4a2.25 2.25 0 0 1 2.25 2.25v8.25a1.75 1.75 0 0 0-1.75-1.75h-4.5V2.75ZM14.25 2.75h-4A2.25 2.25 0 0 0 8 5v8.25a1.75 1.75 0 0 1 1.75-1.75h4.5V2.75Z"/>',
  };
  const icon = (name, size = 16) =>
    `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (id) => document.getElementById(id);

  // Featured first, then the rest, then in progress; within each group, the order in projects.js.
  const rank = (p) => (p.kind === "notes" ? 3 : p.featured ? 0 : p.status ? 2 : 1);
  const order = (a, b) => rank(a) - rank(b) || a._i - b._i;
  const NOTEBOOKS = window.NOTEBOOKS || {};

  const state = { section: SECTIONS[0].id, open: null };
  let lastFocus = null;

  // ---------- URL: #science or #science/RepoName ----------
  function readHash() {
    const [sec, repo] = decodeURIComponent(location.hash.slice(1)).split("/");
    state.section = SECTIONS.some((s) => s.id === sec) ? sec : SECTIONS[0].id;
    const p = repo ? PROJECTS.find((x) => x.slug === repo && x.section === state.section) : null;
    state.open = p ? p.slug : null;
  }
  function writeHash() {
    const h = "#" + state.section + (state.open ? "/" + state.open : "");
    if (location.hash !== h) history.replaceState(null, "", h);
  }

  // ---------- Profile ----------
  function renderProfile() {
    $("p-name").textContent = PROFILE.name;
    $("p-login").textContent = PROFILE.login;
    $("p-bio").textContent = PROFILE.bio;
    $("p-github").href = PROFILE.github;
    $("p-linkedin").href = PROFILE.linkedin;
    $("p-edu").replaceChildren(...PROFILE.education.map((t, i) => {
      const d = document.createElement("div");
      d.textContent = t;
      if (i) d.style.marginTop = "6px";
      return d;
    }));
    $("year").textContent = new Date().getFullYear();
  }

  // ---------- Toggle + cards ----------
  function linksHtml(p) {
    return [
      p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${icon("repo", 14)}Code</a>` : "",
      p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${icon("link", 14)}${esc(p.demoLabel || "Live demo")}</a>` : "",
      p.paper ? `<a href="${esc(p.paper)}" target="_blank" rel="noopener">${icon("file", 14)}Paper</a>` : "",
      p.extra ? `<a href="${esc(p.extra.url)}" target="_blank" rel="noopener">${icon("browser", 14)}${esc(p.extra.label)}</a>` : "",
    ].join("");
  }

  function renderCard(p) {
    const labels = [
      p.featured ? `<span class="label label-featured">${icon("star", 12)}Featured</span>` : "",
      p.status ? `<span class="label label-progress">${esc(p.status)}</span>` : "",
      p.kind === "notes" ? `<span class="label">Course-based</span>` : "",
    ].join("");
    return `<li class="card${state.open === p.slug ? " is-open" : ""}" tabindex="0" role="button" data-slug="${esc(p.slug)}" aria-label="Preview ${esc(p.title)}">
      <div class="repo-head">
        <span class="repo-title">${esc(p.title)}</span>
        ${labels}
        <span class="preview-hint">${icon("book", 14)}${p.repo ? "README" : "Details"}</span>
      </div>
      <p class="repo-desc">${esc(p.desc)}</p>
      <div class="repo-meta">
        ${p.lang ? `<span class="lang"><span class="lang-dot" style="background:${LANG_COLORS[p.lang] || "#8b949e"}"></span>${esc(p.lang)}</span>` : ""}
        ${p.tech && p.tech.length ? `<span class="tech">${p.tech.map(esc).join(" · ")}</span>` : ""}
        ${p.years || p.year ? `<span>${esc(p.years || p.year)}</span>` : ""}
        ${linksHtml(p)}
      </div>
    </li>`;
  }

  function renderSection() {
    $("toggle").innerHTML = SECTIONS.map((s) => {
      const n = PROJECTS.filter((p) => p.section === s.id).length;
      return `<button type="button" data-section="${s.id}" aria-pressed="${s.id === state.section}">${esc(s.name)} <span class="counter">${n}</span></button>`;
    }).join("");
    const sec = SECTIONS.find((s) => s.id === state.section);
    $("blurb").textContent = sec.blurb;
    $("cards").innerHTML = PROJECTS.filter((p) => p.section === state.section).sort(order).map(renderCard).join("");
  }

  // ---------- README preview ----------
  const cache = new Map();

  function resolvePath(baseDir, rel) {
    const u = new URL(rel, "https://x.invalid/" + (baseDir ? baseDir + "/" : ""));
    return u.pathname.slice(1) + u.search + u.hash;
  }
  const isExternal = (s) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(s);

  function fixReadme(html, repo) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const root = doc.body;
    const wrapper = root.querySelector("[data-path]");
    const path = wrapper ? wrapper.getAttribute("data-path") : "README.md";
    const baseDir = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : "";
    const raw = `https://raw.githubusercontent.com/${OWNER}/${repo}/HEAD/`;
    const blob = `https://github.com/${OWNER}/${repo}/blob/HEAD/`;

    root.querySelectorAll("script, style").forEach((el) => el.remove());
    root.querySelectorAll("img[src], video[src], source[src]").forEach((el) => {
      const src = el.getAttribute("src");
      if (src && !isExternal(src) && !src.startsWith("data:")) el.setAttribute("src", raw + resolvePath(baseDir, src));
      el.setAttribute("loading", "lazy");
    });
    root.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (href.startsWith("#")) {
        a.dataset.anchor = href.slice(1);
        return;
      }
      if (!isExternal(href)) {
        const target = resolvePath(baseDir, href);
        const isImage = a.querySelector("img") && /\.(png|jpe?g|gif|svg|webp)$/i.test(target.split(/[?#]/)[0]);
        a.setAttribute("href", (isImage ? raw : blob) + target);
      }
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
    return root.innerHTML;
  }

  function renderMath(container) {
    if (!window.katex) return;
    container.querySelectorAll("math-renderer").forEach((el) => {
      let tex = el.textContent.trim();
      const display = el.classList.contains("js-display-math") || tex.startsWith("$$");
      tex = tex.replace(/^\$\$|\$\$$/g, "").replace(/^\$`?|`?\$$/g, "").trim();
      try {
        window.katex.render(tex, el, { displayMode: display, throwOnError: false });
      } catch (e) { /* leave the TeX source visible */ }
    });
  }

  function notebooksHtml(repo) {
    const groups = NOTEBOOKS[repo];
    if (!groups) return "";
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    const blob = `https://github.com/${OWNER}/${repo}/blob/main/`;
    const colab = `https://colab.research.google.com/github/${OWNER}/${repo}/blob/main/`;
    return `<section class="nb-index">
      <h3 class="nb-title">Notebooks <span class="counter">${total}</span></h3>
      ${groups.map((g, gi) => `<details class="nb-group"${gi < 2 ? " open" : ""}>
        <summary>${esc(g.name)} <span class="counter">${g.items.length}</span></summary>
        <ol class="nb-list">${g.items.map(([title, path]) => {
          const p = encodeURI(path);
          return `<li><a href="${blob + p}" target="_blank" rel="noopener">${esc(title)}</a><a class="nb-colab" href="${colab + p}" target="_blank" rel="noopener" title="Open in Colab">Colab</a></li>`;
        }).join("")}</ol>
      </details>`).join("")}
    </section>`;
  }

  async function fetchReadme(repo) {
    if (cache.has(repo)) return cache.get(repo);
    const res = await fetch(`https://api.github.com/repos/${OWNER}/${repo}/readme`, {
      headers: { Accept: "application/vnd.github.html" },
    });
    if (!res.ok) throw new Error(String(res.status));
    const html = fixReadme(await res.text(), repo);
    cache.set(repo, html);
    return html;
  }

  async function openPreview(slug, focusFrom) {
    const p = PROJECTS.find((x) => x.slug === slug);
    if (!p) return;
    state.open = slug;
    writeHash();
    lastFocus = focusFrom || document.activeElement;
    document.querySelectorAll(".card").forEach((c) => c.classList.toggle("is-open", c.dataset.slug === slug));

    $("d-title").textContent = p.title;
    $("d-links").innerHTML = linksHtml(p).replace(/<a /g, '<a class="btn" ');
    const body = $("d-body");
    body.scrollTop = 0;
    const nb = notebooksHtml(slug);
    body.innerHTML = nb + `<div id="d-readme"><p class="drawer-status">Loading README…</p></div>`;

    $("drawer").classList.add("is-open");
    $("drawer").setAttribute("aria-hidden", "false");
    $("scrim").classList.add("is-open");
    document.body.classList.add("no-scroll");
    $("d-close").focus();

    if (!p.repo) {
      $("d-readme").innerHTML = `<p class="repo-desc">${esc(p.desc)}</p>`;
      return;
    }

    try {
      const html = await fetchReadme(slug);
      if (state.open !== slug) return;
      const target = $("d-readme");
      target.innerHTML = (nb ? `<h3 class="nb-title">README</h3>` : "") + `<div class="md">${html}</div>`;
      if (window.katex) renderMath(target);
      else window.addEventListener("load", () => renderMath(target), { once: true });
    } catch (e) {
      if (state.open !== slug) return;
      $("d-readme").innerHTML = nb
        ? `<p class="drawer-status"><a href="${esc(p.repo)}#readme" target="_blank" rel="noopener">Read the README on GitHub</a></p>`
        : `<p class="repo-desc">${esc(p.desc)}</p>
           <p class="drawer-status">The README preview could not be loaded right now.</p>
           <p><a class="btn" href="${esc(p.repo)}#readme" target="_blank" rel="noopener">Read it on GitHub</a></p>`;
    }
  }

  function closePreview() {
    if (!$("drawer").classList.contains("is-open")) return;
    state.open = null;
    writeHash();
    $("drawer").classList.remove("is-open");
    $("drawer").setAttribute("aria-hidden", "true");
    $("scrim").classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    document.querySelectorAll(".card.is-open").forEach((c) => c.classList.remove("is-open"));
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  // ---------- Events ----------
  $("toggle").addEventListener("click", (e) => {
    const b = e.target.closest("[data-section]");
    if (!b || b.dataset.section === state.section) return;
    closePreview();
    state.section = b.dataset.section;
    writeHash();
    renderSection();
  });

  $("cards").addEventListener("click", (e) => {
    if (e.target.closest("a")) return; // Code / Paper / Demo links open GitHub directly
    const card = e.target.closest(".card");
    if (card) openPreview(card.dataset.slug, card);
  });
  $("cards").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".card");
    if (!card || e.target !== card) return;
    e.preventDefault();
    openPreview(card.dataset.slug, card);
  });

  $("d-close").addEventListener("click", closePreview);
  $("scrim").addEventListener("click", closePreview);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePreview();
  });

  // In-README anchor links scroll inside the drawer.
  $("d-body").addEventListener("click", (e) => {
    const a = e.target.closest("a[data-anchor]");
    if (!a) return;
    e.preventDefault();
    const id = a.dataset.anchor;
    const target = $("d-body").querySelector(`[id="user-content-${CSS.escape(id)}"], [id="${CSS.escape(id)}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  window.addEventListener("hashchange", () => {
    const prevSection = state.section;
    readHash();
    if (state.section !== prevSection) renderSection();
    if (state.open) openPreview(state.open);
    else closePreview();
  });

  $("theme-toggle").addEventListener("click", () => {
    const root = document.documentElement;
    const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (err) {}
  });

  readHash();
  renderProfile();
  renderSection();
  writeHash();
  if (state.open) openPreview(state.open);
})();
