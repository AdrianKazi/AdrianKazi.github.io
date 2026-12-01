(function () {
  "use strict";

  const PROJECTS = window.PROJECTS.map((p, i) => ({ kind: "project", ...p, _i: i }));
  const SECTIONS = window.SECTIONS;
  const PROFILE = window.PROFILE;

  const LANG_COLORS = {
    "Jupyter Notebook": "#DA5B0B",
    Python: "#3572A5",
    HTML: "#e34c26",
  };

  const ICONS = {
    repo: '<path d="M3.25 13.75V3.25a1.5 1.5 0 0 1 1.5-1.5h8.5v10H4.75a1.5 1.5 0 0 0-1.5 1.5Zm0 0a1.5 1.5 0 0 0 1.5 1h1.75M9.5 14.75h3.75v-3"/><path d="M6 14.75v-2.5h3.5v2.5l-1.75-1-1.75 1Z"/>',
    link: '<path d="M6.75 9.25a3 3 0 0 0 4.25 0l2.25-2.25a3 3 0 0 0-4.25-4.25l-.75.75M9.25 6.75a3 3 0 0 0-4.25 0L2.75 9A3 3 0 0 0 7 13.25l.75-.75"/>',
    file: '<path d="M9.25 1.75H4a1.25 1.25 0 0 0-1.25 1.25v10A1.25 1.25 0 0 0 4 14.25h8A1.25 1.25 0 0 0 13.25 13V5.75l-4-4Z"/><path d="M9.25 1.75v4h4M5.5 9h5M5.5 11.5h3"/>',
    browser: '<rect x="1.75" y="2.25" width="12.5" height="11.5" rx="1.5"/><path d="M1.75 5.5h12.5M4 3.9h.01M5.75 3.9h.01"/>',
    star: '<path d="m8 1.75 1.9 3.9 4.3.6-3.1 3 .75 4.25L8 11.5l-3.85 2 .75-4.25-3.1-3 4.3-.6L8 1.75Z"/>',
  };

  const icon = (name, size = 16) =>
    `<svg viewBox="0 0 16 16" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const $ = (id) => document.getElementById(id);

  // Featured first, then in progress, then the rest, then course-based notes; newer first within each group.
  const rank = (p) => (p.kind === "notes" ? 3 : p.featured ? 0 : p.status ? 2 : 1);
  const order = (a, b) => rank(a) - rank(b) || b.year - a.year || a._i - b._i;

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

  function renderProject(p) {
    const labels = [
      p.featured ? `<span class="label label-featured">${icon("star", 12)}Featured</span>` : "",
      p.status ? `<span class="label label-progress">${esc(p.status)}</span>` : "",
      p.kind === "notes" ? `<span class="label">Course-based</span>` : "",
    ].join("");

    const links = [
      `<a href="${esc(p.repo)}" target="_blank" rel="noopener">${icon("repo", 14)}Code</a>`,
      p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">${icon("link", 14)}Live demo</a>` : "",
      p.paper ? `<a href="${esc(p.paper)}" target="_blank" rel="noopener">${icon("file", 14)}Paper</a>` : "",
      p.extra ? `<a href="${esc(p.extra.url)}" target="_blank" rel="noopener">${icon("browser", 14)}${esc(p.extra.label)}</a>` : "",
    ].join("");

    return `<li class="repo">
      <div class="repo-head">
        <a class="repo-title" href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(p.title)}</a>
        ${labels}
      </div>
      <p class="repo-desc">${esc(p.desc)}</p>
      <div class="repo-meta">
        ${p.lang ? `<span class="lang"><span class="lang-dot" style="background:${LANG_COLORS[p.lang] || "#8b949e"}"></span>${esc(p.lang)}</span>` : ""}
        ${p.tech && p.tech.length ? `<span class="tech">${p.tech.map(esc).join(" · ")}</span>` : ""}
        <span>${p.year}</span>
        ${links}
      </div>
    </li>`;
  }

  function renderSections() {
    $("tabs").innerHTML = SECTIONS.map((s) => {
      const n = PROJECTS.filter((p) => p.section === s.id).length;
      return `<a href="#${s.id}" class="tab">${esc(s.name)} <span class="counter">${n}</span></a>`;
    }).join("");

    $("sections").innerHTML = SECTIONS.map((s) => {
      const items = PROJECTS.filter((p) => p.section === s.id).sort(order);
      return `<section id="${s.id}" class="section">
        <div class="section-head"><h2 class="section-title">${esc(s.name)}</h2></div>
        <p class="section-blurb">${esc(s.blurb)}</p>
        <ul class="repo-list">${items.map(renderProject).join("")}</ul>
      </section>`;
    }).join("");
  }

  $("theme-toggle").addEventListener("click", () => {
    const root = document.documentElement;
    const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (err) {}
  });

  renderProfile();
  renderSections();

  // Highlight the tab of the section in view.
  const tabs = [...document.querySelectorAll(".tab")];
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          tabs.forEach((t) => t.classList.toggle("active", t.getAttribute("href") === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".section").forEach((s) => obs.observe(s));
  }
  if (tabs[0]) tabs[0].classList.add("active");
})();
