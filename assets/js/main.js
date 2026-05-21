"use strict";

const productPage = document.getElementById("product-page");
const specsPage = document.getElementById("specs-page");
const siteHeader = document.querySelector("[data-site-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const revealItems = document.querySelectorAll(".section-reveal");
const heroSection = document.querySelector(".hero");
const heroVisual = document.querySelector(".hero-image img");
const heroMainImage = document.querySelector("[data-hero-main]");
const heroThumbs = document.querySelectorAll("[data-hero-thumb]");
const navLinks = document.querySelectorAll(".desktop-nav a[href^='#'], .mobile-nav a[href^='#']");
const navSections = Array.from(document.querySelectorAll("#overview, #tech-specs, #applications"));
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function markReady() {
  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
  });
}

function closeMobileNav() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("is-open");
}

function scrollToHash(hash, behavior = "smooth") {
  if (!hash || hash === "#/specs") return;

  const target = document.querySelector(hash);
  if (!target) return;

  target.scrollIntoView({
    behavior: reduceMotionQuery.matches ? "auto" : behavior,
    block: "start",
  });
}

function showProductPage(hash) {
  if (!productPage || !specsPage) return;

  productPage.hidden = false;
  specsPage.hidden = true;
  document.body.classList.remove("is-specs-page");

  requestAnimationFrame(() => {
    scrollToHash(hash || "#overview", "auto");
    updateActiveNav();
  });
}

function showSpecsPage() {
  if (!productPage || !specsPage) return;

  productPage.hidden = true;
  specsPage.hidden = false;
  document.body.classList.add("is-specs-page");
  updateActiveNav("");
  window.scrollTo({ top: 0, behavior: "auto" });
}

function syncRoute() {
  closeMobileNav();

  if (window.location.hash === "#/specs") {
    showSpecsPage();
    return;
  }

  showProductPage(window.location.hash || "#overview");
}

function bindMobileNav() {
  if (!menuButton || !mobileNav) return;

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.classList.toggle("is-open", !isOpen);
  });

  mobileNav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) closeMobileNav();
  });
}

function bindHeaderState() {
  if (!siteHeader) return;

  const updateHeaderState = () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 10);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });
}

function updateActiveNav(activeHash) {
  if (!navLinks.length) return;

  let hash = activeHash;

  if (!hash && productPage && !productPage.hidden) {
    const anchorLine = 130;
    const currentSection =
      navSections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= anchorLine && rect.bottom > anchorLine;
      }) || navSections[0];

    hash = currentSection ? `#${currentSection.id}` : "";
  }

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", Boolean(hash) && link.getAttribute("href") === hash);
  });
}

function bindActiveNav() {
  if (!navSections.length || !navLinks.length) return;

  let ticking = false;

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      ticking = false;
      updateActiveNav();
    });
  };

  updateActiveNav();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function bindHeroParallax() {
  if (!heroSection || !heroVisual || reduceMotionQuery.matches) return;

  let pointerX = 0;
  let pointerY = 0;
  let ticking = false;

  const applyMotion = () => {
    ticking = false;
    const scrollShift = Math.max(-36, -window.scrollY * 0.045);
    heroVisual.style.setProperty("--hero-scroll-y", `${scrollShift}px`);
    heroVisual.style.setProperty("--hero-pointer-x", `${pointerX}px`);
    heroVisual.style.setProperty("--hero-pointer-y", `${pointerY}px`);
  };

  const requestMotion = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(applyMotion);
  };

  heroSection.addEventListener(
    "pointermove",
    (event) => {
      if (window.innerWidth < 980) return;

      const rect = heroSection.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * -14;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      requestMotion();
    },
    { passive: true }
  );

  heroSection.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
    requestMotion();
  });

  window.addEventListener("scroll", requestMotion, { passive: true });
  applyMotion();
}

function bindHeroGallery() {
  if (!heroMainImage || !heroThumbs.length) return;

  heroThumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const src = thumb.dataset.src;
      const alt = thumb.dataset.alt || "";
      if (!src || heroMainImage.getAttribute("src") === src) return;

      heroMainImage.src = src;
      heroMainImage.alt = alt;

      heroThumbs.forEach((item) => {
        const isActive = item === thumb;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    });
  });
}


function bindModelConfigurator() {
  const configurator = document.querySelector("[data-model-configurator]");
  if (!configurator) return;

  const options = {
    diameter: ["70", "80", "90", "110", "142", "170"],
    length: ["F", "H"],
    ratio: ["50", "80", "100", "120", "160"],
    mount: ["I", "T"],
    brake: ["B", "F"],
    encoder: ["M", "S", "HM", "HS"],
    bore: ["18"],
    bus: ["E", "C"],
    torque: ["N", "T"],
  };

  const meanings = {
    diameter: {
      70: "Φ70mm",
      80: "Φ80mm",
      90: "Φ90mm",
      110: "Φ110mm",
      142: "Φ142mm",
      170: "Φ170mm",
    },
    length: {
      F: "扁平型",
      H: "长筒型",
    },
    ratio: {
      50: "减速比: 50",
      80: "减速比: 80",
      100: "减速比: 100",
      120: "减速比: 120",
      160: "减速比: 160",
    },
    mount: {
      I: "直筒型",
      T: "T 型",
    },
    brake: {
      B: "带制动器",
      F: "不带制动器",
    },
    encoder: {
      M: "多圈绝对值编码器",
      S: "单圈编码器",
      HM: "高精度多圈编码器",
      HS: "高精度单圈编码器",
    },
    bore: {
      18: "18mm",
    },
    bus: {
      E: "EtherCAT",
      C: "CANopen",
    },
    torque: {
      N: "无扭矩传感器",
      T: "带扭矩传感器",
    },
  };

  const state = {
    diameter: "110",
    length: "H",
    ratio: "100",
    mount: "I",
    brake: "B",
    encoder: "HM",
    bore: "18",
    bus: "E",
    torque: "T",
  };

  const highPrecisionEncoders = new Set(["HM", "HS"]);
  const compatibility = {
    length: {
      70: ["F", "H"],
      80: ["F", "H"],
      90: ["H"],
      110: ["H"],
      142: ["H"],
      170: ["H"],
    },
    mount: {
      70: ["I", "T"],
      80: ["I", "T"],
      90: ["I", "T"],
      110: ["I", "T"],
      142: ["I", "T"],
      170: ["I"],
    },
    ratio: {
      "70:F": ["50", "80", "100", "120", "160"],
      "70:H": ["50", "80", "100", "120", "160"],
      "80:F": ["50", "80", "100", "120", "160"],
      "80:H": ["50", "80", "100", "120", "160"],
      "90:H": ["50", "80", "100", "120", "160"],
      "110:H": ["50", "80", "100", "120", "160"],
      "142:H": ["50", "80", "100", "120", "160"],
      "170:H": ["100", "120", "160"],
    },
  };

  const getSupportedOptions = (field) => {
    if (field === "length") {
      return compatibility.length[state.diameter] || options.length;
    }

    if (field === "mount") {
      return compatibility.mount[state.diameter] || options.mount;
    }

    if (field === "ratio") {
      return compatibility.ratio[`${state.diameter}:${state.length}`] || options.ratio;
    }

    if (field === "torque" && highPrecisionEncoders.has(state.encoder)) {
      return ["T"];
    }

    return options[field] || [];
  };

  const isOptionAvailable = (field, value) => getSupportedOptions(field).includes(value);

  const ensureSupportedSelections = () => {
    ["length", "mount", "ratio", "torque"].forEach((field) => {
      if (isOptionAvailable(field, state[field])) return;
      const supported = getSupportedOptions(field);
      if (supported.length) state[field] = supported[0];
    });
  };

  const applyLinkedRules = (field) => {
    if (field === "encoder") {
      state.torque = highPrecisionEncoders.has(state.encoder) ? "T" : "N";
      return;
    }

    if (field === "torque" && state.torque === "T" && !highPrecisionEncoders.has(state.encoder)) {
      state.encoder = "HM";
      return;
    }

    if (field === "torque" && state.torque === "N" && highPrecisionEncoders.has(state.encoder)) {
      state.encoder = "M";
    }
  };

  const buildModel = () => (
    `eRob${state.diameter}${state.length}${state.ratio}${state.mount}-${state.brake}${state.encoder}-${state.bore}${state.bus}${state.torque}`
  );

  const buildExample = () => {
    return `示例：eRob + ${state.diameter} + ${state.length} + ${state.ratio} + ${state.mount} + ${state.brake}${state.encoder} + ${state.bore}${state.bus}${state.torque} 表示 ${state.diameter}mm、${meanings.length[state.length]}、${state.ratio}减速比、${meanings.mount[state.mount]}、${meanings.brake[state.brake]}、${meanings.encoder[state.encoder]}、${state.bore}mm通孔、${meanings.bus[state.bus]}通信、${meanings.torque[state.torque]}。`;
  };

  const updateToken = (field) => {
    configurator.querySelectorAll(`[data-model-token="${field}"]`).forEach((token) => {
      const small = token.querySelector("small");
      token.textContent = state[field];
      if (small) token.appendChild(small);
    });
  };

  const setField = (field, value) => {
    if (!options[field] || !options[field].includes(value)) return;
    if (!isOptionAvailable(field, value)) return;
    state[field] = value;
    applyLinkedRules(field);
    ensureSupportedSelections();
    applyLinkedRules(field);

    Object.keys(options).forEach(updateToken);

    configurator.querySelectorAll("[data-model-field] [data-model-option]").forEach((button) => {
      const group = button.closest("[data-model-field]");
      if (!group) return;
      const groupField = group.dataset.modelField;
      const isAvailable = isOptionAvailable(groupField, button.dataset.modelOption);
      const isActive = button.dataset.modelOption === state[groupField];
      button.disabled = !isAvailable;
      button.classList.toggle("is-disabled", !isAvailable);
      button.setAttribute("aria-disabled", String(!isAvailable));
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    configurator.querySelectorAll("[data-model-meaning]").forEach((display) => {
      const displayField = display.dataset.modelMeaning;
      if (displayField && meanings[displayField]?.[state[displayField]]) {
        display.textContent = meanings[displayField][state[displayField]];
      }
    });

    const currentModel = configurator.querySelector("[data-current-model]");
    if (currentModel) currentModel.textContent = buildModel();

    const exampleText = configurator.querySelector("[data-model-example]");
    if (exampleText) exampleText.textContent = buildExample();
  };

  configurator.querySelectorAll("[data-model-token]").forEach((token) => {
    token.addEventListener("click", () => {
      const field = token.dataset.modelToken;
      const values = getSupportedOptions(field);
      if (!values) return;

      const currentIndex = values.indexOf(state[field]);
      const nextValue = values[(currentIndex + 1) % values.length];
      setField(field, nextValue);
    });
  });

  configurator.querySelectorAll("[data-model-field] [data-model-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
    button.addEventListener("click", () => {
      const group = button.closest("[data-model-field]");
      if (!group) return;
      setField(group.dataset.modelField, button.dataset.modelOption);
    });
  });

  setField("diameter", state.diameter);
}

function bindAnchors() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^=\"#\"]");
    if (!link) return;

    const hash = link.getAttribute("href");
    if (!hash || hash === "#/specs") return;

    if (productPage && productPage.hidden) {
      window.location.hash = hash;
      return;
    }

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    history.pushState(null, "", hash);
    closeMobileNav();
    scrollToHash(hash);
  });

  document.querySelectorAll("[data-back-product]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      history.pushState(null, "", "#overview");
      showProductPage("#overview");
    });
  });
}

function revealSections() {
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window) || reduceMotionQuery.matches) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

markReady();
bindMobileNav();
bindAnchors();
bindHeaderState();
bindActiveNav();
bindHeroGallery();
bindHeroParallax();
bindModelConfigurator();
revealSections();
syncRoute();

window.addEventListener("hashchange", syncRoute);
