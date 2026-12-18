(function () {
  "use strict";

  var data = window.CATALOG;
  if (!data || !Array.isArray(data.domains) || !Array.isArray(data.items)) return;

  var DOMAINS = data.domains;
  var TYPES = data.types;
  var FACETS = data.facets;
  var ITEMS = data.items;

  var DOMAIN_BY_ID = {};
  var CATEGORY_BY_ID = {};
  var CAT_DOMAIN = {};
  var DOMAIN_CAT_SET = {};
  var TYPE_BY_ID = {};
  var FACET_BY_ID = {};

  DOMAINS.forEach(function (domain) {
    DOMAIN_BY_ID[domain.id] = domain;
    var set = new Set();
    domain.categories.forEach(function (cat) {
      CATEGORY_BY_ID[cat.id] = cat;
      CAT_DOMAIN[cat.id] = domain.id;
      set.add(cat.id);
    });
    DOMAIN_CAT_SET[domain.id] = set;
  });
  TYPES.forEach(function (type) { TYPE_BY_ID[type.id] = type; });
  FACETS.forEach(function (facet) { FACET_BY_ID[facet.id] = facet; });

  var I18N = {
    vi: {
      pageTitle: "AI Everything — Đồ nghề AI cho mọi lĩnh vực",
      skip: "Bỏ qua điều hướng",
      heroEyebrow: "Catalog cho mọi lĩnh vực",
      heroTitle: "Mọi skill AI.<br>Một chỗ.",
      heroLede: "Đồ nghề AI cho 23 lĩnh vực: developer, content, marketing, video, thiết kế, dữ liệu và hơn thế. Tổng hợp từ GitHub và nguồn chính thức, mở thẳng về nguồn gốc.",
      fieldsShort: "lĩnh vực",
      specialtiesShort: "chuyên môn",
      items: "mục",
      updatedLabel: "cập nhật 12.2026",
      fields: "Lĩnh vực",
      allSpecialties: "Tất cả chuyên môn",
      railSpecialties: "{n} chuyên môn",
      railNote: "Mỗi thẻ mở nguồn gốc. Dùng Bộ lọc để lọc 25 loại tài nguyên và 13 thuộc tính.",
      clearFilters: "Xoá lọc",
      searchLabel: "Tìm skill, tool, MCP",
      searchPlaceholder: "Tìm skill, tool, MCP…",
      searchItems: "Mục phù hợp",
      searchTerms: "Từ khoá liên quan",
      searchEmpty: "Không tìm thấy gợi ý phù hợp.",
      searchEnter: "Enter để lọc danh mục",
      searchResultsLabel: "Gợi ý tìm kiếm",
      trendLoading: "Đang tải GitHub trending…",
      trendAdded: "Đã thêm {n} repo trending mới · {time}",
      trendNoNew: "Không có repo trending mới · {time}",
      trendError: "Không tải được GitHub trending (có thể bị giới hạn API) · {time}",
      trendRefresh: "Làm mới",
      trendHint: "Tự cập nhật từ GitHub mỗi 5 phút (tuần · tháng · năm) · bấm Làm mới để tải ngay",
      trendingNav: "Đang hot",
      trendingEyebrow: "GitHub Trending",
      trendingTitle: "Đang hot trên GitHub",
      trendingSub: "Top 30 repo AI đang hot theo ngày, tuần, tháng và năm — tự cập nhật mỗi 5 phút.",
      trendingBack: "Quay lại danh mục",
      rangeDay: "Hôm nay",
      rangeWeek: "Tuần",
      rangeMonth: "Tháng",
      rangeYear: "Năm",
      trendingUpdated: "Cập nhật {time}",
      trendingEmpty: "Chưa có dữ liệu trending cho khoảng thời gian này.",
      clearSearch: "Xoá tìm kiếm",
      filters: "Bộ lọc",
      activeFilters: "Đang lọc",
      resourceTypes: "Loại tài nguyên",
      properties: "Thuộc tính",
      clearAll: "Bỏ chọn tất cả",
      done: "Xong",
      closeFilters: "Đóng bộ lọc",
      all: "Tất cả",
      drawerKicker: "25 loại tài nguyên · 13 thuộc tính",
      domainsAria: "Lọc theo lĩnh vực",
      categoriesAria: "Lọc theo chuyên môn",
      railAria: "Bộ lọc chuyên môn",
      ghDetails: "Chi tiết repo GitHub",
      starNote: "Nếu thấy hữu ích, tặng repo một ngôi sao nhé. Chúc bạn một ngày tốt lành!",
      stars: "sao",
      forks: "fork",
      starRepo: "Tặng sao",
      forkRepo: "Fork repo",
      usage: "Hướng dẫn dùng",
      contribute: "Góp ý / đóng góp",
      footerNote: "Tổng hợp và liên kết tới nguồn gốc. Nội dung, license và nhãn hiệu thuộc về tác giả tương ứng.",
      footerStar: "Nếu thấy hữu ích, tặng repo một ngôi sao. Chúc bạn một ngày tốt lành.",
      noResultsTitle: "Không tìm thấy mục nào",
      noResultsDesc: "Thử từ khoá khác, hoặc bỏ bộ lọc để xem toàn bộ danh mục.",
      emptyCategoryTitle: "Chưa có tài nguyên cho mục này",
      emptyCategoryDesc: "Danh mục đang được cập nhật. Xem toàn bộ chuyên môn của lĩnh vực này hoặc chọn lĩnh vực khác.",
      emptyDomainTitle: "Lĩnh vực này đang được cập nhật",
      emptyDomainDesc: "Chưa có tài nguyên nào trong lĩnh vực này. Quay lại Developer hoặc chọn lĩnh vực khác.",
      viewAllSpecialties: "Xem tất cả chuyên môn",
      goDeveloper: "Về Developer",
      resetFilters: "Xoá bộ lọc",
      switchToLight: "Chuyển sang giao diện sáng",
      switchToDark: "Chuyển sang giao diện tối",
      langSwitch: "Chuyển sang tiếng Anh",
      closeDetails: "Đóng chi tiết",
      onlineNow: "đang online",
      visits: "lượt truy cập",
      presenceNote: "Số liệu mô phỏng",
      usageTitle: "Cách dùng",
      readGuide: "Đọc hướng dẫn",
      viewArchive: "Xem bản lưu",
      repoUnavailable: "Không tải được dữ liệu repo — repo có thể đã bị xoá hoặc đổi tên.",
      openGithub: "Mở trên GitHub",
      openWebsite: "Mở trang chủ",
      website: "Website",
      usageWebsite: "Mở trang chủ, tạo tài khoản và làm theo hướng dẫn trên trang.",
      usageSkill: "Mở repo, đọc SKILL.md rồi thêm skill vào agent bạn đang dùng.",
      usageAgent: "Mở repo, đọc hướng dẫn cài subagent/agent rồi thêm vào agent của bạn.",
      usageMcp: "Cài server theo README, sau đó thêm cấu hình MCP vào client (Claude Code, Cursor, Codex...).",
      usageTool: "Mở repo/trang chủ, đọc README và làm theo hướng dẫn cài đặt.",
      usageSdk: "Cài qua package manager và làm theo quickstart trong README.",
      usageFramework: "Cài qua package manager và làm theo quickstart trong README.",
      usageLibrary: "Cài qua package manager và làm theo quickstart trong README.",
      usageWorkflow: "Chạy theo README (self-host hoặc cloud) rồi kết nối vào công việc của bạn.",
      usagePlatform: "Tạo tài khoản hoặc self-host theo README; xem quickstart.",
      usageModel: "Mở model card, kiểm tra license rồi tải/chạy theo hướng dẫn.",
      usageDataset: "Mở dataset card, kiểm tra license rồi tải theo hướng dẫn.",
      usageDocs: "Mở nguồn và đọc theo thứ tự; xem phần Getting started.",
      usageTemplate: "Mở repo, copy mẫu và áp dụng vào agent/dự án của bạn.",
      usageExtension: "Cài theo README/marketplace rồi bật trong IDE/trình duyệt.",
      usagePlugin: "Cài theo README/marketplace rồi bật trong công cụ.",
      usageRule: "Mở repo, copy rule vào cấu hình agent/công cụ.",
      usagePrompt: "Mở repo, chọn prompt phù hợp và copy vào agent/công cụ.",
      usageBenchmark: "Xem README để chạy benchmark và đọc kết quả.",
      usageMemory: "Cài theo README và cấu hình làm memory layer cho agent.",
      usageHook: "Mở repo, làm theo hướng dẫn cài hook cho agent.",
      usageCommunity: "Mở repo, xem README và chọn mục phù hợp.",
      usageApi: "Xem API reference trong README để lấy endpoint và auth.",
      usageDefault: "Mở nguồn, đọc README và làm theo hướng dẫn.",
      typeMore: "+{n}"
    },
    en: {
      pageTitle: "AI Everything — AI tooling for every field",
      skip: "Skip navigation",
      heroEyebrow: "A catalog for every field",
      heroTitle: "Every AI skill.<br>One place.",
      heroLede: "AI tooling for 23 fields: development, content, marketing, video, design, data, and more. Curated from GitHub and official sources, linking straight to the origin.",
      fieldsShort: "fields",
      specialtiesShort: "specialties",
      items: "items",
      updatedLabel: "updated 12.2026",
      fields: "Fields",
      allSpecialties: "All specialties",
      railSpecialties: "{n} specialties",
      railNote: "Every card opens the source. Use Filters to narrow by 25 resource types and 13 attributes.",
      clearFilters: "Clear filters",
      searchLabel: "Search skills, tools, MCP",
      searchPlaceholder: "Search skills, tools, MCP…",
      searchItems: "Matching items",
      searchTerms: "Related keywords",
      searchEmpty: "No matching suggestions.",
      searchEnter: "Press Enter to filter the catalog",
      searchResultsLabel: "Search suggestions",
      trendLoading: "Loading GitHub trending…",
      trendAdded: "Added {n} new trending repos · {time}",
      trendNoNew: "No new trending repos · {time}",
      trendError: "Couldn't load GitHub trending (API may be rate-limited) · {time}",
      trendRefresh: "Refresh",
      trendHint: "Auto-updates from GitHub every 5 minutes (week · month · year) · press Refresh to load now",
      trendingNav: "Trending",
      trendingEyebrow: "GitHub Trending",
      trendingTitle: "Hot on GitHub",
      trendingSub: "Top 30 hot AI repos by day, week, month and year — auto-updated every 5 minutes.",
      trendingBack: "Back to catalog",
      rangeDay: "Today",
      rangeWeek: "Week",
      rangeMonth: "Month",
      rangeYear: "Year",
      trendingUpdated: "Updated {time}",
      trendingEmpty: "No trending data for this period yet.",
      clearSearch: "Clear search",
      filters: "Filters",
      activeFilters: "Active filters",
      resourceTypes: "Resource types",
      properties: "Properties",
      clearAll: "Clear all",
      done: "Done",
      closeFilters: "Close filters",
      all: "All",
      drawerKicker: "25 resource types · 13 attributes",
      domainsAria: "Filter by field",
      categoriesAria: "Filter by specialty",
      railAria: "Specialty filters",
      ghDetails: "GitHub repository details",
      starNote: "If you find this useful, leave the repo a star. Have a wonderful day!",
      stars: "stars",
      forks: "forks",
      starRepo: "Star repo",
      forkRepo: "Fork repo",
      usage: "How to use",
      contribute: "Feedback / contribute",
      footerNote: "Aggregated and linked to the original sources. Content, licenses, and trademarks belong to their respective authors.",
      footerStar: "If you find this useful, give the repo a star. Have a wonderful day.",
      noResultsTitle: "No results found",
      noResultsDesc: "Try another keyword, or clear the filters to browse the full catalog.",
      emptyCategoryTitle: "No resources here yet",
      emptyCategoryDesc: "This specialty is being updated. Browse all specialties in this field or switch to another field.",
      emptyDomainTitle: "This field is being updated",
      emptyDomainDesc: "There are no resources in this field yet. Go back to Developer or pick another field.",
      viewAllSpecialties: "View all specialties",
      goDeveloper: "Go to Developer",
      resetFilters: "Clear filters",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
      langSwitch: "Switch to Vietnamese",
      closeDetails: "Close details",
      onlineNow: "online now",
      visits: "visits",
      presenceNote: "Simulated numbers",
      usageTitle: "How to use",
      readGuide: "Read the guide",
      viewArchive: "Archived copy",
      repoUnavailable: "Couldn't load repo data — it may have been deleted or renamed.",
      openGithub: "Open on GitHub",
      openWebsite: "Open website",
      website: "Website",
      usageWebsite: "Open the site, create an account, and follow its onboarding.",
      usageSkill: "Open the repo, read SKILL.md, then add the skill to your agent.",
      usageAgent: "Open the repo, follow the install guide, then add the agent/subagent to your setup.",
      usageMcp: "Install the server from the README, then add the MCP config to your client (Claude Code, Cursor, Codex...).",
      usageTool: "Open the repo/site, read the README, and follow the installation steps.",
      usageSdk: "Install with your package manager and follow the quickstart in the README.",
      usageFramework: "Install with your package manager and follow the quickstart in the README.",
      usageLibrary: "Install with your package manager and follow the quickstart in the README.",
      usageWorkflow: "Run it from the README (self-hosted or cloud), then connect it to your workflow.",
      usagePlatform: "Create an account or self-host from the README; see the quickstart.",
      usageModel: "Open the model card, check the license, then download and run it as documented.",
      usageDataset: "Open the dataset card, check the license, then download it as documented.",
      usageDocs: "Open the source and read it in order; start with Getting started.",
      usageTemplate: "Open the repo, copy the template, and adapt it to your agent or project.",
      usageExtension: "Install from the README/marketplace and enable it in your IDE or browser.",
      usagePlugin: "Install from the README/marketplace and enable it in your tool.",
      usageRule: "Open the repo, copy the rule into your agent/tool configuration.",
      usagePrompt: "Open the repo, pick the prompt, and copy it into your agent/tool.",
      usageBenchmark: "Read the README to run the benchmark and inspect the results.",
      usageMemory: "Install from the README and configure it as the memory layer for your agent.",
      usageHook: "Open the repo and follow the install guide for agent hooks.",
      usageCommunity: "Open the repo, read the README, and pick the entries that fit.",
      usageApi: "Read the API reference in the README for endpoints and auth.",
      usageDefault: "Open the source, read the README, and follow the guide.",
      typeMore: "+{n}"
    }
  };

  var lang = "vi";
  var theme = "dark";
  var lastStats = null;

  try {
    var storedLang = localStorage.getItem("aie-lang");
    if (storedLang === "vi" || storedLang === "en") lang = storedLang;
    else if (navigator.language && navigator.language.toLowerCase().indexOf("vi") === 0) lang = "vi";
    else if (navigator.language) lang = "en";
  } catch (error) {}

  theme = document.documentElement.dataset.theme === "light" ? "light" : "dark";

  var state = {
    domain: DOMAINS[0].id,
    category: "all",
    types: [],
    facets: {},
    q: ""
  };

  var openGroups = {};

  var CAT_COUNTS = {};
  var DOMAIN_COUNTS = {};
  ITEMS.forEach(function (item, index) {
    item._index = index + 1;
    var seen = {};
    item.categories.forEach(function (cid) {
      CAT_COUNTS[cid] = (CAT_COUNTS[cid] || 0) + 1;
      var did = CAT_DOMAIN[cid];
      if (!seen[did]) {
        seen[did] = true;
        DOMAIN_COUNTS[did] = (DOMAIN_COUNTS[did] || 0) + 1;
      }
    });
    item._search = buildSearch(item);
  });

  function t(key) {
    return I18N[lang][key] || I18N.vi[key] || key;
  }

  function fmt(key, values) {
    var text = t(key);
    Object.keys(values).forEach(function (name) {
      text = text.split("{" + name + "}").join(values[name]);
    });
    return text;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function normalize(value) {
    return String(value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function normalizeWords(value) {
    return normalize(value)
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function findOption(facet, value) {
    for (var i = 0; i < facet.options.length; i += 1) {
      if (facet.options[i].id === value) return facet.options[i];
    }
    return null;
  }

  function typeName(type) {
    return lang === "vi" ? type.nameVi || type.name : type.name;
  }

  function typeShort(type) {
    return lang === "vi" ? type.nameVi || type.short : type.short;
  }

  function facetName(facet) {
    return lang === "vi" ? facet.nameVi || facet.name : facet.name;
  }

  function optionName(facet, option) {
    if (!option) return "";
    return lang === "vi" ? option.nameVi || option.name : option.name;
  }

  function itemDesc(item) {
    return lang === "vi" ? item.desc : item.descEn || item.desc;
  }

  function buildSearch(item) {
    var parts = [
      item.name,
      item.desc,
      item.descEn || "",
      item.owner,
      item.repo,
      (item.tags || []).join(" ")
    ];
    item.categories.forEach(function (cid) {
      var cat = CATEGORY_BY_ID[cid];
      var domain = DOMAIN_BY_ID[CAT_DOMAIN[cid]];
      if (cat) parts.push(cat.name, cat.code, cat.keywords);
      if (domain) parts.push(domain.name, domain.keywords);
    });
    item.types.forEach(function (tid) {
      var type = TYPE_BY_ID[tid];
      if (type) parts.push(type.name, type.nameVi, type.short);
    });
    return normalizeWords(parts.join(" "));
  }

  function hasWordPrefix(haystack, token) {
    var position = haystack.indexOf(token);
    while (position !== -1) {
      if (position === 0 || haystack.charAt(position - 1) === " ") return true;
      position = haystack.indexOf(token, position + 1);
    }
    return false;
  }

  function isRefined() {
    return (
      state.types.length > 0 ||
      Object.keys(state.facets).length > 0 ||
      state.q !== ""
    );
  }

  function isFiltered() {
    return state.category !== "all" || isRefined();
  }

  function scopeItems() {
    if (state.category !== "all") {
      return ITEMS.filter(function (item) {
        return item.categories.indexOf(state.category) !== -1;
      });
    }
    var set = DOMAIN_CAT_SET[state.domain];
    return ITEMS.filter(function (item) {
      return item.categories.some(function (cid) { return set.has(cid); });
    });
  }

  function matchFacet(item, facetId, value) {
    var raw = item.meta[facetId];
    if (Array.isArray(raw)) return raw.indexOf(value) !== -1;
    return raw === value;
  }

  function matchesRefinements(item) {
    if (state.types.length) {
      var hasType = item.types.some(function (tid) {
        return state.types.indexOf(tid) !== -1;
      });
      if (!hasType) return false;
    }
    var facetIds = Object.keys(state.facets);
    for (var i = 0; i < facetIds.length; i += 1) {
      if (!matchFacet(item, facetIds[i], state.facets[facetIds[i]])) return false;
    }
    if (state.q) {
      var tokens = state.q.split(/\s+/).filter(Boolean);
      for (var j = 0; j < tokens.length; j += 1) {
        if (!hasWordPrefix(item._search, tokens[j])) return false;
      }
    }
    return true;
  }

  var grid = document.getElementById("grid");
  var empty = document.getElementById("empty");
  var emptyTitle = document.getElementById("empty-title");
  var emptyDesc = document.getElementById("empty-desc");
  var emptyPrimary = document.getElementById("empty-primary");
  var emptySecondary = document.getElementById("empty-secondary");
  var searchEl = document.getElementById("search");
  var searchClear = document.getElementById("search-clear");
  var headSearchWrap = document.getElementById("head-search");
  var headSearchEl = document.getElementById("head-search-input");
  var headSearchClear = document.getElementById("head-search-clear");
  var headSearchResults = document.getElementById("head-search-results");
  var trendBar = document.getElementById("trend-bar");
  var trendStatus = document.getElementById("trend-status");
  var trendRefresh = document.getElementById("trend-refresh");
  var trendingNav = document.getElementById("trending-btn");
  var mainEl = document.getElementById("main");
  var trendingView = document.getElementById("trending-view");
  var trendingTabsWrap = document.getElementById("trending-tabs");
  var trendingTabs = document.querySelectorAll(".trending-tab");
  var trendingUpdated = document.getElementById("trending-updated");
  var trendingRefresh = document.getElementById("trending-refresh");
  var trendingList = document.getElementById("trending-list");
  var trendingEmpty = document.getElementById("trending-empty");
  var trendingBack = document.getElementById("trending-back");
  var domainList = document.getElementById("domain-list");
  var categoryList = document.getElementById("category-list");
  var catalogTitle = document.getElementById("catalog-title");
  var resultCount = document.getElementById("result-count");
  var resetBtn = document.getElementById("reset");
  var railDomain = document.getElementById("rail-domain");
  var railSub = document.getElementById("rail-sub");
  var activeFilters = document.getElementById("active-filters");
  var filterOpen = document.getElementById("filter-open");
  var filterCount = document.getElementById("filter-count");
  var filterDrawer = document.getElementById("filter-drawer");
  var filterBackdrop = document.getElementById("filter-backdrop");
  var filterClose = document.getElementById("filter-close");
  var filterDone = document.getElementById("filter-done");
  var facetReset = document.getElementById("facet-reset");
  var typeChips = document.getElementById("type-chips");
  var facetList = document.getElementById("facet-list");
  var langToggle = document.getElementById("lang-toggle");
  var themeToggle = document.getElementById("theme-toggle");
  var ghBtn = document.getElementById("gh-btn");
  var ghPopover = document.getElementById("gh-popover");
  var ghStars = document.getElementById("gh-stars");
  var ghForks = document.getElementById("gh-forks");
  var ghStarsInline = document.getElementById("gh-stars-inline");
  var ghWrap = ghBtn.parentElement;
  var ghOpen = false;
  var ghCloseTimer = 0;
  var drawerOpen = false;
  var drawerCloseTimer = 0;
  var lastFocus = null;
  var resourceModal = document.getElementById("resource-modal");
  var resourceBackdrop = document.getElementById("resource-backdrop");
  var resourceClose = document.getElementById("resource-close");
  var resourceIcon = document.getElementById("resource-icon");
  var resourceTitle = document.getElementById("resource-title");
  var resourceOwner = document.getElementById("resource-owner");
  var resourceDesc = document.getElementById("resource-desc");
  var resourceTypes = document.getElementById("resource-types");
  var resourceCats = document.getElementById("resource-cats");
  var resourceStats = document.getElementById("resource-stats");
  var resourceStars = document.getElementById("resource-stars");
  var resourceForks = document.getElementById("resource-forks");
  var resourceUsage = document.getElementById("resource-usage");
  var resourceGuide = document.getElementById("resource-guide");
  var resourceArchive = document.getElementById("resource-archive");
  var resourceNotice = document.getElementById("resource-notice");
  var resourceLink = document.getElementById("resource-link");
  var resourceLinkLabel = document.getElementById("resource-link-label");
  var resourceStar = document.getElementById("resource-star");
  var resourceOpen = false;
  var resourceCloseTimer = 0;
  var resourceLastFocus = null;
  var resourceRequestId = 0;
  var resourceCurrentItem = null;
  var ITEM_BY_ID = {};
  ITEMS.forEach(function (entry) { ITEM_BY_ID[entry.id] = entry; });
  var repoStatsCache = {};
  try { repoStatsCache = JSON.parse(sessionStorage.getItem("aie-resource-stats") || "{}") || {}; } catch (error) {}
  var presenceOnlineEl = document.getElementById("presence-online");
  var presenceVisitsEl = document.getElementById("presence-visits");
  var presenceOnline = 0;
  var presenceVisits = 0;
  var presenceVisitDay = "";

  var COUNTS = {
    types: {},
    facets: {}
  };
  TYPES.forEach(function (type) { COUNTS.types[type.id] = 0; });
  FACETS.forEach(function (facet) {
    COUNTS.facets[facet.id] = {};
    facet.options.forEach(function (option) { COUNTS.facets[facet.id][option.id] = 0; });
  });
  ITEMS.forEach(function (item) {
    item.types.forEach(function (tid) {
      if (COUNTS.types[tid] != null) COUNTS.types[tid] += 1;
    });
    FACETS.forEach(function (facet) {
      var raw = item.meta[facet.id];
      var values = Array.isArray(raw) ? raw : [raw];
      values.forEach(function (value) {
        if (value && COUNTS.facets[facet.id][value] != null) {
          COUNTS.facets[facet.id][value] += 1;
        }
      });
    });
  });

  function initials(name) {
    var compact = String(name).replace(/[^a-zA-Z0-9]/g, "");
    return (compact.slice(0, 2) || "AI").toUpperCase();
  }

  function iconHTML(item) {
    var icon = item.icon || { t: "avatar" };
    var fallback = "this.parentElement.classList.add('is-fallback');this.remove()";
    var inner;
    if (icon.t === "brand") {
      inner = '<img src="https://cdn.simpleicons.org/' + encodeURIComponent(icon.slug) +
        '" alt="" loading="lazy" decoding="async" onerror="' + fallback + '">';
    } else if (icon.t === "letter") {
      inner = '<span class="monogram">' + esc(icon.text) + "</span>";
    } else if (icon.t === "image") {
      inner = '<img src="' + esc(icon.src) + '" alt="" loading="lazy" decoding="async" onerror="' +
        fallback + '">';
    } else {
      inner = '<img class="avatar" src="https://github.com/' + encodeURIComponent(item.owner) +
        '.png?size=160" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="' +
        fallback + '">';
    }
    return '<span class="tile" data-initials="' + esc(initials(item.name)) + '">' + inner + "</span>";
  }

  function cardHTML(item) {
    var primary = TYPE_BY_ID[item.types[0]];
    var more = item.types.length > 1
      ? '<span class="type-more">' + esc(fmt("typeMore", { n: item.types.length - 1 })) + "</span>"
      : "";
    var typeLabel = primary ? typeShort(primary) : "";
    var color = primary ? primary.color : "neutral";
    return (
      '<button class="card" type="button" data-resource="' + esc(item.id) + '" aria-haspopup="dialog" title="' +
      esc(item.owner + "/" + item.repo) + '">' +
      '<div class="card-top">' + iconHTML(item) +
      '<span class="code">' + String(item._index).padStart(3, "0") + "</span></div>" +
      '<h3 class="card-title">' + esc(item.name) + "</h3>" +
      '<p class="card-desc">' + esc(itemDesc(item)) + "</p>" +
      '<div class="card-foot">' +
      '<span class="type" style="--c:var(--' + esc(color) + ')"><span class="dot"></span>' +
      esc(typeLabel) + more + "</span>" +
      '<span class="owner">' + esc(item.owner) + "</span>" +
      '<span class="go" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none">' +
      '<path d="M3 9 9 3M9 3H4.3M9 3v4.7" stroke="currentColor" stroke-width="1.4" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      "</div></button>"
    );
  }

  function renderDomains() {
    domainList.innerHTML = DOMAINS.map(function (domain) {
      return (
        '<button class="domain-chip" type="button" data-domain="' + esc(domain.id) +
        '" aria-pressed="' + (domain.id === state.domain ? "true" : "false") +
        '" title="' + esc(domain.categories.length + " " + t("specialtiesShort")) + '">' +
        '<span class="domain-name">' + esc(domain.name) + "</span>" +
        '<span class="domain-count">' + domain.categories.length + "</span></button>"
      );
    }).join("");
    document.getElementById("domain-total").textContent = DOMAINS.length;
  }

  function allCategoryButton(domain) {
    return (
      '<button class="role" type="button" data-category="all" aria-pressed="' +
      (state.category === "all" ? "true" : "false") + '" title="' +
      esc((DOMAIN_COUNTS[domain.id] || 0) + " " + t("items")) + '">' +
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" ' +
      'stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5" ' +
      'stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '<span class="role-name">' + esc(t("allSpecialties")) + "</span>" +
      '<span class="role-count">' + (DOMAIN_COUNTS[domain.id] || 0) + "</span></button>"
    );
  }

  function groupLabel(group) {
    return lang === "vi" ? group.nameVi || group.name : group.name;
  }

  function categoryButton(cat) {
    var count = CAT_COUNTS[cat.id] || 0;
    return (
      '<button class="role' + (count === 0 ? " is-empty" : "") + '" type="button" data-category="' +
      esc(cat.id) + '" aria-pressed="' + (state.category === cat.id ? "true" : "false") +
      '" title="' + esc(count + " " + t("items")) + '">' +
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.3l1.8 2H18a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5v-9Z" ' +
      'stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '<span class="role-name">' + esc(cat.name) + "</span>" +
      '<span class="role-count">' + count + "</span></button>"
    );
  }

  function renderCategories() {
    var domain = DOMAIN_BY_ID[state.domain];
    railDomain.textContent = domain.name;
    railSub.textContent = fmt("railSpecialties", { n: domain.categories.length });
    var html = [allCategoryButton(domain)];

    if (domain.groups && domain.groups.length) {
      var byGroup = {};
      domain.categories.forEach(function (cat) {
        if (!byGroup[cat.group]) byGroup[cat.group] = [];
        byGroup[cat.group].push(cat);
      });
      var domainOpen = openGroups[domain.id] || (openGroups[domain.id] = {});
      var active = state.category !== "all" ? CATEGORY_BY_ID[state.category] : null;
      var activeGroup = active && active.group ? active.group : null;
      if (activeGroup) domainOpen[activeGroup] = true;

      domain.groups.forEach(function (group) {
        var cats = byGroup[group.id] || [];
        if (!cats.length) return;
        var open = !!domainOpen[group.id];
        html.push(
          '<div class="role-group' + (open ? " is-open" : "") + (activeGroup === group.id ? " has-active" : "") + '">' +
          '<button class="group-head" type="button" data-group="' + esc(group.id) + '" aria-expanded="' +
          (open ? "true" : "false") + '">' +
          '<svg class="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m4 2 4 4-4 4" ' +
          'stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<span class="group-name">' + esc(groupLabel(group)) + "</span>" +
          '<span class="group-count">' + cats.length + "</span></button>" +
          '<div class="group-items"><div class="group-items-inner">' + cats.map(categoryButton).join("") + "</div></div></div>"
        );
      });

      var knownGroups = {};
      domain.groups.forEach(function (group) { knownGroups[group.id] = true; });
      domain.categories.forEach(function (cat) {
        if (!cat.group || !knownGroups[cat.group]) html.push(categoryButton(cat));
      });
    } else {
      html = html.concat(domain.categories.map(categoryButton));
    }

    categoryList.innerHTML = html.join("");
  }

  function renderFilterControls() {
    typeChips.innerHTML = TYPES.map(function (type) {
      return (
        '<button class="type-chip" type="button" data-type="' + esc(type.id) + '" aria-pressed="' +
        (state.types.indexOf(type.id) !== -1 ? "true" : "false") + '">' +
        '<span class="tdot" style="--c:var(--' + esc(type.color) + ')"></span>' +
        "<span>" + esc(typeName(type)) + "</span>" +
        '<span class="tcount">' + (COUNTS.types[type.id] || 0) + "</span></button>"
      );
    }).join("");

    facetList.innerHTML = FACETS.map(function (facet) {
      var options = ['<option value="">' + esc(t("all")) + "</option>"];
      facet.options.forEach(function (option) {
        options.push(
          '<option value="' + esc(option.id) + '">' + esc(optionName(facet, option)) +
          " (" + (COUNTS.facets[facet.id][option.id] || 0) + ")</option>"
        );
      });
      return (
        '<div class="facet-field"><label for="facet-' + esc(facet.id) + '">' +
        esc(facetName(facet)) + "</label>" +
        '<select id="facet-' + esc(facet.id) + '" data-facet="' + esc(facet.id) + '">' +
        options.join("") + "</select></div>"
      );
    }).join("");
    syncFilterControls();
  }

  function syncFilterControls() {
    var typeButtons = typeChips.querySelectorAll("[data-type]");
    for (var i = 0; i < typeButtons.length; i += 1) {
      typeButtons[i].setAttribute(
        "aria-pressed",
        state.types.indexOf(typeButtons[i].getAttribute("data-type")) !== -1 ? "true" : "false"
      );
    }
    var selects = facetList.querySelectorAll("select[data-facet]");
    for (var j = 0; j < selects.length; j += 1) {
      var id = selects[j].getAttribute("data-facet");
      selects[j].value = state.facets[id] || "";
    }
  }

  function renderActiveFilters() {
    var chips = [];
    state.types.forEach(function (tid) {
      var type = TYPE_BY_ID[tid];
      if (!type) return;
      chips.push(
        '<button class="filter-chip" type="button" data-remove-type="' + esc(tid) + '">' +
        '<span class="dot" style="--c:var(--' + esc(type.color) + ')"></span>' +
        esc(typeName(type)) + '<span class="x" aria-hidden="true">×</span></button>'
      );
    });
    Object.keys(state.facets).forEach(function (fid) {
      var facet = FACET_BY_ID[fid];
      var option = facet ? findOption(facet, state.facets[fid]) : null;
      if (!facet || !option) return;
      chips.push(
        '<button class="filter-chip" type="button" data-remove-facet="' + esc(fid) + '">' +
        esc(facetName(facet)) + ": " + esc(optionName(facet, option)) +
        '<span class="x" aria-hidden="true">×</span></button>'
      );
    });
    if (!chips.length) {
      activeFilters.hidden = true;
      activeFilters.innerHTML = '<span class="active-label">' + esc(t("activeFilters")) + "</span>";
      return;
    }
    activeFilters.hidden = false;
    activeFilters.innerHTML =
      '<span class="active-label">' + esc(t("activeFilters")) + "</span>" + chips.join("");
  }

  function updatePressed() {
    var domains = domainList.querySelectorAll("[data-domain]");
    for (var i = 0; i < domains.length; i += 1) {
      domains[i].setAttribute(
        "aria-pressed",
        !trendingOpen && domains[i].getAttribute("data-domain") === state.domain ? "true" : "false"
      );
    }
    var cats = categoryList.querySelectorAll("[data-category]");
    for (var j = 0; j < cats.length; j += 1) {
      cats[j].setAttribute(
        "aria-pressed",
        !trendingOpen && cats[j].getAttribute("data-category") === state.category ? "true" : "false"
      );
    }
  }

  function showEmpty() {
    var scopeTotal = scopeItems().length;
    var action;
    if (scopeTotal === 0 && state.category !== "all") {
      emptyTitle.textContent = t("emptyCategoryTitle");
      emptyDesc.textContent = t("emptyCategoryDesc");
      emptyPrimary.textContent = t("viewAllSpecialties");
      action = "all";
    } else if (scopeTotal === 0) {
      emptyTitle.textContent = t("emptyDomainTitle");
      emptyDesc.textContent = t("emptyDomainDesc");
      emptyPrimary.textContent = t("goDeveloper");
      action = "developer";
    } else {
      emptyTitle.textContent = t("noResultsTitle");
      emptyDesc.textContent = t("noResultsDesc");
      emptyPrimary.textContent = t("resetFilters");
      action = "reset";
    }
    emptyPrimary.dataset.action = action;
    emptySecondary.hidden = true;
    empty.hidden = false;
  }

  function updateChromeLabels() {
    document.documentElement.lang = lang === "vi" ? "vi" : "en";
    document.title = t("pageTitle");
    langToggle.textContent = lang === "vi" ? "VI" : "EN";
    langToggle.setAttribute("aria-label", t("langSwitch"));
    langToggle.title = t("langSwitch");
    var themeKey = theme === "dark" ? "switchToLight" : "switchToDark";
    themeToggle.setAttribute("aria-label", t(themeKey));
    themeToggle.title = t(themeKey);
    ghBtn.setAttribute("aria-label", t("ghDetails"));
  }

  function applyI18n() {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }
    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j += 1) {
      htmlNodes[j].innerHTML = t(htmlNodes[j].getAttribute("data-i18n-html"));
    }
    var placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    for (var k = 0; k < placeholders.length; k += 1) {
      placeholders[k].setAttribute("placeholder", t(placeholders[k].getAttribute("data-i18n-placeholder")));
    }
    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var m = 0; m < ariaNodes.length; m += 1) {
      ariaNodes[m].setAttribute("aria-label", t(ariaNodes[m].getAttribute("data-i18n-aria")));
    }
    var titles = document.querySelectorAll("[data-i18n-title]");
    for (var n = 0; n < titles.length; n += 1) {
      titles[n].setAttribute("title", t(titles[n].getAttribute("data-i18n-title")));
    }
    var groups = document.querySelectorAll("[data-i18n-group]");
    for (var p = 0; p < groups.length; p += 1) {
      groups[p].setAttribute("aria-label", t(groups[p].getAttribute("data-i18n-group")));
    }
    updateChromeLabels();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("aie-theme", theme); } catch (error) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#09090b" : "#f7f4ed");
    updateChromeLabels();
  }

  function syncURL() {
    var isDefault = state.domain === DOMAINS[0].id &&
      state.category === "all" &&
      !state.types.length &&
      !Object.keys(state.facets).length &&
      !searchEl.value.trim();
    if (isDefault) {
      try {
        if (location.hash) {
          history.replaceState(null, "", location.pathname + location.search);
        }
      } catch (error) {}
      return;
    }
    var params = new URLSearchParams();
    params.set("domain", state.domain);
    if (state.category !== "all") params.set("cat", state.category);
    if (state.types.length) params.set("types", state.types.join(","));
    Object.keys(state.facets).forEach(function (fid) {
      params.set(fid, state.facets[fid]);
    });
    if (searchEl.value.trim()) params.set("q", searchEl.value.trim());
    try {
      history.replaceState(null, "", "#" + params.toString());
    } catch (error) {}
  }

  function readURL() {
    var params = new URLSearchParams(location.hash.replace(/^#/, ""));
    var domain = params.get("domain");
    if (domain && DOMAIN_BY_ID[domain]) state.domain = domain;
    var cat = params.get("cat");
    if (cat && CATEGORY_BY_ID[cat] && CAT_DOMAIN[cat] === state.domain) state.category = cat;
    var typeParam = params.get("types");
    if (typeParam) {
      state.types = typeParam.split(",").filter(function (tid) { return !!TYPE_BY_ID[tid]; });
    }
    FACETS.forEach(function (facet) {
      var value = params.get(facet.id);
      if (value && findOption(facet, value)) state.facets[facet.id] = value;
    });
    var query = params.get("q");
    if (query) {
      searchEl.value = query;
      state.q = normalizeWords(query);
    }
  }

  function render() {
    var scope = scopeItems();
    var visible = scope.filter(matchesRefinements);
    var domain = DOMAIN_BY_ID[state.domain];
    var cat = state.category !== "all" ? CATEGORY_BY_ID[state.category] : null;

    catalogTitle.textContent = cat ? cat.name : domain.name;
    railDomain.textContent = domain.name;
    railSub.textContent = fmt("railSpecialties", { n: domain.categories.length });

    var countText;
    if (isRefined()) {
      countText = visible.length + " / " + scope.length + " " + t("items");
    } else {
      countText = scope.length + " " + t("items");
    }
    resultCount.textContent = countText;
    resetBtn.hidden = !isFiltered();
    searchClear.hidden = searchEl.value.length === 0;
    if (headSearchEl.value !== searchEl.value) headSearchEl.value = searchEl.value;
    headSearchClear.hidden = searchEl.value.length === 0;

    var activeCount = state.types.length + Object.keys(state.facets).length;
    filterCount.textContent = activeCount;
    filterCount.hidden = activeCount === 0;
    filterOpen.setAttribute(
      "aria-label",
      t("filters") + (activeCount ? " (" + activeCount + ")" : "")
    );

    grid.innerHTML = visible.map(cardHTML).join("");
    grid.hidden = visible.length === 0;
    if (visible.length === 0) {
      showEmpty();
    } else {
      empty.hidden = true;
    }

    renderActiveFilters();
    updatePressed();
    syncFilterControls();
    syncURL();
  }

  function resetFilters() {
    state.category = "all";
    state.types = [];
    state.facets = {};
    state.q = "";
    searchEl.value = "";
    render();
    searchEl.focus({ preventScroll: true });
  }

  function clearFacetFilters() {
    state.types = [];
    state.facets = {};
    render();
    syncFilterControls();
  }

  function setFetchStats() {
    if (lastStats) {
      applyRepoStats(lastStats.stars, lastStats.forks);
      return;
    }
    var cache = null;
    try { cache = JSON.parse(sessionStorage.getItem("aie-repo-stats") || "null"); } catch (error) {}
    if (cache && Date.now() - cache.t < 3600 * 1000) {
      lastStats = { stars: cache.stars, forks: cache.forks };
      applyRepoStats(cache.stars, cache.forks);
      return;
    }
    fetch("https://api.github.com/repos/BoyKa74/Vu_AI_Everything", {
      headers: { Accept: "application/vnd.github+json" }
    }).then(function (response) {
      return response.ok ? response.json() : null;
    }).then(function (repo) {
      if (!repo || typeof repo.stargazers_count !== "number") return;
      lastStats = { stars: repo.stargazers_count, forks: repo.forks_count };
      applyRepoStats(lastStats.stars, lastStats.forks);
      try {
        sessionStorage.setItem("aie-repo-stats", JSON.stringify({
          t: Date.now(), stars: lastStats.stars, forks: lastStats.forks
        }));
      } catch (error) {}
    }).catch(function () {});
  }

  function applyRepoStats(stars, forks) {
    var locale = lang === "vi" ? "vi-VN" : "en-US";
    var starText = typeof stars === "number" ? stars.toLocaleString(locale) : "—";
    var forkText = typeof forks === "number" ? forks.toLocaleString(locale) : "—";
    ghStars.textContent = starText;
    ghForks.textContent = forkText;
    if (typeof stars === "number" && stars > 0) {
      ghStarsInline.textContent = starText;
      ghStarsInline.hidden = false;
    } else {
      ghStarsInline.hidden = true;
    }
  }

  function toggleGh(force) {
    var shouldOpen = typeof force === "boolean" ? force : !ghOpen;
    if (shouldOpen === ghOpen) return;
    window.clearTimeout(ghCloseTimer);
    ghOpen = shouldOpen;
    ghBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    if (shouldOpen) {
      ghPopover.hidden = false;
      setFetchStats();
      ghStars.textContent = lastStats ? lastStats.stars.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "—";
      ghForks.textContent = lastStats ? lastStats.forks.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "—";
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          if (!ghOpen) return;
          ghPopover.classList.add("is-open");
        });
      });
    } else {
      ghPopover.classList.remove("is-open");
      ghCloseTimer = window.setTimeout(function () {
        if (!ghOpen) ghPopover.hidden = true;
      }, 170);
    }
  }

  function formatCount(value) {
    return Number(value).toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  }

  function renderPresence() {
    if (!presenceOnlineEl || !presenceVisitsEl) return;
    presenceOnlineEl.textContent = formatCount(presenceOnline);
    presenceVisitsEl.textContent = formatCount(presenceVisits);
  }

  function presenceOnlineSeed() {
    var hour = new Date().getHours();
    var peak = Math.max(0, Math.cos(((hour - 20) / 24) * Math.PI * 2));
    return Math.round(9 + peak * 8 + Math.random() * 7);
  }

  function presenceVisitSeed() {
    var launch = Date.UTC(2026, 11, 1);
    var days = Math.max(0, Math.floor((Date.now() - launch) / 86400000));
    var intraday = Math.floor((Date.now() % 86400000) / 180000);
    return 18420 + days * 137 + intraday;
  }

  function savePresenceVisits() {
    try {
      localStorage.setItem("aie-presence", JSON.stringify({
        day: presenceVisitDay,
        visits: presenceVisits
      }));
    } catch (error) {}
  }

  function scheduleOnline() {
    window.setTimeout(function () {
      var delta = Math.floor(Math.random() * 4) - 2;
      if (delta === 0) delta = Math.random() < 0.5 ? -1 : 1;
      presenceOnline = Math.max(4, Math.min(42, presenceOnline + delta));
      renderPresence();
      scheduleOnline();
    }, 7000 + Math.floor(Math.random() * 6000));
  }

  function scheduleVisits() {
    window.setTimeout(function () {
      presenceVisits += 1 + Math.floor(Math.random() * 3);
      savePresenceVisits();
      renderPresence();
      scheduleVisits();
    }, 24000 + Math.floor(Math.random() * 22000));
  }

  function initPresence() {
    if (!presenceOnlineEl || !presenceVisitsEl) return;
    var now = new Date();
    presenceVisitDay = now.toISOString().slice(0, 10);
    var stored = null;
    try { stored = JSON.parse(localStorage.getItem("aie-presence") || "null"); } catch (error) {}
    var base = presenceVisitSeed();
    if (stored && stored.day === presenceVisitDay && typeof stored.visits === "number") {
      presenceVisits = Math.max(base, stored.visits);
    } else {
      presenceVisits = base;
    }
    presenceVisits += 1;
    presenceOnline = presenceOnlineSeed();
    savePresenceVisits();
    renderPresence();
    scheduleOnline();
    scheduleVisits();
  }

  function updateBodyLock() {
    document.body.classList.toggle("is-locked", drawerOpen || resourceOpen);
  }

  function githubInfo(item) {
    var info = { host: "", isGithub: false, repo: null };
    try {
      var parsed = new URL(item.url);
      info.host = parsed.hostname.replace(/^www\./, "");
      info.isGithub = info.host === "github.com";
      if (!info.isGithub) return info;
      var parts = parsed.pathname.split("/").filter(Boolean);
      if (parts.length < 2) return info;
      var blocked = { features: 1, marketplace: 1, topics: 1, sponsors: 1, orgs: 1, settings: 1, login: 1, apps: 1, collections: 1, trending: 1 };
      if (blocked[parts[0].toLowerCase()]) return info;
      var owner = parts[0];
      var repo = parts[1].replace(/\.git$/i, "");
      info.repo = { owner: owner, repo: repo, root: "https://github.com/" + owner + "/" + repo };
    } catch (error) {}
    return info;
  }

  function usageFor(item, info) {
    if (!info.repo) return t("usageWebsite");
    var primary = item.types[0];
    var keys = {
      "ai-skill": "usageSkill", "ai-agent": "usageAgent", "mcp-server": "usageMcp",
      "ai-tool": "usageTool", "sdk": "usageSdk", "framework": "usageFramework",
      "library": "usageLibrary", "workflow": "usageWorkflow", "ai-platform": "usagePlatform",
      "ai-model": "usageModel", "dataset": "usageDataset", "documentation": "usageDocs",
      "tutorial": "usageDocs", "course": "usageDocs", "template": "usageTemplate",
      "extension": "usageExtension", "plugin": "usagePlugin", "ai-rule": "usageRule",
      "prompt": "usagePrompt", "benchmark": "usageBenchmark", "ai-memory": "usageMemory",
      "ai-hook": "usageHook", "community": "usageCommunity", "github-repo": "usageCommunity",
      "api": "usageApi"
    };
    return t(keys[primary] || "usageDefault");
  }

  function fmtNumber(value) {
    return typeof value === "number" ? value.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "—";
  }

  function setResourceStats(stats) {
    resourceStars.textContent = stats ? fmtNumber(stats.stars) : "—";
    resourceForks.textContent = stats ? fmtNumber(stats.forks) : "—";
  }

  function loadRepoStats(repo, callback) {
    var key = repo.owner + "/" + repo.repo;
    var now = Date.now();
    var cached = repoStatsCache[key];
    if (cached && now - cached.t < 3600 * 1000) {
      callback(cached);
      return;
    }
    var apiUrl = "https://api.github.com/repos/" + encodeURIComponent(repo.owner) + "/" + encodeURIComponent(repo.repo);
    fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (data) {
        if (!data || typeof data.stargazers_count !== "number") { callback(null); return; }
        var stats = { t: now, stars: data.stargazers_count, forks: data.forks_count };
        repoStatsCache[key] = stats;
        try { sessionStorage.setItem("aie-resource-stats", JSON.stringify(repoStatsCache)); } catch (error) {}
        callback(stats);
      })
      .catch(function () { callback(null); });
  }

  function renderResource(item) {
    var info = githubInfo(item);
    resourceCurrentItem = item;
    resourceIcon.innerHTML = iconHTML(item);
    resourceTitle.textContent = item.name;
    resourceDesc.textContent = itemDesc(item);
    resourceOwner.textContent = info.repo
      ? "GitHub · " + info.repo.owner + "/" + info.repo.repo
      : info.isGithub ? "GitHub" : t("website") + " · " + info.host;

    resourceTypes.innerHTML = item.types.map(function (tid) {
      var type = TYPE_BY_ID[tid];
      return '<span class="type" style="--c:var(--' + esc(type.color) + ')"><span class="dot"></span>' +
        esc(typeName(type)) + "</span>";
    }).join("");

    var cats = item.categories.slice(0, 4).map(function (cid) { return CATEGORY_BY_ID[cid]; }).filter(Boolean);
    resourceCats.innerHTML = cats.map(function (category) {
      return '<span class="resource-cat">' + esc(category.name) + "</span>";
    }).join("");
    if (item.categories.length > cats.length) {
      resourceCats.innerHTML += '<span class="resource-cat">+' + (item.categories.length - cats.length) + "</span>";
    }

    resourceLink.href = item.url;
    resourceLinkLabel.textContent = t(info.isGithub ? "openGithub" : "openWebsite");
    resourceStar.hidden = !info.repo;
    resourceGuide.hidden = !info.isGithub;
    resourceGuide.href = info.repo ? info.repo.root + "#readme" : item.url;
    resourceArchive.href = "https://web.archive.org/web/*/" + item.url;
    resourceNotice.hidden = true;
    resourceNotice.textContent = "";
    resourceUsage.textContent = usageFor(item, info);
    resourceStats.hidden = !info.repo;

    resourceRequestId += 1;
    var requestId = resourceRequestId;
    if (info.repo) {
      var cached = repoStatsCache[info.repo.owner + "/" + info.repo.repo];
      if (cached && Date.now() - cached.t < 3600 * 1000) {
        setResourceStats(cached);
      } else {
        resourceStars.textContent = "…";
        resourceForks.textContent = "…";
        loadRepoStats(info.repo, function (stats) {
          if (requestId !== resourceRequestId) return;
          setResourceStats(stats);
          if (!stats) {
            resourceNotice.textContent = t("repoUnavailable");
            resourceNotice.hidden = false;
          }
        });
      }
      resourceStar.href = info.repo.root;
    } else {
      setResourceStats(null);
    }
  }

  function openResource(id, trigger) {
    var item = ITEM_BY_ID[id];
    if (!item) return;
    window.clearTimeout(resourceCloseTimer);
    resourceOpen = true;
    resourceLastFocus = trigger || document.activeElement;
    renderResource(item);
    resourceBackdrop.hidden = false;
    resourceModal.hidden = false;
    updateBodyLock();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (!resourceOpen) return;
        resourceBackdrop.classList.add("is-open");
        resourceModal.classList.add("is-open");
      });
    });
    resourceClose.focus({ preventScroll: true });
  }

  function closeResource() {
    if (!resourceOpen) return;
    resourceOpen = false;
    resourceRequestId += 1;
    window.clearTimeout(resourceCloseTimer);
    resourceModal.classList.remove("is-open");
    resourceBackdrop.classList.remove("is-open");
    updateBodyLock();
    resourceCloseTimer = window.setTimeout(function () {
      if (!resourceOpen) {
        resourceModal.hidden = true;
        resourceBackdrop.hidden = true;
      }
    }, 210);
    if (resourceLastFocus && resourceLastFocus.focus) resourceLastFocus.focus({ preventScroll: true });
  }

  function trapResourceFocus(event) {
    if (event.key !== "Tab" || !resourceOpen) return;
    var focusable = resourceModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openDrawer() {
    if (drawerOpen) return;
    window.clearTimeout(drawerCloseTimer);
    drawerOpen = true;
    lastFocus = document.activeElement;
    filterDrawer.hidden = false;
    filterBackdrop.hidden = false;
    updateBodyLock();
    filterOpen.setAttribute("aria-expanded", "true");
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (!drawerOpen) return;
        filterDrawer.classList.add("is-open");
        filterBackdrop.classList.add("is-open");
      });
    });
    filterClose.focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    window.clearTimeout(drawerCloseTimer);
    filterDrawer.classList.remove("is-open");
    filterBackdrop.classList.remove("is-open");
    filterOpen.setAttribute("aria-expanded", "false");
    updateBodyLock();
    drawerCloseTimer = window.setTimeout(function () {
      if (!drawerOpen) {
        filterDrawer.hidden = true;
        filterBackdrop.hidden = true;
      }
    }, 330);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function trapFocus(event) {
    if (event.key !== "Tab" || !drawerOpen) return;
    var focusable = filterDrawer.querySelectorAll(
      'button, [href], select, input, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function toggleType(tid) {
    var index = state.types.indexOf(tid);
    if (index === -1) state.types.push(tid);
    else state.types.splice(index, 1);
    render();
  }

  function setFacet(fid, value) {
    if (value) state.facets[fid] = value;
    else delete state.facets[fid];
    render();
  }

  function removeType(tid) {
    var index = state.types.indexOf(tid);
    if (index !== -1) state.types.splice(index, 1);
    render();
  }

  function removeFacet(fid) {
    delete state.facets[fid];
    render();
  }

  function switchDomain(domainId) {
    if (!DOMAIN_BY_ID[domainId]) return;
    if (trendingOpen) setTrendingOpen(false);
    state.domain = domainId;
    state.category = "all";
    state.types = [];
    state.facets = {};
    state.q = "";
    searchEl.value = "";
    renderCategories();
    renderFilterControls();
    render();
  }

  function switchCategory(categoryId) {
    if (categoryId !== "all" && !CATEGORY_BY_ID[categoryId]) return;
    state.category = categoryId;
    render();
  }

  function setLanguage(nextLang) {
    lang = nextLang === "en" ? "en" : "vi";
    try { localStorage.setItem("aie-lang", lang); } catch (error) {}
    applyI18n();
    renderPresence();
    renderDomains();
    renderCategories();
    renderFilterControls();
    render();
    if (resourceOpen && resourceCurrentItem) renderResource(resourceCurrentItem);
    if (lastStats) applyRepoStats(lastStats.stars, lastStats.forks);
    if (!headSearchResults.hidden) renderHeadSearch();
    renderTrendStatus();
    renderTrending();
  }

  grid.addEventListener("click", function (event) {
    var card = event.target.closest("[data-resource]");
    if (!card) return;
    openResource(card.getAttribute("data-resource"), card);
  });

  resourceClose.addEventListener("click", closeResource);
  resourceBackdrop.addEventListener("click", closeResource);
  resourceModal.addEventListener("keydown", trapResourceFocus);

  domainList.addEventListener("click", function (event) {
    var button = event.target.closest("[data-domain]");
    if (!button) return;
    switchDomain(button.getAttribute("data-domain"));
  });

  categoryList.addEventListener("click", function (event) {
    var groupHead = event.target.closest(".group-head");
    if (groupHead) {
      var groupId = groupHead.getAttribute("data-group");
      var section = groupHead.parentElement;
      var open = groupHead.getAttribute("aria-expanded") !== "true";
      groupHead.setAttribute("aria-expanded", open ? "true" : "false");
      section.classList.toggle("is-open", open);
      var domainState = openGroups[state.domain] || (openGroups[state.domain] = {});
      domainState[groupId] = open;
      return;
    }
    var button = event.target.closest("[data-category]");
    if (!button) return;
    switchCategory(button.getAttribute("data-category"));
  });

  typeChips.addEventListener("click", function (event) {
    var button = event.target.closest("[data-type]");
    if (!button) return;
    toggleType(button.getAttribute("data-type"));
  });

  facetList.addEventListener("change", function (event) {
    var select = event.target.closest("select[data-facet]");
    if (!select) return;
    setFacet(select.getAttribute("data-facet"), select.value);
  });

  activeFilters.addEventListener("click", function (event) {
    var typeButton = event.target.closest("[data-remove-type]");
    if (typeButton) {
      removeType(typeButton.getAttribute("data-remove-type"));
      return;
    }
    var facetButton = event.target.closest("[data-remove-facet]");
    if (facetButton) removeFacet(facetButton.getAttribute("data-remove-facet"));
  });

  function globalSearchResults(query) {
    var normalized = normalizeWords(query);
    if (!normalized) return [];
    var tokens = normalized.split(/\s+/).filter(Boolean);
    var matches = [];
    for (var i = 0; i < ITEMS.length; i += 1) {
      var item = ITEMS[i];
      var ok = true;
      for (var j = 0; j < tokens.length; j += 1) {
        if (!hasWordPrefix(item._search, tokens[j])) { ok = false; break; }
      }
      if (ok) matches.push(item);
    }
    function score(entry) {
      var name = normalizeWords(entry.name);
      if (name === normalized) return 0;
      if (name.indexOf(normalized) === 0) return 1;
      if (name.indexOf(normalized) !== -1) return 2;
      return 3;
    }
    matches.sort(function (a, b) { return score(a) - score(b); });
    return matches;
  }

  function relatedSearchTerms(matches, query) {
    var tokens = normalizeWords(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    var terms = [];
    var seen = {};
    function add(term) {
      if (!term) return;
      var key = normalizeWords(term);
      if (!key || seen[key]) return;
      var hit = false;
      for (var k = 0; k < tokens.length; k += 1) {
        if (hasWordPrefix(key, tokens[k])) { hit = true; break; }
      }
      if (!hit) return;
      seen[key] = true;
      terms.push(term);
    }
    var cap = Math.min(matches.length, 60);
    for (var i = 0; i < cap; i += 1) {
      var item = matches[i];
      (item.tags || []).forEach(add);
      item.categories.forEach(function (cid) {
        var cat = CATEGORY_BY_ID[cid];
        if (cat) add(cat.name);
      });
    }
    return terms.slice(0, 8);
  }

  function closeHeadSearch() {
    headSearchResults.hidden = true;
    headSearchEl.setAttribute("aria-expanded", "false");
  }

  function scrollToCatalog() {
    var target = document.getElementById("catalog-title");
    if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderHeadSearch() {
    var query = headSearchEl.value.trim();
    if (!query) {
      closeHeadSearch();
      return;
    }
    var matches = globalSearchResults(query);
    var terms = relatedSearchTerms(matches, query);
    var html = [];
    if (matches.length) {
      html.push('<p class="hs-title">' + esc(t("searchItems")) + "</p>");
      matches.slice(0, 6).forEach(function (item) {
        var type = TYPE_BY_ID[item.types[0]];
        var cat = CATEGORY_BY_ID[item.categories[0]];
        var meta = [item.owner, type ? typeShort(type) : "", cat ? cat.name : ""].filter(Boolean).join(" · ");
        html.push(
          '<button class="hs-item" type="button" role="option" data-hs-resource="' + esc(item.id) + '">' +
          '<span class="hs-item-main"><b>' + esc(item.name) + "</b><span>" + esc(meta) + "</span></span>" +
          '<span class="hs-item-go" aria-hidden="true">↗</span></button>'
        );
      });
    }
    if (terms.length) {
      html.push('<p class="hs-title">' + esc(t("searchTerms")) + "</p>");
      html.push('<div class="hs-terms">' + terms.map(function (term) {
        return '<button class="hs-term" type="button" data-hs-term="' + esc(term) + '">' + esc(term) + "</button>";
      }).join("") + "</div>");
    }
    if (!html.length) {
      html.push('<p class="hs-empty">' + esc(t("searchEmpty")) + "</p>");
    } else {
      html.push('<p class="hs-hint">' + esc(t("searchEnter")) + "</p>");
    }
    headSearchResults.innerHTML = html.join("");
    headSearchResults.hidden = false;
    headSearchEl.setAttribute("aria-expanded", "true");
  }

  function setSearchValue(value) {
    searchEl.value = value;
    headSearchEl.value = value;
    state.q = normalizeWords(value);
  }

  function ensureSearchVisible() {
    var visible = scopeItems().filter(matchesRefinements);
    if (visible.length) return;
    var query = searchEl.value.trim();
    if (!query) return;
    var matches = globalSearchResults(query);
    if (!matches.length) return;
    var first = matches[0];
    var domainId = CAT_DOMAIN[first.categories[0]];
    if (!domainId) return;
    state.domain = domainId;
    state.category = "all";
    state.types = [];
    state.facets = {};
    renderDomains();
    renderCategories();
    renderFilterControls();
    render();
  }

  function applyHeadSearch() {
    if (trendingOpen) setTrendingOpen(false);
    setSearchValue(headSearchEl.value);
    render();
    ensureSearchVisible();
    closeHeadSearch();
    scrollToCatalog();
  }

  function openHeadSuggestion(id) {
    var item = ITEM_BY_ID[id];
    if (!item) return;
    if (trendingOpen) setTrendingOpen(false);
    var domainId = CAT_DOMAIN[item.categories[0]];
    if (domainId) {
      state.domain = domainId;
      state.category = "all";
      state.types = [];
      state.facets = {};
      state.q = "";
      searchEl.value = "";
      headSearchEl.value = "";
      renderDomains();
      renderCategories();
      renderFilterControls();
      render();
    }
    closeHeadSearch();
    openResource(id, headSearchEl);
  }

  searchEl.addEventListener("input", function () {
    state.q = normalizeWords(searchEl.value);
    render();
  });

  searchClear.addEventListener("click", function () {
    searchEl.value = "";
    state.q = "";
    render();
    searchEl.focus();
  });

  headSearchEl.addEventListener("input", function () {
    searchEl.value = headSearchEl.value;
    state.q = normalizeWords(headSearchEl.value);
    render();
    renderHeadSearch();
  });

  headSearchEl.addEventListener("focus", function () {
    if (headSearchEl.value.trim()) renderHeadSearch();
  });

  headSearchEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      applyHeadSearch();
    } else if (event.key === "Escape") {
      closeHeadSearch();
    }
  });

  headSearchClear.addEventListener("click", function () {
    setSearchValue("");
    render();
    closeHeadSearch();
    headSearchEl.focus();
  });

  headSearchResults.addEventListener("click", function (event) {
    var resource = event.target.closest("[data-hs-resource]");
    if (resource) {
      openHeadSuggestion(resource.getAttribute("data-hs-resource"));
      return;
    }
    var term = event.target.closest("[data-hs-term]");
    if (term) {
      setSearchValue(term.getAttribute("data-hs-term"));
      render();
      ensureSearchVisible();
      closeHeadSearch();
      scrollToCatalog();
    }
  });

  document.addEventListener("click", function (event) {
    if (!headSearchWrap.contains(event.target)) closeHeadSearch();
  });

  resetBtn.addEventListener("click", resetFilters);
  facetReset.addEventListener("click", clearFacetFilters);
  filterOpen.addEventListener("click", openDrawer);
  filterClose.addEventListener("click", closeDrawer);
  filterDone.addEventListener("click", closeDrawer);
  filterBackdrop.addEventListener("click", closeDrawer);
  filterDrawer.addEventListener("keydown", trapFocus);

  emptyPrimary.addEventListener("click", function () {
    var action = emptyPrimary.dataset.action;
    if (action === "developer") {
      state.domain = "developer";
      state.category = "all";
      state.types = [];
      state.facets = {};
      state.q = "";
      searchEl.value = "";
      renderDomains();
      renderCategories();
      renderFilterControls();
      render();
      searchEl.focus({ preventScroll: true });
    } else if (action === "all") {
      resetFilters();
    } else {
      resetFilters();
    }
  });

  langToggle.addEventListener("click", function () {
    setLanguage(lang === "vi" ? "en" : "vi");
  });

  themeToggle.addEventListener("click", function () {
    applyTheme(theme === "dark" ? "light" : "dark");
  });

  ghBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    toggleGh();
  });

  document.addEventListener("click", function (event) {
    if (ghOpen && !ghWrap.contains(event.target)) toggleGh(false);
  });

  window.addEventListener("hashchange", function () {
    var raw = location.hash.replace(/^#/, "");
    if (raw === "main") return;
    if (raw === "") {
      state.domain = DOMAINS[0].id;
      state.category = "all";
      state.types = [];
      state.facets = {};
      state.q = "";
      searchEl.value = "";
      renderDomains();
      renderCategories();
      renderFilterControls();
      render();
      return;
    }
    var params = new URLSearchParams(raw);
    var keys = ["domain", "cat", "types", "q"].concat(FACETS.map(function (facet) { return facet.id; }));
    var isFilterHash = keys.some(function (key) { return params.has(key); });
    if (!isFilterHash) return;
    state.domain = DOMAINS[0].id;
    state.category = "all";
    state.types = [];
    state.facets = {};
    state.q = "";
    searchEl.value = "";
    readURL();
    renderDomains();
    renderCategories();
    renderFilterControls();
    render();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (resourceOpen) {
        closeResource();
        return;
      }
      if (drawerOpen) {
        closeDrawer();
        return;
      }
      if (ghOpen) {
        toggleGh(false);
        ghBtn.focus();
        return;
      }
      if (!headSearchResults.hidden) {
        closeHeadSearch();
        return;
      }
      if (trendingOpen) {
        setTrendingOpen(false);
        return;
      }
      if (document.activeElement === searchEl) {
        if (searchEl.value) {
          searchEl.value = "";
          state.q = "";
          render();
        } else {
          searchEl.blur();
        }
      }
      return;
    }
    var target = event.target;
    var typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
    if (event.key === "/" && !typing && !drawerOpen && !resourceOpen && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      searchEl.focus();
    }
  });

  var TREND_LISTS_KEY = "aie-trending-lists-v1";
  var TREND_ITEMS_KEY = "aie-trending-items-v1";
  var TREND_REFRESH_MS = 5 * 60 * 1000;
  var TREND_MAX_SAVED = 300;
  var TREND_TOP_LIMIT = 30;
  var TREND_ADD_PER_PERIOD = 10;
  var TREND_PERIODS = ["day", "week", "month", "year"];
  var TREND_AI_RE = /\b(ai|a\.i\.|artificial[\s-]intelligence|llm|llms|gpt|chatgpt|openai|anthropic|claude|gemini|copilot|agent|agents|agentic|mcp|rag|embedding|embeddings|diffusion|flux|neural|machine[\s-]learning|deep[\s-]learning|transformer|transformers|inference|fine[\s-]?tun\w*|prompt|prompts|hugging[\s-]?face|llama|qwen|deepseek|mistral|multimodal|computer[\s-]vision|nlp|genai|generative|speech|tts|transcri\w*|whisper|vllm|ollama|autonomous|langchain|langgraph|semantic[\s-]search|text-to-\w+|image-to-\w+|video-to-\w+|vision|voice)\b/i;
  var trendingLists = { day: [], week: [], month: [], year: [] };
  var trendingUpdatedAt = 0;
  var trendingPeriod = "day";
  var trendingOpen = false;
  var trendingBusy = false;
  var trendState = { status: "loading", added: 0, time: "" };
  var TREND_HOT_INDEX = {};

  function trendTime(date) {
    try {
      return new Date(date || Date.now()).toLocaleTimeString(lang === "vi" ? "vi-VN" : "en-US", { hour: "2-digit", minute: "2-digit" });
    } catch (error) {
      return "";
    }
  }

  function renderTrendStatus() {
    if (!trendBar || !trendStatus) return;
    trendBar.classList.toggle("is-loading", trendState.status === "loading");
    trendBar.classList.toggle("is-error", trendState.status === "error");
    if (trendState.status === "loading") trendStatus.textContent = t("trendLoading");
    else if (trendState.status === "error") trendStatus.textContent = fmt("trendError", { time: trendState.time || trendTime() });
    else if (trendState.added > 0) trendStatus.textContent = fmt("trendAdded", { n: trendState.added, time: trendState.time || trendTime() });
    else trendStatus.textContent = fmt("trendNoNew", { time: trendState.time || trendTime() });
  }

  function trendRepoText(repo) {
    return ((repo.name || "") + " " + (repo.description || "") + " " + ((repo.topics || []).join(" "))).toLowerCase();
  }

  function trendVietnameseDescription(repo, period, knownTypes) {
    var text = trendRepoText(repo);
    var types = (knownTypes && knownTypes.length ? knownTypes : inferTrendTypes(text)).filter(function (tid) {
      return tid !== "github-repo";
    });
    var typeLabels = types.map(function (tid) {
      var type = TYPE_BY_ID[tid];
      return type ? type.nameVi || type.name : "";
    }).filter(Boolean);
    var periodLabels = { day: "hôm nay", week: "tuần này", month: "tháng này", year: "năm nay" };
    var periodLabel = periodLabels[period] || "gần đây";
    var topics = (repo.topics || []).filter(Boolean).slice(0, 5).map(function (topic) {
      return String(topic).replace(/[-_]+/g, " ");
    });
    var parts = [
      "Repo GitHub đang hot " + periodLabel + " (" + (typeLabels.length ? typeLabels.join(", ") : "AI") + ")"
    ];
    if (topics.length) parts.push("chủ đề: " + topics.join(", "));
    if (repo.language) parts.push("ngôn ngữ " + repo.language);
    var stars = repo.stargazers_count || 0;
    if (stars) parts.push(fmtNumber(stars) + " sao");
    return parts.join(" · ") + ".";
  }

  function inferTrendCategories(text) {
    var cats = [];
    function add(cid) {
      if (CATEGORY_BY_ID[cid] && cats.indexOf(cid) === -1) cats.push(cid);
    }
    if (/\bmcp\b/.test(text)) add("automation-mcp-integration");
    if (/\b(agent|agents|agentic|autonomous|multi-agent)\b/.test(text)) add("automation-ai-agent-development");
    if (/\b(coding|coder|code generation|ide|cursor|claude code|codex|copilot)\b/.test(text)) add("automation-ai-coding-agents");
    if (/\b(chatbot|chat bot|telegram|discord|slack|whatsapp)\b/.test(text)) add("automation-chatbot-development");
    if (/\b(video|shorts|reels|tiktok|youtube|lip sync)\b/.test(text)) add("video-ai-video-generation");
    if (/\b(image|photo|diffusion|flux|midjourney|stable diffusion|text-to-image)\b/.test(text)) add("image-text-to-image");
    if (/\b(voice|speech|tts|audio|music|sound)\b/.test(text)) add("audio-voice-generation");
    if (/\b(seo|geo|generative engine|search console|ai overview)\b/.test(text)) add("developer-seo-geo-engineer");
    if (/\b(security|pentest|vulnerability|hack|malware|red team)\b/.test(text)) add("cybersecurity-penetration-testing");
    if (/\b(browser|scrape|crawler|chrome extension)\b/.test(text)) add("automation-browser-automation");
    if (/\b(fine-tune|finetune|training|dataset|machine learning|deep learning|model|models|inference|llm)\b/.test(text)) add("developer-ai-engineer");
    if (cats.indexOf("developer-ai-engineer") === -1) add("developer-ai-engineer");
    return cats.slice(0, 4);
  }

  function inferTrendTypes(text) {
    var types = [];
    function add(tid) {
      if (TYPE_BY_ID[tid] && types.indexOf(tid) === -1) types.push(tid);
    }
    if (/\bmcp\b/.test(text)) add("mcp-server");
    if (/\b(skill|skills)\b/.test(text)) add("ai-skill");
    if (/\b(agent|agents|agentic)\b/.test(text)) add("ai-agent");
    if (/\b(plugin|plugins)\b/.test(text)) add("plugin");
    if (/\b(extension|extensions)\b/.test(text)) add("extension");
    if (/\bsdk\b/.test(text)) add("sdk");
    if (/\bapi\b/.test(text)) add("api");
    if (/\blibrary\b/.test(text)) add("library");
    if (/\bframework\b/.test(text)) add("framework");
    if (!types.length) add("ai-tool");
    add("github-repo");
    return types.slice(0, 3);
  }

  function uniqueTrendName(base, owner) {
    var taken = {};
    ITEMS.forEach(function (entry) { taken[entry.name.toLowerCase()] = true; });
    var name = base;
    if (taken[name.toLowerCase()]) name = base + " (" + owner + ")";
    var n = 2;
    while (taken[name.toLowerCase()]) {
      name = base + " (" + owner + " " + n + ")";
      n += 1;
    }
    return name;
  }

  function uniqueTrendId(fullName) {
    var base = "trend-" + fullName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    var id = base;
    var n = 2;
    while (ITEM_BY_ID[id]) {
      id = base + "-" + n;
      n += 1;
    }
    return id;
  }

  function repoKeyFromUrl(url) {
    try {
      var parsed = new URL(url);
      if (parsed.hostname.replace(/^www\./, "") !== "github.com") return "";
      var parts = parsed.pathname.split("/").filter(Boolean);
      if (parts.length < 2) return "";
      return (parts[0] + "/" + parts[1].replace(/\.git$/i, "")).toLowerCase();
    } catch (error) {
      return "";
    }
  }

  function catalogRepoKeys() {
    var keys = {};
    ITEMS.forEach(function (item) {
      var key = repoKeyFromUrl(item.url);
      if (key) keys[key] = true;
      if (item.owner && item.repo) keys[(item.owner + "/" + item.repo).toLowerCase()] = true;
    });
    return keys;
  }

  function registerCatalogItem(item) {
    item._index = ITEMS.length + 1;
    item._search = buildSearch(item);
    ITEMS.push(item);
    ITEM_BY_ID[item.id] = item;
    var seen = {};
    item.categories.forEach(function (cid) {
      CAT_COUNTS[cid] = (CAT_COUNTS[cid] || 0) + 1;
      var did = CAT_DOMAIN[cid];
      if (did && !seen[did]) {
        seen[did] = true;
        DOMAIN_COUNTS[did] = (DOMAIN_COUNTS[did] || 0) + 1;
      }
    });
    item.types.forEach(function (tid) {
      if (COUNTS.types[tid] != null) COUNTS.types[tid] += 1;
    });
    FACETS.forEach(function (facet) {
      var raw = item.meta[facet.id];
      var values = Array.isArray(raw) ? raw : [raw];
      values.forEach(function (value) {
        if (value && COUNTS.facets[facet.id][value] != null) COUNTS.facets[facet.id][value] += 1;
      });
    });
  }

  function buildTrendItem(repo, period) {
    var owner = repo.owner && repo.owner.login;
    if (!owner || !repo.name || !repo.html_url) return null;
    var text = trendRepoText(repo);
    if (!TREND_AI_RE.test(text)) return null;
    var fullName = repo.full_name || (owner + "/" + repo.name);
    var license = repo.license && repo.license.spdx_id && repo.license.spdx_id !== "NOASSERTION" ? "open-source" : "proprietary";
    var stars = repo.stargazers_count || 0;
    var popularity = stars >= 1000 ? "high" : stars >= 200 ? "medium" : "niche";
    var ai = ["any"];
    if (/\bmcp\b/.test(text)) ai.push("mcp");
    var descriptionEn = String(repo.description || "").trim() || (repo.name + " — GitHub trending repository (" + (period || "trending") + ").");
    var cats = inferTrendCategories(text);
    var types = inferTrendTypes(text);
    var descriptionVi = trendVietnameseDescription(repo, period, types);
    var tags = (repo.topics || []).filter(Boolean).slice(0, 4).map(function (topic) { return String(topic).slice(0, 24); });
    if (tags.indexOf("auto-trending") === -1) tags.unshift("auto-trending");
    if (period && tags.indexOf("trending-" + period) === -1) tags.push("trending-" + period);
    return {
      id: uniqueTrendId(fullName),
      name: uniqueTrendName(repo.name, owner),
      desc: descriptionVi,
      descEn: descriptionEn,
      url: repo.html_url,
      owner: owner,
      repo: repo.name,
      categories: cats,
      types: types,
      tags: tags,
      meta: {
        pricing: "free",
        license: license,
        provider: "community",
        platforms: ["cross-platform"],
        ai: ai,
        deployment: ["local"],
        popularity: popularity,
        verification: "official",
        security: "unaudited",
        difficulty: "intermediate",
        languages: ["en"],
        status: "active",
        updated: "2026-12"
      }
    };
  }

  function slimTrendRepo(repo) {
    var owner = repo.owner && repo.owner.login;
    return {
      full_name: repo.full_name || (owner && repo.name ? owner + "/" + repo.name : repo.name),
      name: repo.name,
      owner: { login: owner },
      html_url: repo.html_url,
      description: repo.description || "",
      topics: repo.topics || [],
      stargazers_count: repo.stargazers_count || 0,
      language: repo.language || "",
      license: repo.license && repo.license.spdx_id ? { spdx_id: repo.license.spdx_id } : null
    };
  }

  function fetchTrendingPeriod(config) {
    var since = new Date(Date.now() - config.days * 86400000).toISOString().slice(0, 10);
    var query = "created:>=" + since + " fork:false archived:false";
    var url = "https://api.github.com/search/repositories?q=" + encodeURIComponent(query) +
      "&sort=stars&order=desc&per_page=100";
    return fetch(url, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (response) {
        if (!response.ok) throw new Error("GitHub API HTTP " + response.status);
        return response.json();
      })
      .then(function (data) {
        var entries = [];
        var items = data.items || [];
        for (var i = 0; i < items.length && entries.length < TREND_TOP_LIMIT; i += 1) {
          var repo = items[i];
          if (!TREND_AI_RE.test(trendRepoText(repo))) continue;
          entries.push(slimTrendRepo(repo));
        }
        return entries;
      });
  }

  function fetchTrendingLists() {
    var configs = [
      { period: "day", days: 1 },
      { period: "week", days: 7 },
      { period: "month", days: 30 },
      { period: "year", days: 365 }
    ];
    var failed = 0;
    return Promise.all(configs.map(function (config) {
      return fetchTrendingPeriod(config)
        .then(function (list) { return { period: config.period, list: list }; })
        .catch(function () { failed += 1; return { period: config.period, list: null }; });
    })).then(function (results) {
      var lists = {};
      results.forEach(function (entry) { lists[entry.period] = entry.list; });
      return { lists: lists, failed: failed, total: configs.length };
    });
  }

  function readTrendingLists() {
    try {
      var cached = JSON.parse(localStorage.getItem(TREND_LISTS_KEY) || "null");
      if (cached && cached.t && cached.lists && typeof cached.lists === "object") return cached;
    } catch (error) {}
    return null;
  }

  function writeTrendingLists(lists) {
    try {
      localStorage.setItem(TREND_LISTS_KEY, JSON.stringify({ t: Date.now(), lists: lists }));
    } catch (error) {}
  }

  function cleanTrendItem(item) {
    var copy = {};
    Object.keys(item).forEach(function (key) {
      if (key !== "_index" && key !== "_search") copy[key] = item[key];
    });
    return copy;
  }

  function readSavedTrendingItems() {
    try {
      var list = JSON.parse(localStorage.getItem(TREND_ITEMS_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  function writeSavedTrendingItems(records) {
    try {
      localStorage.setItem(TREND_ITEMS_KEY, JSON.stringify(records));
    } catch (error) {}
  }

  function persistTrendItems(items) {
    if (!items.length) return;
    var records = readSavedTrendingItems();
    var now = Date.now();
    items.forEach(function (item) {
      records.push({ savedAt: now, item: cleanTrendItem(item) });
    });
    if (records.length > TREND_MAX_SAVED) records = records.slice(records.length - TREND_MAX_SAVED);
    writeSavedTrendingItems(records);
  }

  function restoreTrendingItems() {
    var records = readSavedTrendingItems();
    if (!records.length) return;
    var keys = catalogRepoKeys();
    var changed = false;
    records.forEach(function (record) {
      var item = record && record.item;
      if (!item || !item.id || ITEM_BY_ID[item.id]) return;
      if (!item.name || !item.url || !item.meta || !item.categories || !item.types) return;
      if (item.id.indexOf("trend-") === 0 && item.desc && item.desc === item.descEn) {
        var period = "";
        (item.tags || []).forEach(function (tag) {
          if (tag.indexOf("trending-") === 0) period = tag.slice(9);
        });
        var topics = (item.tags || []).filter(function (tag) {
          return tag !== "auto-trending" && tag.indexOf("trending-") !== 0;
        });
        item.desc = trendVietnameseDescription({
          name: item.name,
          description: item.descEn || "",
          topics: topics,
          language: "",
          stargazers_count: 0
        }, period, item.types);
        changed = true;
      }
      var key = repoKeyFromUrl(item.url);
      if (key && keys[key]) return;
      if (key) keys[key] = true;
      try {
        registerCatalogItem(item);
      } catch (error) {}
    });
    if (changed) writeSavedTrendingItems(records);
  }

  function applyTrendingLists(lists) {
    var keys = catalogRepoKeys();
    var addedItems = [];
    TREND_PERIODS.forEach(function (period) {
      var list = lists[period] || [];
      var count = 0;
      for (var i = 0; i < list.length && count < TREND_ADD_PER_PERIOD; i += 1) {
        var repo = list[i];
        var fullName = String(repo.full_name || "").toLowerCase();
        if (!fullName || keys[fullName]) continue;
        keys[fullName] = true;
        var item = buildTrendItem(repo, period);
        if (!item) continue;
        registerCatalogItem(item);
        addedItems.push(item);
        count += 1;
      }
    });
    if (addedItems.length) {
      persistTrendItems(addedItems);
      var stat = document.getElementById("stat-resources");
      if (stat) stat.textContent = ITEMS.length;
      renderDomains();
      renderCategories();
      renderFilterControls();
      render();
      if (!headSearchResults.hidden) renderHeadSearch();
    }
    return addedItems.length;
  }

  function findCatalogItemByRepoKey(fullName) {
    var key = String(fullName || "").toLowerCase();
    for (var i = 0; i < ITEMS.length; i += 1) {
      var item = ITEMS[i];
      if (repoKeyFromUrl(item.url) === key) return item;
      if (item.owner && item.repo && (item.owner + "/" + item.repo).toLowerCase() === key) return item;
    }
    return null;
  }

  function findHotRepo(fullName) {
    var key = String(fullName || "").toLowerCase();
    for (var p = 0; p < TREND_PERIODS.length; p += 1) {
      var list = trendingLists[TREND_PERIODS[p]] || [];
      for (var i = 0; i < list.length; i += 1) {
        if (String(list[i].full_name || "").toLowerCase() === key) return list[i];
      }
    }
    return null;
  }

  function openHotRepo(fullName, trigger) {
    var key = String(fullName || "").toLowerCase();
    var item = findCatalogItemByRepoKey(fullName) || TREND_HOT_INDEX[key];
    if (!item) {
      var repo = findHotRepo(fullName);
      if (!repo) return;
      item = buildTrendItem(repo, trendingPeriod);
      if (!item) return;
      TREND_HOT_INDEX[key] = item;
      if (!ITEM_BY_ID[item.id]) ITEM_BY_ID[item.id] = item;
    }
    openResource(item.id, trigger);
  }

  function renderTrending() {
    if (!trendingList) return;
    for (var tIndex = 0; tIndex < trendingTabs.length; tIndex += 1) {
      var tab = trendingTabs[tIndex];
      tab.setAttribute("aria-selected", tab.getAttribute("data-period") === trendingPeriod ? "true" : "false");
    }
    if (trendingUpdated) {
      trendingUpdated.textContent = trendingUpdatedAt ? fmt("trendingUpdated", { time: trendTime(trendingUpdatedAt) }) : "";
    }
    var list = trendingLists[trendingPeriod] || [];
    if (!list.length) {
      trendingList.innerHTML = "";
      if (trendingEmpty) {
        trendingEmpty.hidden = false;
        trendingEmpty.textContent = t("trendingEmpty");
      }
      return;
    }
    if (trendingEmpty) trendingEmpty.hidden = true;
    trendingList.innerHTML = list.map(function (repo, index) {
      var num = index + 1;
      var rank = (num < 10 ? "0" : "") + num;
      var owner = repo.owner && repo.owner.login ? repo.owner.login : "";
      var meta = [owner, repo.language || ""].filter(Boolean).join(" · ");
      var desc = lang === "vi"
        ? trendVietnameseDescription(repo, trendingPeriod)
        : (String(repo.description || "").trim() || (repo.name + " — GitHub trending repository (" + trendingPeriod + ")."));
      return (
        '<button class="hot-item" type="button" role="listitem" data-hot-repo="' + esc(repo.full_name) + '">' +
        '<span class="hot-rank">' + rank + "</span>" +
        '<span class="hot-main"><span class="hot-name">' + esc(repo.name || repo.full_name) + "</span>" +
        (meta ? '<span class="hot-meta">' + esc(meta) + "</span>" : "") +
        (desc ? '<span class="hot-desc">' + esc(desc) + "</span>" : "") +
        "</span>" +
        '<span class="hot-stars">★ ' + esc(fmtNumber(repo.stargazers_count || 0)) + "</span>" +
        '<span class="hot-go" aria-hidden="true">↗</span>' +
        "</button>"
      );
    }).join("");
  }

  function setTrendingOpen(open) {
    trendingOpen = !!open;
    if (trendingNav) {
      trendingNav.setAttribute("aria-pressed", trendingOpen ? "true" : "false");
      trendingNav.classList.toggle("is-active", trendingOpen);
    }
    if (mainEl) mainEl.classList.toggle("is-trending", trendingOpen);
    if (trendingView) trendingView.hidden = !trendingOpen;
    updatePressed();
    if (trendingOpen) {
      renderTrending();
      if (trendingView && trendingView.scrollIntoView) {
        trendingView.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function setTrendingBusy(busy) {
    trendingBusy = busy;
    if (trendRefresh) trendRefresh.disabled = busy;
    if (trendingRefresh) trendingRefresh.disabled = busy;
  }

  function loadTrending(force) {
    if (!trendBar || trendingBusy) return;
    var cached = readTrendingLists();
    if (!force && cached && Date.now() - cached.t < TREND_REFRESH_MS) {
      trendingLists = cached.lists;
      trendingUpdatedAt = cached.t;
      renderTrending();
      trendState = { status: "ready", added: 0, time: trendTime(cached.t) };
      renderTrendStatus();
      return;
    }
    setTrendingBusy(true);
    trendState = { status: "loading", added: 0, time: "" };
    renderTrendStatus();
    fetchTrendingLists().then(function (result) {
      if (result.failed === result.total) {
        trendState = { status: "error", added: 0, time: trendTime() };
      } else {
        var lists = { day: [], week: [], month: [], year: [] };
        TREND_PERIODS.forEach(function (period) {
          if (Array.isArray(result.lists[period])) lists[period] = result.lists[period];
          else if (trendingLists[period]) lists[period] = trendingLists[period];
        });
        trendingLists = lists;
        trendingUpdatedAt = Date.now();
        writeTrendingLists(trendingLists);
        var added = applyTrendingLists(trendingLists);
        renderTrending();
        trendState = { status: "ready", added: added, time: trendTime(trendingUpdatedAt) };
      }
      setTrendingBusy(false);
      renderTrendStatus();
    }).catch(function () {
      setTrendingBusy(false);
      trendState = { status: "error", added: 0, time: trendTime() };
      renderTrendStatus();
    });
  }

  function initTrending() {
    if (!trendBar) return;
    var cached = readTrendingLists();
    if (cached) {
      trendingLists = cached.lists;
      trendingUpdatedAt = cached.t;
    }
    renderTrending();
    if (trendRefresh) trendRefresh.addEventListener("click", function () { loadTrending(true); });
    if (trendingRefresh) trendingRefresh.addEventListener("click", function () { loadTrending(true); });
    if (trendingNav) trendingNav.addEventListener("click", function () { setTrendingOpen(!trendingOpen); });
    if (trendingBack) trendingBack.addEventListener("click", function () { setTrendingOpen(false); scrollToCatalog(); });
    if (trendingTabsWrap) {
      trendingTabsWrap.addEventListener("click", function (event) {
        var tab = event.target.closest("[data-period]");
        if (!tab) return;
        trendingPeriod = tab.getAttribute("data-period");
        renderTrending();
      });
    }
    if (trendingList) {
      trendingList.addEventListener("click", function (event) {
        var button = event.target.closest("[data-hot-repo]");
        if (button) openHotRepo(button.getAttribute("data-hot-repo"), button);
      });
    }
    loadTrending(false);
    window.setInterval(function () {
      if (!document.hidden) loadTrending(true);
    }, TREND_REFRESH_MS);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) loadTrending(false);
    });
  }

  applyTheme(theme);
  applyI18n();
  restoreTrendingItems();

  document.getElementById("stat-domains").textContent = DOMAINS.length;
  document.getElementById("stat-categories").textContent = Object.keys(CATEGORY_BY_ID).length;
  document.getElementById("stat-resources").textContent = ITEMS.length;

  readURL();
  renderDomains();
  renderCategories();
  renderFilterControls();
  render();
  initPresence();
  setFetchStats();
  initTrending();
})();
