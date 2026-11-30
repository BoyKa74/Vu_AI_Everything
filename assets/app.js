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
      typeMore: "+{n}"
    }
  };

  var lang = "vi";
  var theme = "dark";
  var firstRender = true;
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
    FACETS.forEach(function (facet) {
      var raw = item.meta[facet.id];
      var values = Array.isArray(raw) ? raw : [raw];
      values.forEach(function (value) {
        if (!value) return;
        var option = findOption(facet, value);
        parts.push(value);
        if (option) parts.push(option.name, option.nameVi);
      });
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
  var drawerOpen = false;
  var lastFocus = null;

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
      '<a class="card" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer" title="' +
      esc(item.owner + "/" + item.repo) + '" style="--i:' + Math.min(item._index, 18) + '">' +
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
      "</div></a>"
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

  function renderCategories() {
    var domain = DOMAIN_BY_ID[state.domain];
    railDomain.textContent = domain.name;
    railSub.textContent = fmt("railSpecialties", { n: domain.categories.length });
    var html = [allCategoryButton(domain)];
    domain.categories.forEach(function (cat) {
      var count = CAT_COUNTS[cat.id] || 0;
      html.push(
        '<button class="role' + (count === 0 ? " is-empty" : "") + '" type="button" data-category="' +
        esc(cat.id) + '" aria-pressed="' + (state.category === cat.id ? "true" : "false") +
        '" title="' + esc(count + " " + t("items")) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3.3l1.8 2H18a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5v-9Z" ' +
        'stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
        '<span class="role-name">' + esc(cat.name) + "</span>" +
        '<span class="role-count">' + count + "</span></button>"
      );
    });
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
        domains[i].getAttribute("data-domain") === state.domain ? "true" : "false"
      );
    }
    var cats = categoryList.querySelectorAll("[data-category]");
    for (var j = 0; j < cats.length; j += 1) {
      cats[j].setAttribute(
        "aria-pressed",
        cats[j].getAttribute("data-category") === state.category ? "true" : "false"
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

    if (firstRender) {
      firstRender = false;
      grid.classList.add("is-first");
      window.setTimeout(function () { grid.classList.remove("is-first"); }, 1300);
    }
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
    var shouldOpen = typeof force === "boolean" ? force : ghPopover.hidden;
    ghPopover.hidden = !shouldOpen;
    ghBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    if (shouldOpen) {
      setFetchStats();
      ghStars.textContent = lastStats ? lastStats.stars.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "—";
      ghForks.textContent = lastStats ? lastStats.forks.toLocaleString(lang === "vi" ? "vi-VN" : "en-US") : "—";
    }
  }

  function openDrawer() {
    if (drawerOpen) return;
    drawerOpen = true;
    lastFocus = document.activeElement;
    filterDrawer.hidden = false;
    filterBackdrop.hidden = false;
    document.body.classList.add("is-locked");
    filterOpen.setAttribute("aria-expanded", "true");
    window.requestAnimationFrame(function () {
      filterDrawer.classList.add("is-open");
      filterBackdrop.classList.add("is-open");
    });
    filterClose.focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (!drawerOpen) return;
    drawerOpen = false;
    filterDrawer.classList.remove("is-open");
    filterBackdrop.classList.remove("is-open");
    filterOpen.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    window.setTimeout(function () {
      if (!drawerOpen) {
        filterDrawer.hidden = true;
        filterBackdrop.hidden = true;
      }
    }, 230);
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
    renderDomains();
    renderCategories();
    renderFilterControls();
    render();
    if (lastStats) applyRepoStats(lastStats.stars, lastStats.forks);
  }

  domainList.addEventListener("click", function (event) {
    var button = event.target.closest("[data-domain]");
    if (!button) return;
    switchDomain(button.getAttribute("data-domain"));
  });

  categoryList.addEventListener("click", function (event) {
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
    if (!ghPopover.hidden && !ghWrap.contains(event.target)) toggleGh(false);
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
      if (drawerOpen) {
        closeDrawer();
        return;
      }
      if (!ghPopover.hidden) {
        toggleGh(false);
        ghBtn.focus();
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
    if (event.key === "/" && !typing && !drawerOpen && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      searchEl.focus();
    }
  });

  applyTheme(theme);
  applyI18n();

  document.getElementById("stat-domains").textContent = DOMAINS.length;
  document.getElementById("stat-categories").textContent = Object.keys(CATEGORY_BY_ID).length;
  document.getElementById("stat-resources").textContent = ITEMS.length;

  readURL();
  renderDomains();
  renderCategories();
  renderFilterControls();
  render();
  setFetchStats();
})();
