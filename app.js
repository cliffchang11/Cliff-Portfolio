(function () {
  const SESSION_UNLOCK_KEY = "cliff_portfolio_unlocked";
  const THEME_KEY = "cliff_portfolio_theme";

  const config = window.PORTFOLIO_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];

  const state = {
    category: "all",
    query: "",
    unlocked: sessionStorage.getItem(SESSION_UNLOCK_KEY) === "true",
    theme: localStorage.getItem(THEME_KEY) || "light",
    activeProjectId: null
  };

  const els = {
    heroTitle: document.getElementById("heroTitle"),
    heroTagline: document.getElementById("heroTagline"),
    heroBio: document.getElementById("heroBio"),
    statTotal: document.getElementById("statTotal"),
    statLive: document.getElementById("statLive"),
    statCategories: document.getElementById("statCategories"),
    statMode: document.getElementById("statMode"),
    filterTabs: document.getElementById("filterTabs"),
    searchInput: document.getElementById("searchInput"),
    featuredSection: document.getElementById("featuredSection"),
    featuredGrid: document.getElementById("featuredGrid"),
    archiveTitle: document.getElementById("archiveTitle"),
    archiveCount: document.getElementById("archiveCount"),
    projectsGrid: document.getElementById("projectsGrid"),
    emptyState: document.getElementById("emptyState"),
    unlockBtn: document.getElementById("unlockBtn"),
    unlockIcon: document.getElementById("unlockIcon"),
    unlockLabel: document.getElementById("unlockLabel"),
    footerModeHint: document.getElementById("footerModeHint"),
    themeBtn: document.getElementById("themeBtn"),
    themeIcon: document.getElementById("themeIcon"),
    detailModal: document.getElementById("detailModal"),
    closeDetailModal: document.getElementById("closeDetailModal"),
    modalIcon: document.getElementById("modalIcon"),
    modalBadges: document.getElementById("modalBadges"),
    modalTitle: document.getElementById("modalTitle"),
    modalSubtitle: document.getElementById("modalSubtitle"),
    modalSummary: document.getElementById("modalSummary"),
    modalPreviewWrap: document.getElementById("modalPreviewWrap"),
    modalPreviewImg: document.getElementById("modalPreviewImg"),
    modalHighlights: document.getElementById("modalHighlights"),
    modalTech: document.getElementById("modalTech"),
    modalActions: document.getElementById("modalActions"),
    unlockModal: document.getElementById("unlockModal"),
    closeUnlockModal: document.getElementById("closeUnlockModal"),
    unlockForm: document.getElementById("unlockForm"),
    unlockPasswordInput: document.getElementById("unlockPasswordInput"),
    unlockError: document.getElementById("unlockError")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const mathPow = Math.pow;
    const maxWord = mathPow(2, 32);
    let result = "";
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = (sha256Fallback.h = sha256Fallback.h || []);
    const k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k.length;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii.length % 64) - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    const h = hash.slice(0, 8);
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = h.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = h[0];
        const e = h[4];
        const temp1 =
          h[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & h[5]) ^ (~e & h[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h.unshift((temp1 + temp2) | 0);
        h[4] = (h[4] + temp1) | 0;
        h.pop();
      }
      for (let i = 0; i < 8; i++) h[i] = (h[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (h[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  async function sha256Hex(text) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(text)
      );
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return sha256Fallback(text);
  }

  function canAccessLinks(project) {
    return project.visibility === "public" || state.unlocked;
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function renderUnlockUI() {
    if (state.unlocked) {
      els.unlockBtn.classList.add("unlocked");
      els.unlockIcon.textContent = "🔓";
      els.unlockLabel.textContent = "Owner";
      els.statMode.textContent = "Owner";
      els.footerModeHint.textContent = "Owner Mode: All private and internal links unlocked (tab-scoped)";
    } else {
      els.unlockBtn.classList.remove("unlocked");
      els.unlockIcon.textContent = "🔒";
      els.unlockLabel.textContent = "Guest";
      els.statMode.textContent = "Guest";
      els.footerModeHint.textContent = "Guest Mode: Private & internal system links are hidden";
    }
  }

  function renderHero() {
    els.heroTitle.textContent = config.owner || "Cliff Chang";
    els.heroTagline.textContent = config.tagline || "";
    els.heroBio.textContent = config.bio || "";
    els.statTotal.textContent = String(projects.length);
    els.statLive.textContent = String(projects.filter((p) => Boolean(p.liveUrl)).length);
    const catCount = (config.categories || []).filter((c) => c.id !== "all").length;
    els.statCategories.textContent = String(catCount);
  }

  function renderFilters() {
    const cats = config.categories || [];
    els.filterTabs.innerHTML = cats
      .map((c) => {
        const active = c.id === state.category ? "active" : "";
        return `<button class="filter-tab ${active}" data-category="${escapeHtml(c.id)}" role="tab" aria-selected="${c.id === state.category}">${escapeHtml(c.label)}</button>`;
      })
      .join("");
  }

  function renderIconHtml(project) {
    if (project.logo) {
      return `<img class="logo-img" src="${escapeHtml(project.logo)}" alt="${escapeHtml(project.title)} logo" loading="lazy" />`;
    }
    return escapeHtml(project.icon || "📁");
  }

  function getStatusDotHtml(project) {
    if (project.status === "Live") {
      return `<span class="status-dot"><span class="dot dot-live"></span>Live</span>`;
    }
    if (project.status === "Hybrid") {
      return `<span class="status-dot"><span class="dot dot-hybrid"></span>Hybrid</span>`;
    }
    return `<span class="status-dot"><span class="dot"></span>Repo</span>`;
  }

  function getStatusBadgeHtml(project) {
    if (project.status === "Live") return `<span class="badge badge-live">Live</span>`;
    if (project.status === "Hybrid") return `<span class="badge badge-hybrid">Vercel + Tunnel</span>`;
    return `<span class="badge badge-repo">GitHub Repo</span>`;
  }

  function getProtectionBadgeHtml(project) {
    if (project.visibility === "private") {
      return `<span class="badge badge-protected">${state.unlocked ? "🔓 私人" : "🔒 Private"}</span>`;
    }
    if (project.visibility === "internal") {
      return `<span class="badge badge-protected">${state.unlocked ? "🔓 內部" : "🔒 Internal"}</span>`;
    }
    return "";
  }

  function renderFeaturedCard(p) {
    const allowed = canAccessLinks(p);
    const directUrl = allowed ? (p.liveUrl || p.repoUrl) : null;
    const visitHtml = directUrl
      ? `<a class="quick-visit" href="${escapeHtml(directUrl)}" target="_blank" rel="noopener noreferrer" title="直接開啟" aria-label="開啟 ${escapeHtml(p.title)}">↗</a>`
      : "";
    const techHtml = (p.tech || [])
      .slice(0, 3)
      .map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`)
      .join("");

    return `
      <article class="featured-card" data-project-id="${escapeHtml(p.id)}" tabindex="0">
        <div>
          <div class="featured-top">
            <div class="featured-id">
              <div class="card-logo">${renderIconHtml(p)}</div>
              <div>
                <h3 class="featured-title">${escapeHtml(p.title)}</h3>
                <span class="section-sub">${escapeHtml(p.categoryLabel)}</span>
              </div>
            </div>
            <div class="featured-meta">
              ${getStatusDotHtml(p)}
              ${visitHtml}
            </div>
          </div>
          <p class="featured-summary">${escapeHtml(p.summary)}</p>
        </div>
        <div class="featured-tech">${techHtml}</div>
      </article>
    `;
  }

  function renderArchiveRow(p) {
    const allowed = canAccessLinks(p);
    const directUrl = allowed ? (p.liveUrl || p.repoUrl) : null;
    const lockHtml =
      p.visibility !== "public" && !state.unlocked
        ? `<span class="lock-tag">${p.visibility === "private" ? "Private" : "Internal"}</span>`
        : "";
    const visitHtml = directUrl
      ? `<a class="quick-visit" href="${escapeHtml(directUrl)}" target="_blank" rel="noopener noreferrer" title="直接開啟" aria-label="開啟 ${escapeHtml(p.title)}">↗</a>`
      : "";

    return `
      <article class="archive-row" data-project-id="${escapeHtml(p.id)}" tabindex="0">
        <div class="row-left">
          <div class="row-logo">${renderIconHtml(p)}</div>
          <div class="row-text">
            <div class="row-title-line">
              <h3 class="row-title">${escapeHtml(p.title)}</h3>
              ${lockHtml}
            </div>
            <p class="row-desc">${escapeHtml(p.summary)}</p>
          </div>
        </div>
        <div class="row-right">
          ${getStatusDotHtml(p)}
          ${visitHtml}
        </div>
      </article>
    `;
  }

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    return projects.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.title,
        p.subtitle,
        p.summary,
        p.categoryLabel,
        ...(p.tech || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderProjects() {
    const isDefaultAll = state.category === "all" && state.query.trim() === "";
    const list = getFilteredProjects();

    if (isDefaultAll) {
      const featured = projects.filter((p) => p.featured);
      const others = projects.filter((p) => !p.featured);
      els.featuredSection.classList.remove("hidden");
      els.featuredGrid.innerHTML = featured.map(renderFeaturedCard).join("");
      els.archiveTitle.textContent = "更多專案與工具索引";
      els.archiveCount.textContent = `${others.length} items`;
      els.projectsGrid.innerHTML = others.map(renderArchiveRow).join("");
      els.emptyState.classList.add("hidden");
      return;
    }

    els.featuredSection.classList.add("hidden");
    els.featuredGrid.innerHTML = "";
    const activeCat = (config.categories || []).find((c) => c.id === state.category);
    els.archiveTitle.textContent = activeCat ? activeCat.label : "搜尋結果";
    els.archiveCount.textContent = `${list.length} items`;

    if (list.length === 0) {
      els.projectsGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.projectsGrid.innerHTML = list.map(renderArchiveRow).join("");
  }

  function openDetailModal(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = projectId;

    els.modalIcon.innerHTML = renderIconHtml(project);
    els.modalBadges.innerHTML = `
      <span class="badge badge-repo">${escapeHtml(project.categoryLabel)}</span>
      ${getProtectionBadgeHtml(project)}
      ${getStatusBadgeHtml(project)}
    `;
    els.modalTitle.textContent = project.title;
    els.modalSubtitle.textContent = project.subtitle;
    els.modalSummary.textContent = project.summary;
    if (project.preview && canAccessLinks(project)) {
      els.modalPreviewImg.src = project.preview;
      els.modalPreviewImg.alt = `${project.title} preview`;
      els.modalPreviewWrap.classList.remove("hidden");
    } else {
      els.modalPreviewImg.removeAttribute("src");
      els.modalPreviewWrap.classList.add("hidden");
    }
    els.modalHighlights.innerHTML = (project.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    els.modalTech.innerHTML = (project.tech || [])
      .map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`)
      .join("");

    if (canAccessLinks(project)) {
      const buttons = [];
      if (project.liveUrl) {
        buttons.push(`<a class="btn-link btn-link-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">前往線上網站 ↗</a>`);
      }
      if (project.repoUrl) {
        buttons.push(`<a class="btn-link btn-link-ghost" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">檢視 GitHub 原始碼</a>`);
      }
      els.modalActions.innerHTML = buttons.join("");
    } else {
      els.modalActions.innerHTML = `
        <span class="protected-hint">🔒 此專案為受保護項目，於訪客模式下隱藏網址與原始碼連結。</span>
        <button type="button" class="btn-pill" id="modalUnlockTrigger">點此輸入密碼解鎖</button>
      `;
      const trigger = document.getElementById("modalUnlockTrigger");
      if (trigger) {
        trigger.addEventListener("click", () => {
          closeDetailModal();
          openUnlockModal();
        });
      }
    }

    els.detailModal.classList.remove("hidden");
  }

  function closeDetailModal() {
    state.activeProjectId = null;
    els.detailModal.classList.add("hidden");
  }

  function openUnlockModal() {
    els.unlockError.classList.add("hidden");
    els.unlockPasswordInput.value = "";
    els.unlockModal.classList.remove("hidden");
    setTimeout(() => els.unlockPasswordInput.focus(), 50);
  }

  function closeUnlockModal() {
    els.unlockModal.classList.add("hidden");
  }

  function handleCardClick(e) {
    if (e.target.closest("a")) return;
    const card = e.target.closest("[data-project-id]");
    if (!card) return;
    openDetailModal(card.dataset.projectId);
  }

  function handleCardKeydown(e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest("[data-project-id]");
    if (!card) return;
    e.preventDefault();
    openDetailModal(card.dataset.projectId);
  }

  function bindEvents() {
    els.themeBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.unlockBtn.addEventListener("click", () => {
      if (state.unlocked) {
        state.unlocked = false;
        sessionStorage.removeItem(SESSION_UNLOCK_KEY);
        renderUnlockUI();
        renderProjects();
      } else {
        openUnlockModal();
      }
    });

    els.filterTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      state.category = btn.dataset.category || "all";
      renderFilters();
      renderProjects();
    });

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderProjects();
    });

    els.featuredGrid.addEventListener("click", handleCardClick);
    els.featuredGrid.addEventListener("keydown", handleCardKeydown);
    els.projectsGrid.addEventListener("click", handleCardClick);
    els.projectsGrid.addEventListener("keydown", handleCardKeydown);

    els.closeDetailModal.addEventListener("click", closeDetailModal);
    els.detailModal.addEventListener("click", (e) => {
      if (e.target === els.detailModal) closeDetailModal();
    });

    els.closeUnlockModal.addEventListener("click", closeUnlockModal);
    els.unlockModal.addEventListener("click", (e) => {
      if (e.target === els.unlockModal) closeUnlockModal();
    });

    els.unlockForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = els.unlockPasswordInput.value;
      const hash = await sha256Hex(input);
      if (hash === config.unlockPasswordHash) {
        state.unlocked = true;
        sessionStorage.setItem(SESSION_UNLOCK_KEY, "true");
        closeUnlockModal();
        renderUnlockUI();
        renderProjects();
      } else {
        els.unlockError.classList.remove("hidden");
        els.unlockPasswordInput.select();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDetailModal();
        closeUnlockModal();
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    renderHero();
    renderUnlockUI();
    renderFilters();
    renderProjects();
    bindEvents();
  }

  init();
})();
