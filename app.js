(() => {
  const STORAGE_KEY = "my_links_hub_state_v1";
  const THEME_KEY = "my_links_hub_theme";
  const MAX_LOCAL_FILE_BYTES = 1.5 * 1024 * 1024;

  const CATEGORIES = [
    { id: "all", label: "الكل" },
    { id: "documents", label: "مستندات وPDF" },
    { id: "tools", label: "برامج وأدوات" },
    { id: "templates", label: "قوالب وتصاميم" },
    { id: "links", label: "روابط مهمة" }
  ];

  const DEFAULT_PROFILE = {
    name: "روابط طه وهاني",
    initial: "طه",
    bio: "موقع طه وهاني لمشاركة الملفات، الأدوات، والروابط المهمة بشكل منظم مع إمكانية التحميل المباشر والنسخ السريع.",
    email: "",
    telegram: "",
    github: "",
    website: ""
  };

  const DEFAULT_ITEMS = [
    {
      id: "item-guide",
      title: "دليل البداية السريع للمكتبة",
      description: "ملف تعريفي جاهز يوضح كيف تضيف روابطك الخاصة، تعدّل اسم موقعك، وتنشره مجاناً (نموذج تجريبي قابل للتعديل).",
      category: "documents",
      type: "TXT",
      size: "2 KB",
      version: "v1.0",
      url: "",
      sampleContent: "أهلاً بك في موقعك الخاص لعرض وتحميل الروابط!\n\nيمكنك تعديل هذا الملف أو حذفه من زر «إدارة الروابط» أعلى الصفحة.\nكما يمكنك تصدير نسخة احتياطية من روابطك بصيغة JSON في أي وقت.\n",
      sampleFilename: "quick-start-guide.txt",
      downloads: 42,
      featured: true,
      createdAt: "2026-12-20T10:00:00Z"
    },
    {
      id: "item-cv-template",
      title: "قالب سيرة ذاتية عربية جاهز",
      description: "صفحة HTML أنيقة ومرتبة للسيرة الذاتية تدعم اللغة العربية (RTL) والطباعة المباشرة كملف PDF من المتصفح.",
      category: "templates",
      type: "HTML",
      size: "3 KB",
      version: "v1.2",
      url: "",
      sampleContent: "<!DOCTYPE html><html lang='ar' dir='rtl'><head><meta charset='UTF-8'><title>سيرتي الذاتية</title><style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.7;color:#111}h1{margin-bottom:4px}h2{border-bottom:1px solid #ddd;padding-bottom:6px;margin-top:28px}</style></head><body><h1>الاسم الكامل</h1><p>المسمى الوظيفي | البريد الإلكتروني | المدينة</p><h2>نبذة مختصرة</h2><p>اكتب هنا ملخصاً سريعاً عن خبراتك ومهاراتك الأساسية.</p><h2>الخبرات</h2><p>أضف خبراتك العملية هنا.</p><h2>المهارات</h2><p>مهارة 1 • مهارة 2 • مهارة 3</p></body></html>",
      sampleFilename: "arabic-cv-template.html",
      downloads: 29,
      featured: true,
      createdAt: "2026-12-18T12:00:00Z"
    },
    {
      id: "item-icons",
      title: "أيقونة شعار شخصية (SVG)",
      description: "ملف فيكتور عالي الدقة قابل للتعديل والتكبير بدون فقدان الجودة لاستخدامه في موقعك أو حساباتك.",
      category: "templates",
      type: "SVG",
      size: "1 KB",
      version: "v1.0",
      url: "",
      sampleContent: "<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'><rect width='256' height='256' rx='56' fill='#0f766e'/><path d='M84 128h88M128 84l44 44-44 44' stroke='#ffffff' stroke-width='18' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>",
      sampleFilename: "logo-mark.svg",
      downloads: 18,
      featured: false,
      createdAt: "2026-12-15T09:00:00Z"
    },
    {
      id: "item-links-json",
      title: "نموذج ملف قائمة الروابط",
      description: "ملف JSON منظم يساعدك على حفظ قائمة روابطك ومشاركتها أو إعادة استيرادها لاحقاً داخل الموقع.",
      category: "tools",
      type: "JSON",
      size: "1 KB",
      version: "v1.0",
      url: "",
      sampleContent: JSON.stringify({ site: "روابط طه وهاني", links: [{ title: "مثال 1", url: "https://example.com" }] }, null, 2),
      sampleFilename: "links-template.json",
      downloads: 14,
      featured: false,
      createdAt: "2026-12-12T14:30:00Z"
    },
    {
      id: "item-check-sheet",
      title: "جدول متابعة المهام والروابط (CSV)",
      description: "جدول جاهز يفتح مباشرة في Excel أو Google Sheets لترتيب مشاريعك وروابطك الشهرية.",
      category: "documents",
      type: "CSV",
      size: "1 KB",
      version: "v1.0",
      url: "",
      sampleContent: "\uFEFFالعنوان,التصنيف,الرابط,ملاحظات\nمثال رابط 1,روابط مهمة,https://example.com,يمكنك التعديل هنا\nمثال ملف 2,مستندات,https://example.com/file.pdf,مرجع مفيد\n",
      sampleFilename: "tasks-tracker.csv",
      downloads: 22,
      featured: false,
      createdAt: "2026-12-10T11:00:00Z"
    },
    {
      id: "item-mdn",
      title: "مرجع تطوير الويب (MDN)",
      description: "مثال لرابط خارجي مباشر: مرجع شامل وموثوق لتعلم HTML وCSS وJavaScript وبناء المواقع.",
      category: "links",
      type: "LINK",
      size: "developer.mozilla.org",
      version: "",
      url: "https://developer.mozilla.org/ar/",
      downloads: 11,
      featured: false,
      createdAt: "2026-12-08T08:00:00Z"
    }
  ];

  let state = loadState();
  let activeCategory = "all";
  let searchQuery = "";
  let sortMode = "featured";
  let manageMode = false;
  let pendingFileData = null;
  let toastTimer = null;

  const els = {
    brandMark: document.getElementById("brand-mark"),
    brandName: document.getElementById("brand-name"),
    profileAvatar: document.getElementById("profile-avatar"),
    profileTitle: document.getElementById("profile-title"),
    profileBio: document.getElementById("profile-bio"),
    socialLinks: document.getElementById("social-links"),
    statTotalItems: document.getElementById("stat-total-items"),
    statTotalDownloads: document.getElementById("stat-total-downloads"),
    footerCopy: document.getElementById("footer-copy"),
    toggleManageBtn: document.getElementById("toggle-manage-btn"),
    manageBar: document.getElementById("manage-bar"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    categoryTabs: document.getElementById("category-tabs"),
    sectionTitle: document.getElementById("section-title"),
    resultsMeta: document.getElementById("results-meta"),
    linksGrid: document.getElementById("links-grid"),
    addLinkBtn: document.getElementById("add-link-btn"),
    editProfileBtn: document.getElementById("edit-profile-btn"),
    exportJsonBtn: document.getElementById("export-json-btn"),
    importJsonBtn: document.getElementById("import-json-btn"),
    importJsonInput: document.getElementById("import-json-input"),
    resetDataBtn: document.getElementById("reset-data-btn"),
    linkModal: document.getElementById("link-modal"),
    linkModalTitle: document.getElementById("link-modal-title"),
    linkForm: document.getElementById("link-form"),
    linkId: document.getElementById("link-id"),
    linkTitle: document.getElementById("link-title"),
    linkDesc: document.getElementById("link-desc"),
    linkUrl: document.getElementById("link-url"),
    linkFileInput: document.getElementById("link-file-input"),
    attachedFileStatus: document.getElementById("attached-file-status"),
    linkCategory: document.getElementById("link-category"),
    linkType: document.getElementById("link-type"),
    linkSize: document.getElementById("link-size"),
    linkVersion: document.getElementById("link-version"),
    linkFeatured: document.getElementById("link-featured"),
    profileModal: document.getElementById("profile-modal"),
    profileForm: document.getElementById("profile-form"),
    inputProfileName: document.getElementById("input-profile-name"),
    inputProfileInitial: document.getElementById("input-profile-initial"),
    inputProfileBio: document.getElementById("input-profile-bio"),
    inputSocialEmail: document.getElementById("input-social-email"),
    inputSocialTelegram: document.getElementById("input-social-telegram"),
    inputSocialGithub: document.getElementById("input-social-github"),
    inputSocialX: document.getElementById("input-social-x"),
    toast: document.getElementById("toast")
  };

  function cloneDefaults() {
    return {
      profile: { ...DEFAULT_PROFILE },
      items: DEFAULT_ITEMS.map((item) => ({ ...item }))
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items) || !parsed.profile) {
        return cloneDefaults();
      }
      const profile = { ...DEFAULT_PROFILE, ...parsed.profile };
      if (profile.name === "مكتبة الروابط والتحميلات") {
        profile.name = DEFAULT_PROFILE.name;
        if (profile.initial === "م") profile.initial = DEFAULT_PROFILE.initial;
        if (profile.bio === "صفحتي الشخصية لمشاركة الملفات، الأدوات، والروابط المهمة بشكل منظم مع إمكانية التحميل المباشر والنسخ السريع.") {
          profile.bio = DEFAULT_PROFILE.bio;
        }
      }
      return {
        profile,
        items: parsed.items
      };
    } catch {
      return cloneDefaults();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("تعذّر الحفظ في المتصفح (ربما المساحة ممتلئة).");
    }
  }

  function sanitizeUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) return trimmed;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "http:" || parsed.protocol === "https:" || parsed.protocol === "mailto:") {
        return parsed.href;
      }
    } catch {
      return "";
    }
    return "";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBytes(bytes) {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function getCategoryLabel(id) {
    return CATEGORIES.find((c) => c.id === id)?.label || "عام";
  }

  function getIconSvg(type) {
    const upper = String(type || "").toUpperCase();
    if (upper === "LINK") {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;
    }
    if (["ZIP", "RAR", "7Z"].includes(upper)) {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8v13H3V8"></path><path d="M1 3h22v5H1z"></path><path d="M10 12h4"></path></svg>`;
    }
    if (["SVG", "PNG", "JPG", "JPEG", "WEBP"].includes(upper)) {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><path d="m21 15-5-5L5 21"></path></svg>`;
    }
    if (["HTML", "JSON", "JS", "CSS", "PY"].includes(upper)) {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
    }
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><polyline points="9 15 12 18 15 15"></polyline></svg>`;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    els.themeIconMoon.hidden = isDark;
    els.themeIconSun.hidden = !isDark;
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch {
      // ignore
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light");
    }
  }

  function renderProfile() {
    const p = state.profile;
    document.title = p.name;
    els.brandName.textContent = p.name;
    els.brandMark.textContent = p.initial || p.name.slice(0, 1);
    els.profileAvatar.textContent = p.initial || p.name.slice(0, 1);
    els.profileTitle.textContent = p.name;
    els.profileBio.textContent = p.bio;
    els.footerCopy.textContent = `© ${new Date().getFullYear()} ${p.name}`;

    const socials = [];
    if (p.email) {
      socials.push(`<a class="social-link" href="mailto:${escapeHtml(p.email)}">البريد الإلكتروني</a>`);
    }
    const tg = sanitizeUrl(p.telegram);
    if (tg) {
      socials.push(`<a class="social-link" href="${escapeHtml(tg)}" target="_blank" rel="noopener noreferrer">تيليجرام</a>`);
    }
    const gh = sanitizeUrl(p.github);
    if (gh) {
      socials.push(`<a class="social-link" href="${escapeHtml(gh)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    }
    const web = sanitizeUrl(p.website);
    if (web) {
      socials.push(`<a class="social-link" href="${escapeHtml(web)}" target="_blank" rel="noopener noreferrer">حسابي / موقعي</a>`);
    }
    els.socialLinks.innerHTML = socials.join("");
    els.socialLinks.hidden = socials.length === 0;

    const totalDownloads = state.items.reduce((sum, item) => sum + (Number(item.downloads) || 0), 0);
    els.statTotalItems.textContent = state.items.length.toLocaleString("en-US");
    els.statTotalDownloads.textContent = totalDownloads.toLocaleString("en-US");
  }

  function renderTabs() {
    els.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
      const count = cat.id === "all"
        ? state.items.length
        : state.items.filter((item) => item.category === cat.id).length;
      const isActive = cat.id === activeCategory;
      return `
        <button type="button" class="tab ${isActive ? "is-active" : ""}" data-category="${cat.id}" aria-pressed="${isActive}">
          <span>${escapeHtml(cat.label)}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  function getFilteredItems() {
    const q = searchQuery.trim().toLowerCase();
    const list = state.items.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (!q) return true;
      const hay = `${item.title} ${item.description} ${item.type} ${getCategoryLabel(item.category)} ${item.size}`.toLowerCase();
      return hay.includes(q);
    });

    return list.sort((a, b) => {
      if (sortMode === "downloads") {
        return (Number(b.downloads) || 0) - (Number(a.downloads) || 0);
      }
      if (sortMode === "title") {
        return String(a.title).localeCompare(String(b.title), "ar");
      }
      if (sortMode === "newest") {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return b.featured ? 1 : -1;
      }
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    });
  }

  function renderGrid() {
    const items = getFilteredItems();
    els.sectionTitle.textContent = activeCategory === "all" ? "جميع الروابط والملفات" : getCategoryLabel(activeCategory);
    els.resultsMeta.textContent = `${items.length} ${items.length === 1 ? "عنصر" : "عناصر"}`;

    if (items.length === 0) {
      els.linksGrid.innerHTML = `
        <div class="empty-state">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="color:var(--text-muted)">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </svg>
          <h3>لا توجد نتائج مطابقة</h3>
          <p>جرّب تعديل كلمة البحث أو اختيار تصنيف آخر${manageMode ? "، أو أضف رابطاً جديداً." : "."}</p>
          <button type="button" class="btn btn-secondary btn-sm" id="clear-filters-btn">إظهار جميع الروابط</button>
        </div>
      `;
      return;
    }

    els.linksGrid.innerHTML = items.map((item) => {
      const isExternal = !item.sampleContent && !item.fileDataUrl && Boolean(sanitizeUrl(item.url));
      const primaryLabel = isExternal && String(item.type || "").toUpperCase() === "LINK" ? "فتح الرابط" : "تحميل مباشر";
      const safeType = escapeHtml(item.type || "LINK");
      const safeMeta = [
        item.size ? `<span class="meta-item">${escapeHtml(item.size)}</span>` : "",
        item.version ? `<span class="meta-item">${escapeHtml(item.version)}</span>` : "",
        `<span class="meta-item" title="عدد التحميلات">${Number(item.downloads) || 0} تحميل</span>`
      ].filter(Boolean).join("");

      return `
        <article class="link-card">
          <div class="card-top">
            <div class="file-icon">${getIconSvg(item.type)}</div>
            <div class="card-badges">
              ${item.featured ? `<span class="badge badge-featured">مميز</span>` : ""}
              <span class="badge badge-type">${safeType}</span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <p class="card-desc">${escapeHtml(item.description)}</p>
          </div>
          <div class="card-meta">${safeMeta}</div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-action="download" data-id="${escapeHtml(item.id)}">
              ${isExternal && String(item.type || "").toUpperCase() === "LINK"
                ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`
                : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`}
              <span>${primaryLabel}</span>
            </button>
            <button type="button" class="icon-btn" data-action="copy" data-id="${escapeHtml(item.id)}" aria-label="نسخ الرابط" title="نسخ الرابط">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </button>
          </div>
          ${manageMode ? `
            <div class="admin-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-action="edit" data-id="${escapeHtml(item.id)}">تعديل</button>
              <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${escapeHtml(item.id)}">حذف</button>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");
  }

  function renderAll() {
    renderProfile();
    renderTabs();
    renderGrid();
  }

  function triggerDownload(item) {
    if (item.fileDataUrl) {
      const a = document.createElement("a");
      a.href = item.fileDataUrl;
      a.download = item.fileName || `${item.title}.${String(item.type || "bin").toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`بدأ تحميل «${item.title}»`);
    } else if (typeof item.sampleContent === "string") {
      const blob = new Blob([item.sampleContent], { type: "text/plain;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = item.sampleFilename || "sample.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      showToast(`تم تحميل «${item.title}»`);
    } else {
      const safe = sanitizeUrl(item.url);
      if (!safe) {
        showToast("هذا الرابط غير صالح، يرجى تعديله من وضع الإدارة.");
        return;
      }
      const isLinkOnly = String(item.type || "").toUpperCase() === "LINK";
      const a = document.createElement("a");
      a.href = safe;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      if (!isLinkOnly) a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(isLinkOnly ? `تم فتح «${item.title}»` : `بدأ تحميل «${item.title}»`);
    }

    item.downloads = (Number(item.downloads) || 0) + 1;
    saveState();
    renderProfile();
    renderGrid();
  }

  async function copyItemLink(item) {
    const safe = sanitizeUrl(item.url);
    const text = safe || `${window.location.href.split("#")[0]}#${item.id}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("تم نسخ الرابط إلى الحافظة");
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      showToast("تم نسخ الرابط إلى الحافظة");
    }
  }

  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  function openLinkModal(item = null) {
    pendingFileData = null;
    els.linkFileInput.value = "";
    if (item) {
      els.linkModalTitle.textContent = "تعديل الرابط";
      els.linkId.value = item.id;
      els.linkTitle.value = item.title || "";
      els.linkDesc.value = item.description || "";
      els.linkUrl.value = item.url || "";
      els.linkCategory.value = item.category || "links";
      els.linkType.value = item.type || "LINK";
      els.linkSize.value = item.size || "";
      els.linkVersion.value = item.version || "";
      els.linkFeatured.checked = Boolean(item.featured);
      els.attachedFileStatus.textContent = item.fileName
        ? `ملف مرفق حالياً: ${item.fileName}`
        : "أو إرفاق ملف محلي صغير (حتى 1.5MB)";
    } else {
      els.linkModalTitle.textContent = "إضافة رابط أو ملف جديد";
      els.linkForm.reset();
      els.linkId.value = "";
      els.attachedFileStatus.textContent = "أو إرفاق ملف محلي صغير (حتى 1.5MB)";
    }
    openModal("link-modal");
    els.linkTitle.focus();
  }

  function openProfileModal() {
    const p = state.profile;
    els.inputProfileName.value = p.name || "";
    els.inputProfileInitial.value = p.initial || "";
    els.inputProfileBio.value = p.bio || "";
    els.inputSocialEmail.value = p.email || "";
    els.inputSocialTelegram.value = p.telegram || "";
    els.inputSocialGithub.value = p.github || "";
    els.inputSocialX.value = p.website || "";
    openModal("profile-modal");
    els.inputProfileName.focus();
  }

  // Events
  els.themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  els.toggleManageBtn.addEventListener("click", () => {
    manageMode = !manageMode;
    els.manageBar.hidden = !manageMode;
    els.toggleManageBtn.classList.toggle("is-active", manageMode);
    els.toggleManageBtn.setAttribute("aria-pressed", String(manageMode));
    renderGrid();
  });

  els.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGrid();
  });

  els.sortSelect.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderGrid();
  });

  els.categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderTabs();
    renderGrid();
  });

  els.linksGrid.addEventListener("click", (e) => {
    const clearBtn = e.target.closest("#clear-filters-btn");
    if (clearBtn) {
      activeCategory = "all";
      searchQuery = "";
      els.searchInput.value = "";
      renderTabs();
      renderGrid();
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    const id = actionBtn.dataset.id;
    const item = state.items.find((x) => x.id === id);
    if (!item) return;

    const action = actionBtn.dataset.action;
    if (action === "download") triggerDownload(item);
    else if (action === "copy") copyItemLink(item);
    else if (action === "edit") openLinkModal(item);
    else if (action === "delete") {
      if (confirm(`هل تريد حذف «${item.title}»؟`)) {
        state.items = state.items.filter((x) => x.id !== id);
        saveState();
        renderAll();
        showToast("تم حذف الرابط");
      }
    }
  });

  els.addLinkBtn.addEventListener("click", () => openLinkModal());
  els.editProfileBtn.addEventListener("click", openProfileModal);

  els.linkFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_LOCAL_FILE_BYTES) {
      showToast("حجم الملف أكبر من 1.5MB — استخدم رابط تحميل خارجي.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      pendingFileData = {
        fileDataUrl: reader.result,
        fileName: file.name,
        size: formatBytes(file.size),
        type: (file.name.split(".").pop() || "FILE").toUpperCase().slice(0, 8)
      };
      els.attachedFileStatus.textContent = `جاهز للإرفاق: ${file.name} (${pendingFileData.size})`;
      if (!els.linkType.value) els.linkType.value = pendingFileData.type;
      if (!els.linkSize.value) els.linkSize.value = pendingFileData.size;
      if (!els.linkTitle.value) els.linkTitle.value = file.name.replace(/\.[^.]+$/, "");
    };
    reader.readAsDataURL(file);
  });

  els.linkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = els.linkId.value;
    const existing = id ? state.items.find((x) => x.id === id) : null;
    const rawUrl = els.linkUrl.value.trim();
    const safeUrl = sanitizeUrl(rawUrl);

    if (rawUrl && !safeUrl) {
      showToast("يرجى إدخال رابط صحيح يبدأ بـ https:// أو http://");
      return;
    }

    if (!safeUrl && !pendingFileData && !existing?.fileDataUrl && !existing?.sampleContent) {
      showToast("أدخل رابط تحميل أو اختر ملفاً محلياً.");
      return;
    }

    let derivedSize = els.linkSize.value.trim();
    if (!derivedSize && safeUrl) {
      try {
        derivedSize = new URL(safeUrl).hostname.replace(/^www\./, "");
      } catch {
        derivedSize = "";
      }
    }

    const updatedItem = {
      id: existing ? existing.id : `item-${Date.now()}`,
      title: els.linkTitle.value.trim(),
      description: els.linkDesc.value.trim(),
      category: els.linkCategory.value,
      type: (els.linkType.value.trim() || (pendingFileData ? pendingFileData.type : "LINK")).toUpperCase(),
      size: derivedSize,
      version: els.linkVersion.value.trim(),
      url: pendingFileData ? "" : safeUrl,
      featured: els.linkFeatured.checked,
      downloads: existing ? Number(existing.downloads) || 0 : 0,
      createdAt: existing ? existing.createdAt : new Date().toISOString()
    };

    if (pendingFileData) {
      updatedItem.fileDataUrl = pendingFileData.fileDataUrl;
      updatedItem.fileName = pendingFileData.fileName;
    } else if (existing?.fileDataUrl && !safeUrl) {
      updatedItem.fileDataUrl = existing.fileDataUrl;
      updatedItem.fileName = existing.fileName;
    } else if (typeof existing?.sampleContent === "string" && !safeUrl) {
      updatedItem.sampleContent = existing.sampleContent;
      updatedItem.sampleFilename = existing.sampleFilename;
    }

    if (existing) {
      state.items = state.items.map((x) => (x.id === existing.id ? updatedItem : x));
      showToast("تم تحديث الرابط بنجاح");
    } else {
      state.items.unshift(updatedItem);
      showToast("تمت إضافة الرابط الجديد");
    }

    saveState();
    closeModal("link-modal");
    renderAll();
  });

  els.profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile = {
      name: els.inputProfileName.value.trim() || DEFAULT_PROFILE.name,
      initial: els.inputProfileInitial.value.trim() || "طه",
      bio: els.inputProfileBio.value.trim(),
      email: els.inputSocialEmail.value.trim(),
      telegram: sanitizeUrl(els.inputSocialTelegram.value),
      github: sanitizeUrl(els.inputSocialGithub.value),
      website: sanitizeUrl(els.inputSocialX.value)
    };
    saveState();
    closeModal("profile-modal");
    renderProfile();
    showToast("تم حفظ بيانات الموقع");
  });

  els.exportJsonBtn.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-links-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("تم تصدير نسخة احتياطية (JSON)");
  });

  els.importJsonBtn.addEventListener("click", () => els.importJsonInput.click());

  els.importJsonInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.items)) throw new Error("invalid");
        state = {
          profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
          items: parsed.items
        };
        saveState();
        renderAll();
        showToast("تم استيراد الروابط بنجاح");
      } catch {
        showToast("ملف JSON غير صالح.");
      } finally {
        e.target.value = "";
      }
    };
    reader.readAsText(file, "utf-8");
  });

  els.resetDataBtn.addEventListener("click", () => {
    if (!confirm("هل تريد استعادة الروابط التجريبية الافتراضية؟ سيتم استبدال التعديلات الحالية.")) return;
    state = cloneDefaults();
    saveState();
    activeCategory = "all";
    searchQuery = "";
    els.searchInput.value = "";
    renderAll();
    showToast("تمت استعادة البيانات الافتراضية");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.linkModal.hidden) closeModal("link-modal");
      if (!els.profileModal.hidden) closeModal("profile-modal");
    }
  });

  initTheme();
  renderAll();
})();
