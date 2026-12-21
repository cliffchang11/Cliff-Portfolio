(function () {
  const SESSION_UNLOCK_KEY = "cliff_portfolio_unlocked";
  const THEME_KEY = "cliff_portfolio_theme";

  const config = window.PORTFOLIO_CONFIG || {};
  const projects = Array.isArray(window.PROJECTS_DATA) ? window.PROJECTS_DATA : [];

  const state = {
    category: "all",
    query: "",
    unlocked: sessionStorage.getItem(SESSION_UNLOCK_KEY) === "true",
    theme: localStorage.getItem(THEME_KEY) || "dark",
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

  // Pure-JS SHA-256 fallback when crypto.subtle is unavailable (e.g. non-HTTPS localhost/file)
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
      els.unlockLabel.textContent = "已解鎖（點此鎖定）";
      els.statMode.textContent = "本人";
      els.footerModeHint.textContent = "目前為本人模式：已顯示所有專案直連網址（關閉分頁自動鎖定）";
    } else {
      els.unlockBtn.classList.remove("unlocked");
      els.unlockIcon.textContent = "🔒";
      els.unlockLabel.textContent = "訪客模式";
      els.statMode.textContent = "訪客";
      els.footerModeHint.textContent = "目前為訪客模式：私人與內部系統連結已隱藏";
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

  function renderIconHtml(project) {
    if (project.logo) {
      return `<img class="logo-img" src="${escapeHtml(project.logo)}" alt="${escapeHtml(project.title)} logo" loading="lazy" />`;
    }
    return escapeHtml(project.icon || "📁");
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
    const list = getFilteredProjects();
    if (list.length === 0) {
      els.projectsGrid.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    els.projectsGrid.innerHTML = list
      .map((p) => {
        const allowed = canAccessLinks(p);
        let actionsHtml = "";
        if (allowed) {
          const links = [];
          if (p.liveUrl) {
            links.push(`<a class="btn-link btn-link-primary" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">開啟網站 ↗</a>`);
          }
          if (p.repoUrl) {
            links.push(`<a class="btn-link btn-link-ghost" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
          }
          actionsHtml = `<div class="action-links">${links.join("")}</div>`;
        } else {
          const hint = p.visibility === "private" ? "🔒 私人專案（解鎖後可見）" : "🔒 內部系統（解鎖後可見）";
          actionsHtml = `<span class="protected-hint">${hint}</span>`;
        }

        const techHtml = (p.tech || [])
          .slice(0, 4)
          .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <article class="project-card" data-project-id="${escapeHtml(p.id)}" tabindex="0">
            <div>
              <div class="card-top">
                <div class="card-icon">${renderIconHtml(p)}</div>
                <div class="card-badges">
                  ${getProtectionBadgeHtml(p)}
                  ${getStatusBadgeHtml(p)}
                </div>
              </div>
              <h2 class="card-title">${escapeHtml(p.title)}</h2>
              <div class="card-subtitle">${escapeHtml(p.subtitle)}</div>
              <p class="card-summary">${escapeHtml(p.summary)}</p>
            </div>
            <div>
              <div class="tech-list">${techHtml}</div>
              <div class="card-actions">
                ${actionsHtml}
                <span class="detail-hint">詳情 →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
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
    els.modalHighlights.innerHTML = (project.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    els.modalTech.innerHTML = (project.tech || [])
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    if (canAccessLinks(project)) {
      const buttons = [];
      if (project.liveUrl) {
        buttons.push(`<a class="btn-link btn-link-primary" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">前往線上網站 ↗</a>`);
      }
      if (project.extraUrl) {
        buttons.push(`<a class="btn-link btn-link-ghost" href="${escapeHtml(project.extraUrl)}" target="_blank" rel="noopener noreferrer">公開版連結 ↗</a>`);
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

    els.projectsGrid.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const card = e.target.closest(".project-card");
      if (!card) return;
      openDetailModal(card.dataset.projectId);
    });

    els.projectsGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".project-card");
      if (!card) return;
      e.preventDefault();
      openDetailModal(card.dataset.projectId);
    });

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
