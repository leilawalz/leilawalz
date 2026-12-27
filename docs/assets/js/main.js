/* ==========================================================================
   @leilawalz — رفتار سایت: تعویض زبان/تم، فیلتر و نمایش پروژه‌ها
   وابستگی خارجی ندارد و با GitHub API هم کار می‌کند (با fallback محلی)
   ========================================================================== */

(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const state = {
    lang: "fa",
    theme: "dark",
    filter: "all",
    projects: data.projects.slice()
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /** جلوگیری از تزریق HTML هنگام نمایش متن‌های دریافتی از GitHub API */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    return (data.i18n[state.lang] && data.i18n[state.lang][key]) || "";
  }

  /* ---------- زبان ---------- */
  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "fa";
    const isFa = state.lang === "fa";

    document.documentElement.lang = state.lang;
    document.documentElement.dir = isFa ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (el.tagName === "META") el.setAttribute("content", t(key));
      else el.textContent = t(key);
    });

    $$("[data-dynamic]").forEach((el) => {
      const key = el.dataset.dynamic;
      if (key === "handle") el.textContent = data.handle;
      if (key === "displayName") el.textContent = data.displayName[state.lang];
    });

    $("#langToggle").textContent = isFa ? "EN" : "FA";
    $("#year").textContent = String(new Date().getFullYear());
    $("#heroGithub").href = `https://github.com/${data.githubUsername}`;

    renderLearning();
    renderSkills();
    renderContact();
    renderProjects();
  }

  /* ---------- تم (تاریک / روشن) ---------- */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    $("#themeToggle").textContent = state.theme === "dark" ? "☀" : "☾";
  }

  /* ---------- بخش‌های پویا ---------- */
  function renderLearning() {
    $("#learningChips").innerHTML = (data.learning[state.lang] || [])
      .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
      .join("");
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = data.skills.map((group) => `
      <div class="skill-group">
        <h3>${escapeHtml(group.icon)} ${escapeHtml(group.title[state.lang])}</h3>
        <div class="chips">
          ${group.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderContact() {
    $("#contactLinks").innerHTML = data.contact.map((item) => {
      const url = item.url === "mailto:EMAIL" ? `mailto:${data.email}` : item.url;
      return `<a class="btn btn-ghost" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(item.icon)} ${escapeHtml(item.label[state.lang])}
      </a>`;
    }).join("");
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    const empty = $("#projectsEmpty");
    const list = state.projects.filter((p) => state.filter === "all" || p.category === state.filter);

    empty.hidden = list.length > 0;
    grid.innerHTML = list.map((p) => {
      const title = typeof p.title === "object" ? p.title[state.lang] : p.title;
      const desc = p.noDescription
        ? t(state.lang === "fa" ? "noDescriptionFa" : "noDescriptionEn")
        : (typeof p.description === "object" ? p.description[state.lang] : p.description);
      const repoLink = p.repo
        ? `<a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("repoLabel"))}</a>`
        : "";
      const demoLink = p.demo
        ? `<a href="${escapeHtml(p.demo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("demoLabel"))}</a>`
        : "";

      return `
        <article class="project-card">
          <div class="project-top">
            <span class="project-icon" aria-hidden="true">${escapeHtml(p.icon || "📦")}</span>
            ${p.stars !== undefined ? `<span class="project-stars">★ ${p.stars}</span>` : ""}
          </div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(desc)}</p>
          <div class="project-tags">${(p.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          <div class="project-links">${repoLink}${demoLink}</div>
        </article>
      `;
    }).join("");
  }

  /* ---------- دریافت ریپوهای عمومی از GitHub API ---------- */
  async function loadGitHubProjects() {
    if (!data.fetchFromGitHub) return;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(data.githubUsername)}/repos?sort=updated&per_page=100`,
        { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
      );
      if (!response.ok) throw new Error(`GitHub API: ${response.status}`);

      const repos = await response.json();
      const existing = new Set(state.projects.map((p) => p.name.toLowerCase()));
      const excluded = new Set((data.excludeRepos || []).map((n) => n.toLowerCase()));

      repos.forEach((repo) => {
        const name = repo.name.toLowerCase();
        if (repo.private || repo.archived || excluded.has(name) || existing.has(name)) return;

        const tags = [repo.language, ...(repo.topics || [])].filter(Boolean).slice(0, 5);

        state.projects.push({
          name: repo.name,
          icon: repo.homepage ? "🌐" : "📦",
          category: repo.homepage ? "web" : "practice",
          title: repo.name,
          description: repo.description || "",
          noDescription: !repo.description,
          tags,
          stars: repo.stargazers_count,
          repo: repo.html_url,
          demo: repo.homepage || ""
        });
        existing.add(name);
      });

      renderProjects();
    } catch (error) {
      // در صورت محدودیت API یا نبود اینترنت، فقط پروژه‌های data.js نمایش داده می‌شوند
      console.info("GitHub repos unavailable, using local project list.", error);
    } finally {
      clearTimeout(timeout);
    }
  }

  /* ---------- رویدادها ---------- */
  function bindEvents() {
    $("#langToggle").addEventListener("click", () => {
      const next = state.lang === "fa" ? "en" : "fa";
      localStorage.setItem("leilawalz-lang", next);
      applyLanguage(next);
    });

    $("#themeToggle").addEventListener("click", () => {
      const next = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("leilawalz-theme", next);
      applyTheme(next);
    });

    $("#filters").addEventListener("click", (event) => {
      const btn = event.target.closest(".filter");
      if (!btn) return;
      state.filter = btn.dataset.filter;
      $$(".filter").forEach((el) => el.classList.toggle("active", el === btn));
      renderProjects();
    });

    const menuToggle = $("#menuToggle");
    const nav = $("#nav");
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    $$("#nav a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------- شروع ---------- */
  const savedLang = localStorage.getItem("leilawalz-lang");
  const savedTheme = localStorage.getItem("leilawalz-theme");
  applyTheme(savedTheme || "dark");
  applyLanguage(savedLang || "fa");
  bindEvents();
  loadGitHubProjects();
})();
