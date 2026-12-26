/**
 * ============================================================================
 *  LOGIKA INTERAKTIF PORTOFOLIO (DARK LAVENDER — FIGMA EDITION)
 * ============================================================================
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // State aplikasi
  const STORAGE_KEY = "portfolio_lang";
  let currentLang = localStorage.getItem(STORAGE_KEY) || DATA.defaultLang || "en";
  if (!DATA.ui[currentLang]) currentLang = "en";

  let activeCategory = "all";
  let activeView = "index"; // "index" = Figma horizontal rows | "grid" = 2-col grid
  let activeServiceIdx = 1; // Center card active by default (matching Figma)
  let activeTestimonialIdx = 0;
  let activeProjectId = null;
  let lastFocusedEl = null;
  let toastTimer = null;

  // Helper i18n
  function t(path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), DATA.ui[currentLang]) ?? "";
  }

  function pick(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[currentLang] ?? value.en ?? "";
    }
    return value ?? "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Inline SVG icons (clean, crisp, no external dependencies)
  const SERVICE_ICONS = {
    content: `<svg width="86" height="86" viewBox="0 0 86 86" fill="none">
      <rect x="16" y="14" width="42" height="58" rx="6" fill="rgba(116,86,255,0.12)" stroke="currentColor" stroke-width="2.6"/>
      <text x="24" y="34" fill="currentColor" font-family="Poppins,sans-serif" font-weight="700" font-size="13">1</text>
      <text x="24" y="49" fill="currentColor" font-family="Poppins,sans-serif" font-weight="700" font-size="13">2</text>
      <text x="24" y="64" fill="currentColor" font-family="Poppins,sans-serif" font-weight="700" font-size="13">3</text>
      <path d="M36 30H50M36 45H48M36 60H44" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linecap="round"/>
      <path d="M62 24L68 18L73 23L67 29L62 24Z" fill="currentColor"/>
      <path d="M61 25L53 60L57 68L63 60L67 29" fill="rgba(20,20,30,0.9)" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
    </svg>`,
    mobile: `<svg width="90" height="90" viewBox="0 0 90 90" fill="none">
      <rect x="18" y="12" width="38" height="66" rx="7" fill="rgba(116,86,255,0.14)" stroke="currentColor" stroke-width="2.8"/>
      <path d="M31 20H43" stroke="rgba(255,255,255,0.5)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M32 69H42" stroke="rgba(255,255,255,0.5)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M52 38C63.0457 38 72 46.9543 72 58C72 69.0457 63.0457 78 52 78C40.9543 78 32 69.0457 32 58H52V38Z" fill="currentColor" fill-opacity="0.88"/>
      <path d="M58 32C69.0457 32 78 40.9543 78 52H58V32Z" fill="#A693FF"/>
    </svg>`,
    web: `<svg width="92" height="92" viewBox="0 0 92 92" fill="none">
      <rect x="12" y="24" width="68" height="44" rx="6" fill="rgba(116,86,255,0.12)" stroke="currentColor" stroke-width="2.6"/>
      <path d="M36 74H56M46 68V74" stroke="rgba(255,255,255,0.7)" stroke-width="3" stroke-linecap="round"/>
      <rect x="20" y="14" width="28" height="22" rx="4" fill="#18162a" stroke="#A693FF" stroke-width="2.2"/>
      <circle cx="34" cy="25" r="5.5" fill="currentColor"/>
      <rect x="52" y="18" width="24" height="14" rx="3" fill="#18162a" stroke="currentColor" stroke-width="2"/>
      <path d="M22 46H52M22 54H44" stroke="rgba(255,255,255,0.6)" stroke-width="3" stroke-linecap="round"/>
      <rect x="58" y="42" width="14" height="16" rx="3" fill="rgba(116,86,255,0.35)"/>
    </svg>`,
  };

  const WHY_ICONS = {
    workaholic: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7v5l3 2"/>
      <path d="M18 3l2 2"/>
    </svg>`,
    communicative: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <path d="M8 10h8M8 14h5"/>
    </svg>`,
    cooperative: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>`,
    perfectionist: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 2l2.6 5.26 5.8.84-4.2 4.1.99 5.8L12 15.27 6.81 18l.99-5.8-4.2-4.1 5.8-.84L12 2z"/>
    </svg>`,
  };

  const TOOL_ICONS = {
    figma: `<svg width="58" height="58" viewBox="0 0 38 57" fill="none">
      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE"/>
      <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83"/>
      <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19Z" fill="#FF7262"/>
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/>
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/>
    </svg>`,
    html: `<svg width="58" height="58" viewBox="0 0 24 24" fill="none">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#E34F26"/>
      <path d="M12 3.6v16.8l6-1.6L19.4 3.6H12z" fill="#EF652A"/>
      <path d="M12 10.2H8.4L8.2 7.8H12V5.5H5.7l.6 7H12v-2.3zm0 5.9l-2.5-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z" fill="#EBEBEB"/>
      <path d="M12 10.2v2.3h2.9l-.3 2.9-2.6.7v2.4l4.7-1.3.7-7H12zm0-4.7v2.3h6.1l.2-2.3H12z" fill="#FFFFFF"/>
    </svg>`,
    css: `<svg width="58" height="58" viewBox="0 0 24 24" fill="none">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#1572B6"/>
      <path d="M12 3.6v16.8l6-1.6L19.4 3.6H12z" fill="#33A9DC"/>
      <path d="M12 10.2H7.6l.2 2.3H12v-2.3zm0-4.7H6.2l.2 2.3H12V5.5zm0 10.6l-2.5-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z" fill="#EBEBEB"/>
      <path d="M12 10.2v2.3h2.9l-.3 2.9-2.6.7v2.4l4.7-1.3.7-7H12zm0-4.7v2.3h6.1l.2-2.3H12z" fill="#FFFFFF"/>
    </svg>`,
    js: `<svg width="58" height="58" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E"/>
      <path d="M11.6 16.4c0 1.9-1.1 2.9-2.8 2.9-1.4 0-2.3-.7-2.7-1.6l1.4-.9c.3.5.6.9 1.2.9.6 0 1-.2 1-1.3v-5.7h1.9v5.7zm5.4 2.9c-1.8 0-3-.9-3.5-2l1.4-.8c.4.6.9 1.1 1.9 1.1.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.8 0-1.4 1.1-2.4 2.8-2.4 1.2 0 2.1.4 2.7 1.5l-1.4.9c-.3-.5-.6-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.2 1.1l.5.2c1.6.7 2.5 1.4 2.5 2.9 0 1.7-1.3 2.7-3.1 2.7z" fill="#111111"/>
    </svg>`,
    flutter: `<svg width="58" height="58" viewBox="0 0 24 24" fill="none">
      <path d="M14.3 2L4 12.3l3.2 3.2L20.7 2h-6.4z" fill="#47C5FB"/>
      <path d="M14.3 11.4l-5.5 5.5 3.2 3.2 2.3-2.3 6.4-6.4h-6.4z" fill="#47C5FB"/>
      <path d="M12 20.1l2.3 2.3h6.4l-5.5-5.5-3.2 3.2z" fill="#00569E"/>
      <path d="M8.8 16.9L12 13.7l3.2 3.2-3.2 3.2-3.2-3.2z" fill="#00B5F8"/>
    </svg>`,
  };

  const SOCIAL_ICONS = {
    github: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.35.78 1.05.78 2.12v3.14c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
    linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.82-2.05 3.75-2.05C21.6 8.65 22 11.3 22 14.7V21h-4v-5.6c0-1.33-.03-3.05-1.85-3.05-1.86 0-2.15 1.45-2.15 2.95V21h-4V9z"/></svg>`,
    x: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.55l-5.13-6.72L5.2 22H1.94l7.6-8.69L1.5 2h6.72l4.64 6.13L18.244 2zm-1.15 18h1.8L7.2 3.9H5.26L17.094 20z"/></svg>`,
    cv: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
  };

  function getSocialIcon(label) {
    const low = label.toLowerCase();
    if (low.includes("github")) return SOCIAL_ICONS.github;
    if (low.includes("linkedin")) return SOCIAL_ICONS.linkedin;
    if (low.includes("twitter") || low === "x" || low.startsWith("x ")) return SOCIAL_ICONS.x;
    return SOCIAL_ICONS.cv;
  }

  // DOM References
  const el = {
    header: document.getElementById("siteHeader"),
    scrollProgress: document.getElementById("scrollProgress"),
    langToggle: document.querySelector(".lang-toggle"),
    langBtns: document.querySelectorAll(".lang-btn"),
    menuToggle: document.getElementById("menuToggle"),
    mobileMenu: document.getElementById("mobileMenu"),
    brandFirst: document.getElementById("brandFirst"),
    brandLast: document.getElementById("brandLast"),
    heroName: document.getElementById("heroName"),
    footerName: document.getElementById("footerName"),
    footerYear: document.getElementById("footerYear"),
    availabilityBadge: document.getElementById("availabilityBadge"),
    availabilityText: document.getElementById("availabilityText"),
    mobileLocation: document.getElementById("mobileLocation"),
    heroClock: document.getElementById("heroClock"),
    mobileClock: document.getElementById("mobileClock"),
    heroImage: document.getElementById("heroImage"),
    heroDownloadBtn: document.getElementById("heroDownloadBtn"),
    heroSocialIcons: document.getElementById("heroSocialIcons"),
    servicesCarousel: document.getElementById("servicesCarousel"),
    servicesDots: document.getElementById("servicesDots"),
    servicesPrev: document.getElementById("servicesPrev"),
    servicesNext: document.getElementById("servicesNext"),
    statsStrip: document.getElementById("statsStrip"),
    filterTabs: document.getElementById("filterTabs"),
    viewBtns: document.querySelectorAll(".view-btn"),
    projectsContainer: document.getElementById("projectsContainer"),
    offeringEmailBtn: document.getElementById("offeringEmailBtn"),
    whyHireGrid: document.getElementById("whyHireGrid"),
    testimonialInitials: document.getElementById("testimonialInitials"),
    testimonialQuote: document.getElementById("testimonialQuote"),
    testimonialAuthor: document.getElementById("testimonialAuthor"),
    testimonialRole: document.getElementById("testimonialRole"),
    testimonialDots: document.getElementById("testimonialDots"),
    testimonialPrev: document.getElementById("testimonialPrev"),
    testimonialNext: document.getElementById("testimonialNext"),
    toolsGrid: document.getElementById("toolsGrid"),
    experienceList: document.getElementById("experienceList"),
    contactPhone: document.getElementById("contactPhone"),
    contactEmailLink: document.getElementById("contactEmailLink"),
    contactAddress: document.getElementById("contactAddress"),
    contactCopyEmail: document.getElementById("contactCopyEmail"),
    contactForm: document.getElementById("contactForm"),
    formName: document.getElementById("formName"),
    formEmail: document.getElementById("formEmail"),
    formMessage: document.getElementById("formMessage"),
    errorName: document.getElementById("errorName"),
    errorEmail: document.getElementById("errorEmail"),
    errorMessage: document.getElementById("errorMessage"),
    formSuccess: document.getElementById("formSuccess"),
    mailtoDraftLink: document.getElementById("mailtoDraftLink"),
    resetFormBtn: document.getElementById("resetFormBtn"),
    modal: document.getElementById("projectModal"),
    modalScroll: document.getElementById("modalScroll"),
    modalClose: document.getElementById("modalClose"),
    modalMetaTop: document.getElementById("modalMetaTop"),
    modalTitle: document.getElementById("modalTitle"),
    modalSubtitle: document.getElementById("modalSubtitle"),
    modalDetails: document.getElementById("modalDetails"),
    modalLinks: document.getElementById("modalLinks"),
    modalImage: document.getElementById("modalImage"),
    modalMetrics: document.getElementById("modalMetrics"),
    modalBody: document.getElementById("modalBody"),
    modalTags: document.getElementById("modalTags"),
    modalPrev: document.getElementById("modalPrev"),
    modalNext: document.getElementById("modalNext"),
    modalPrevTitle: document.getElementById("modalPrevTitle"),
    modalNextTitle: document.getElementById("modalNextTitle"),
    toast: document.getElementById("toast"),
  };

  /* ------------------------------------------------------------------------
     RENDER FUNCTIONS
     ------------------------------------------------------------------------ */

  function applyStaticStrings() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t("pageDescription"));

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const val = t(node.dataset.i18n);
      if (val) node.textContent = val;
    });

    if (el.formName) el.formName.placeholder = t("contact.namePlaceholder");
    if (el.formEmail) el.formEmail.placeholder = t("contact.emailPlaceholder");
    if (el.formMessage) el.formMessage.placeholder = t("contact.messagePlaceholder");

    if (el.langToggle) el.langToggle.setAttribute("data-lang", currentLang);
    el.langBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });
  }

  function renderProfile() {
    const p = DATA.profile;
    const parts = p.name.split(" ");
    el.brandFirst.textContent = parts[0] || p.name;
    el.brandLast.textContent = parts.length > 1 ? ` ${parts.slice(1).join(" ")}` : "";
    el.heroName.textContent = p.name;
    el.footerName.textContent = p.name;
    el.footerYear.textContent = String(new Date().getFullYear());

    el.mobileLocation.textContent = pick(p.location);
    el.heroImage.src = p.heroImage;
    el.heroImage.alt = pick(p.heroImageAlt);

    if (el.heroDownloadBtn && p.resumeUrl) {
      el.heroDownloadBtn.href = p.resumeUrl;
    }

    el.availabilityBadge.hidden = !p.availability.active;
    el.availabilityText.textContent = pick(p.availability);

    el.contactPhone.textContent = p.phone || "+62 812-3456-7890";
    el.contactPhone.href = `tel:${(p.phone || "").replace(/[^+\d]/g, "")}`;
    el.contactEmailLink.textContent = p.email;
    el.contactEmailLink.href = `mailto:${p.email}`;
    el.offeringEmailBtn.href = `mailto:${p.email}`;
    el.contactAddress.textContent = pick(p.address) || pick(p.location);

    // Hero Find Me On circles
    el.heroSocialIcons.innerHTML = DATA.socials
      .map(
        (soc) => `
      <a
        href="${escapeHtml(soc.url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="social-circle"
        aria-label="${escapeHtml(soc.label)}"
        title="${escapeHtml(soc.label)}"
      >
        ${getSocialIcon(soc.label)}
      </a>
    `
      )
      .join("");
  }

  function renderServices() {
    const list = DATA.services || [];
    if (!list.length) return;

    el.servicesCarousel.innerHTML = list
      .map(
        (srv, idx) => `
      <article
        class="service-card${idx === activeServiceIdx ? " active" : ""}"
        data-service-idx="${idx}"
        tabindex="0"
        role="button"
        aria-pressed="${idx === activeServiceIdx}"
      >
        <div class="service-icon-wrap">${SERVICE_ICONS[srv.icon] || SERVICE_ICONS.web}</div>
        <h3 class="service-title">${escapeHtml(pick(srv.title))}</h3>
        <p class="service-desc">${escapeHtml(pick(srv.description))}</p>
      </article>
    `
      )
      .join("");

    el.servicesDots.innerHTML = list
      .map(
        (srv, idx) => `
      <button
        type="button"
        class="carousel-dot${idx === activeServiceIdx ? " active" : ""}"
        data-service-dot="${idx}"
        role="tab"
        aria-selected="${idx === activeServiceIdx}"
        aria-label="${escapeHtml(pick(srv.title))}"
      ></button>
    `
      )
      .join("");

    el.servicesCarousel.querySelectorAll("[data-service-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        activeServiceIdx = Number(card.dataset.serviceIdx);
        renderServices();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activeServiceIdx = Number(card.dataset.serviceIdx);
          renderServices();
        }
      });
    });

    el.servicesDots.querySelectorAll("[data-service-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        activeServiceIdx = Number(dot.dataset.serviceDot);
        renderServices();
      });
    });
  }

  function renderStats() {
    el.statsStrip.innerHTML = DATA.stats
      .map(
        (item, idx) => `
      <div class="stat-box${item.featured || idx === 1 ? " featured" : ""}">
        <div class="stat-value tabular">${escapeHtml(item.value)}</div>
        <div class="stat-label">${escapeHtml(pick(item.label))}</div>
      </div>
    `
      )
      .join("");
  }

  function renderFilterTabs() {
    el.filterTabs.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.category === cat.id).length;
        const active = cat.id === activeCategory;
        return `
        <button
          type="button"
          role="tab"
          aria-selected="${active}"
          class="filter-tab${active ? " active" : ""}"
          data-category="${escapeHtml(cat.id)}"
        >
          <span>${escapeHtml(pick(cat.label))}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
      })
      .join("");

    el.filterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderFilterTabs();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    if (activeCategory === "all") return DATA.projects;
    return DATA.projects.filter((p) => p.category === activeCategory);
  }

  function renderProjects() {
    const items = getFilteredProjects();
    el.viewBtns.forEach((btn) => {
      const isMatch = btn.dataset.view === activeView;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    if (items.length === 0) {
      el.projectsContainer.className = "";
      el.projectsContainer.innerHTML = `<p class="empty-state">${escapeHtml(t("work.empty"))}</p>`;
      return;
    }

    if (activeView === "index") {
      // Default Figma horizontal project row cards
      el.projectsContainer.className = "projects-list";
      el.projectsContainer.innerHTML = items
        .map(
          (p) => `
        <article
          class="project-row-card"
          data-project-id="${escapeHtml(p.id)}"
          tabindex="0"
          role="button"
          aria-label="${escapeHtml(p.title)} — ${escapeHtml(t("work.openCase"))}"
        >
          <div class="project-row-media">
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(pick(p.imageAlt))}"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="project-row-info">
            <div class="project-meta mono">
              <span class="accent-text">${escapeHtml(p.index)}</span>
              <span>/</span>
              <span>${escapeHtml(pick(p.categoryLabel))}</span>
              <span>·</span>
              <span class="tabular">${escapeHtml(p.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-subtitle">${escapeHtml(pick(p.subtitle))}</p>
            <div class="tag-list">
              ${p.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
          </div>
          <div class="project-row-cta">
            <span class="btn btn-primary">${escapeHtml(t("work.openCase"))}</span>
          </div>
        </article>
      `
        )
        .join("");
    } else {
      el.projectsContainer.className = "projects-grid";
      el.projectsContainer.innerHTML = items
        .map(
          (p) => `
        <article
          class="project-card"
          data-project-id="${escapeHtml(p.id)}"
          tabindex="0"
          role="button"
          aria-label="${escapeHtml(p.title)} — ${escapeHtml(t("work.openCase"))}"
        >
          <div class="project-media">
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(pick(p.imageAlt))}"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="project-body">
            <div class="project-meta mono">
              <span class="accent-text">${escapeHtml(p.index)}</span>
              <span>/</span>
              <span>${escapeHtml(pick(p.categoryLabel))}</span>
              <span>·</span>
              <span class="tabular">${escapeHtml(p.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(p.title)}</h3>
            <p class="project-subtitle">${escapeHtml(pick(p.subtitle))}</p>
            <div class="tag-list">
              ${p.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <span class="project-cta">
              <span>${escapeHtml(t("work.openCase"))}</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </article>
      `
        )
        .join("");
    }

    el.projectsContainer.querySelectorAll("[data-project-id]").forEach((node) => {
      node.addEventListener("click", () => openProjectModal(node.dataset.projectId, node));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(node.dataset.projectId, node);
        }
      });
    });
  }

  function renderWhyHire() {
    const items = DATA.whyHireMe || [];
    el.whyHireGrid.innerHTML = items
      .map(
        (item) => `
      <div class="why-card">
        <div class="why-icon-circle">
          ${WHY_ICONS[item.icon] || WHY_ICONS.perfectionist}
        </div>
        <h3 class="why-title">${escapeHtml(pick(item.title))}</h3>
        <p class="why-desc">${escapeHtml(pick(item.description))}</p>
      </div>
    `
      )
      .join("");
  }

  function renderTestimonials() {
    const list = DATA.testimonials || [];
    if (!list.length) return;
    const item = list[activeTestimonialIdx % list.length];

    el.testimonialInitials.textContent = item.initials || "IN";
    el.testimonialQuote.textContent = pick(item.quote);
    el.testimonialAuthor.textContent = item.name;
    el.testimonialRole.textContent = pick(item.role);

    el.testimonialDots.innerHTML = list
      .map(
        (tItem, idx) => `
      <button
        type="button"
        class="carousel-dot${idx === activeTestimonialIdx ? " active" : ""}"
        data-testimonial-dot="${idx}"
        role="tab"
        aria-selected="${idx === activeTestimonialIdx}"
        aria-label="${escapeHtml(tItem.name)}"
      ></button>
    `
      )
      .join("");

    el.testimonialDots.querySelectorAll("[data-testimonial-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        activeTestimonialIdx = Number(dot.dataset.testimonialDot);
        renderTestimonials();
      });
    });
  }

  function renderTools() {
    const list = DATA.tools || [];
    el.toolsGrid.innerHTML = list
      .map(
        (tool) => `
      <div class="tool-card">
        <div class="tool-icon">${TOOL_ICONS[tool.id] || ""}</div>
        <span class="tool-name">${escapeHtml(tool.name)}</span>
      </div>
    `
      )
      .join("");
  }

  function renderExperience() {
    el.experienceList.innerHTML = DATA.experience
      .map(
        (item) => `
      <div class="exp-row">
        <div class="exp-period mono">${escapeHtml(
          currentLang === "id" ? item.periodId || item.period : item.period
        )}</div>
        <div>
          <div class="exp-role-line">
            <h3 class="exp-role">${escapeHtml(pick(item.role))}</h3>
            <span class="exp-location mono">${escapeHtml(pick(item.location))}</span>
          </div>
          <div class="exp-company">${escapeHtml(item.company)}</div>
          <p class="exp-summary">${escapeHtml(pick(item.summary))}</p>
        </div>
      </div>
    `
      )
      .join("");
  }

  function renderAll() {
    applyStaticStrings();
    renderProfile();
    renderServices();
    renderStats();
    renderFilterTabs();
    renderProjects();
    renderWhyHire();
    renderTestimonials();
    renderTools();
    renderExperience();
    if (activeProjectId) populateModal(activeProjectId);
  }

  /* ------------------------------------------------------------------------
     CAROUSEL CONTROLS
     ------------------------------------------------------------------------ */
  el.servicesPrev.addEventListener("click", () => {
    const len = (DATA.services || []).length;
    if (!len) return;
    activeServiceIdx = (activeServiceIdx - 1 + len) % len;
    renderServices();
  });

  el.servicesNext.addEventListener("click", () => {
    const len = (DATA.services || []).length;
    if (!len) return;
    activeServiceIdx = (activeServiceIdx + 1) % len;
    renderServices();
  });

  el.testimonialPrev.addEventListener("click", () => {
    const len = (DATA.testimonials || []).length;
    if (!len) return;
    activeTestimonialIdx = (activeTestimonialIdx - 1 + len) % len;
    renderTestimonials();
  });

  el.testimonialNext.addEventListener("click", () => {
    const len = (DATA.testimonials || []).length;
    if (!len) return;
    activeTestimonialIdx = (activeTestimonialIdx + 1) % len;
    renderTestimonials();
  });

  /* ------------------------------------------------------------------------
     BILINGUAL SWITCH
     ------------------------------------------------------------------------ */
  function setLanguage(lang) {
    if (!DATA.ui[lang] || lang === currentLang) return;
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);

    const main = document.getElementById("main");
    main.classList.add("lang-switching");
    clearFormErrors();
    setTimeout(() => {
      renderAll();
      main.classList.remove("lang-switching");
    }, 90);
  }

  el.langBtns.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     PROJECT VIEW TOGGLE
     ------------------------------------------------------------------------ */
  el.viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activeView === btn.dataset.view) return;
      activeView = btn.dataset.view;
      renderProjects();
    });
  });

  /* ------------------------------------------------------------------------
     CASE STUDY MODAL
     ------------------------------------------------------------------------ */
  function populateModal(projectId) {
    const idx = DATA.projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    const p = DATA.projects[idx];
    const prevP = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const nextP = DATA.projects[(idx + 1) % DATA.projects.length];

    el.modalMetaTop.textContent = `${p.index} / ${pick(p.categoryLabel)} · ${p.year}`;
    el.modalTitle.textContent = p.title;
    el.modalSubtitle.textContent = pick(p.subtitle);

    el.modalDetails.innerHTML = `
      <div>
        <span class="modal-detail-label">${escapeHtml(t("modal.role"))}</span>
        <span class="modal-detail-value">${escapeHtml(pick(p.role))}</span>
      </div>
      <div>
        <span class="modal-detail-label">${escapeHtml(t("modal.client"))}</span>
        <span class="modal-detail-value">${escapeHtml(pick(p.client))}</span>
      </div>
      <div>
        <span class="modal-detail-label">${escapeHtml(t("modal.year"))}</span>
        <span class="modal-detail-value tabular">${escapeHtml(p.year)}</span>
      </div>
    `;

    const linkButtons = [];
    if (p.links.live) {
      linkButtons.push(`
        <a href="${escapeHtml(p.links.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>${escapeHtml(t("modal.liveDemo"))}</span>
          <span aria-hidden="true">↗</span>
        </a>
      `);
    }
    if (p.links.github) {
      linkButtons.push(`
        <a href="${escapeHtml(p.links.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-white">
          <span>${escapeHtml(t("modal.sourceCode"))}</span>
          <span aria-hidden="true">↗</span>
        </a>
      `);
    }
    el.modalLinks.innerHTML = linkButtons.join("");

    el.modalImage.src = p.image;
    el.modalImage.alt = pick(p.imageAlt);

    el.modalMetrics.innerHTML = p.metrics
      .map(
        (m) => `
      <div>
        <div class="modal-metric-value">${escapeHtml(m.value)}</div>
        <div class="modal-metric-label">${escapeHtml(pick(m.label))}</div>
      </div>
    `
      )
      .join("");

    const cs = p.caseStudy;
    el.modalBody.innerHTML = `
      <div class="case-block">
        <h3>${escapeHtml(t("modal.overview"))}</h3>
        <p>${escapeHtml(pick(cs.overview))}</p>
      </div>
      <div class="case-block">
        <h3>${escapeHtml(t("modal.challenge"))}</h3>
        <p>${escapeHtml(pick(cs.challenge))}</p>
      </div>
      <div class="case-block">
        <h3>${escapeHtml(t("modal.approach"))}</h3>
        <p>${escapeHtml(pick(cs.approach))}</p>
      </div>
      <div class="case-block">
        <h3>${escapeHtml(t("modal.outcome"))}</h3>
        <p>${escapeHtml(pick(cs.outcome))}</p>
      </div>
    `;

    el.modalTags.innerHTML = p.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

    el.modalPrevTitle.textContent = prevP.title;
    el.modalNextTitle.textContent = nextP.title;
    el.modalPrev.onclick = () => switchModalProject(prevP.id);
    el.modalNext.onclick = () => switchModalProject(nextP.id);
  }

  function openProjectModal(projectId, triggerEl) {
    activeProjectId = projectId;
    lastFocusedEl = triggerEl || document.activeElement;
    populateModal(projectId);
    el.modal.hidden = false;
    el.modalScroll.scrollTop = 0;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      el.modal.classList.add("open");
      el.modalClose.focus();
    });
  }

  function switchModalProject(projectId) {
    activeProjectId = projectId;
    populateModal(projectId);
    el.modalScroll.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeProjectModal() {
    if (!activeProjectId) return;
    el.modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      el.modal.hidden = true;
      activeProjectId = null;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, 240);
  }

  el.modalClose.addEventListener("click", closeProjectModal);
  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeProjectId) closeProjectModal();
  });

  /* ------------------------------------------------------------------------
     LIVE JAKARTA CLOCK
     ------------------------------------------------------------------------ */
  function updateClock() {
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: DATA.profile.timezone || "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      const label = `${formatted} ${DATA.profile.timezoneLabel || "WIB"}`;
      el.heroClock.textContent = label;
      el.mobileClock.textContent = label;
    } catch {
      el.heroClock.textContent = "--:--";
      el.mobileClock.textContent = "--:--";
    }
  }
  updateClock();
  setInterval(updateClock, 15000);

  /* ------------------------------------------------------------------------
     COPY EMAIL & TOAST
     ------------------------------------------------------------------------ */
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    requestAnimationFrame(() => el.toast.classList.add("visible"));
    toastTimer = setTimeout(() => {
      el.toast.classList.remove("visible");
      setTimeout(() => {
        el.toast.hidden = true;
      }, 240);
    }, 2400);
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      showToast(t("toast.copied"));
    } catch {
      showToast(t("toast.copyFailed"));
    }
  }

  el.contactCopyEmail.addEventListener("click", copyEmail);

  /* ------------------------------------------------------------------------
     CONTACT FORM VALIDATION & MAILTO DRAFT
     ------------------------------------------------------------------------ */
  function clearFormErrors() {
    el.errorName.textContent = "";
    el.errorEmail.textContent = "";
    el.errorMessage.textContent = "";
    el.formName.closest(".form-field").classList.remove("has-error");
    el.formEmail.closest(".form-field").classList.remove("has-error");
    el.formMessage.closest(".form-field").classList.remove("has-error");
  }

  el.contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors();

    const name = el.formName.value.trim();
    const email = el.formEmail.value.trim();
    const message = el.formMessage.value.trim();
    let valid = true;

    if (!name) {
      el.errorName.textContent = t("contact.errors.name");
      el.formName.closest(".form-field").classList.add("has-error");
      valid = false;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      el.errorEmail.textContent = t("contact.errors.email");
      el.formEmail.closest(".form-field").classList.add("has-error");
      valid = false;
    }

    if (message.length < 10) {
      el.errorMessage.textContent = t("contact.errors.message");
      el.formMessage.closest(".form-field").classList.add("has-error");
      valid = false;
    }

    if (!valid) return;

    const subject = encodeURIComponent(
      currentLang === "id"
        ? `Pesan Portofolio dari ${name}`
        : `Portfolio Inquiry from ${name}`
    );
    const body = encodeURIComponent(`${message}\n\n—\n${name} (${email})`);
    el.mailtoDraftLink.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;

    el.contactForm.hidden = true;
    el.formSuccess.hidden = false;
  });

  el.resetFormBtn.addEventListener("click", () => {
    el.contactForm.reset();
    clearFormErrors();
    el.formSuccess.hidden = true;
    el.contactForm.hidden = false;
    el.formName.focus();
  });

  /* ------------------------------------------------------------------------
     MOBILE MENU
     ------------------------------------------------------------------------ */
  function toggleMobileMenu(forceState) {
    const isOpen =
      typeof forceState === "boolean"
        ? forceState
        : el.menuToggle.getAttribute("aria-expanded") !== "true";
    el.menuToggle.setAttribute("aria-expanded", String(isOpen));
    el.mobileMenu.hidden = !isOpen;
  }

  el.menuToggle.addEventListener("click", () => toggleMobileMenu());
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  /* ------------------------------------------------------------------------
     SCROLL HEADER, PROGRESS LINE, ACTIVE NAV & REVEAL
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollY = window.scrollY;
    el.header.classList.toggle("scrolled", scrollY > 12);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
    el.scrollProgress.style.width = `${pct}%`;
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  const navLinks = document.querySelectorAll(".site-nav .nav-link");
  const sectionIds = ["top", "services", "work", "experience"];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));
  } else {
    document.querySelectorAll(".reveal").forEach((node) => node.classList.add("is-visible"));
  }

  // Initial render
  renderAll();
})();
