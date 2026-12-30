
"use strict";

/* ============================================================
   007-NRG WEBSITE
   Products, Ingredients & User Interface
   ============================================================ */


/* ============================================================
   SITE CONFIGURATION START
   ============================================================ */

const SITE_CONFIG = {
  heroRotationInterval: 4000,
  heroFadeDuration: 180
};

const PRODUCT_IMAGES = {
  singleBottle: "images/007-nrg-original.webp",
  grapeBottle: "images/007-nrg-grape.webp",
  waterSplashBottle: "images/007-nrg-water-splash.webp",
  blueRaspberryBottle: "images/007-nrg-blue-raspberry.webp",
  displayCase: "images/007-nrg-display.webp",
  displayBox: "images/007-nrg-packaging.webp"
};

/* === SITE CONFIGURATION END === */


/* ============================================================
   PRODUCT COLLECTION DATA START
   ============================================================ */

const PRODUCTS = [
  {
    id: "007-nrg-single",
    name: "Single Bottle",
    type: "single",
    size: "40 mL",
    image: PRODUCT_IMAGES.singleBottle,
    width: 600,
    height: 900,
    description: "The signature 007-NRG bottle.",
    priceCents: null
  },
  {
    id: "007-nrg-display",
    name: "20-Bottle Display",
    type: "case",
    size: "20 × 40 mL",
    image: PRODUCT_IMAGES.displayCase,
    width: 740,
    height: 810,
    description: "Twenty individual bottles in a branded retail display.",
    priceCents: null
  },
  {
    id: "007-nrg-box",
    name: "Display Packaging",
    type: "case",
    size: "20-bottle box",
    image: PRODUCT_IMAGES.displayBox,
    width: 810,
    height: 540,
    description: "A closer look at the branded 20-bottle box.",
    priceCents: null
  }
];

/* === PRODUCT COLLECTION DATA END === */


/* ============================================================
   HERO SLIDES DATA START
   ============================================================ */

const HERO_SLIDES = [
  {
    edition: "Original",
    title: "HYPER FOCUSED <em>ENERGY.</em>",
    description:
      "Meet the signature 40 mL 007-NRG bottle.",
    image: PRODUCT_IMAGES.singleBottle,
    alt: "Original 007-NRG single bottle"
  },
  {
    edition: "Grape",
    title: "A BOLDER <em>PURPLE.</em>",
    description:
      "Explore the grape-inspired 007-NRG bottle design.",
    image: PRODUCT_IMAGES.grapeBottle,
    alt: "007-NRG grape bottle design"
  },
  {
    edition: "Signature Splash",
    title: "MAKE A <em>SPLASH.</em>",
    description:
      "See the signature 007-NRG bottle with splash artwork.",
    image: PRODUCT_IMAGES.waterSplashBottle,
    alt: "007-NRG bottle with water splash"
  },
  {
    edition: "Blue Raspberry",
    title: "BRING THE <em>BLUE.</em>",
    description:
      "Explore the blue raspberry-inspired 007-NRG bottle design.",
    image: PRODUCT_IMAGES.blueRaspberryBottle,
    alt: "007-NRG blue raspberry bottle design"
  }
];

/* === HERO SLIDES DATA END === */


/* ============================================================
   PRODUCT LABEL INFORMATION START
   ============================================================ */

/*
   Based on the original supplied 007-NRG label artwork.

   IMPORTANT:
   The proprietary blend totals 9,048 mg.

   This is NOT the amount of each individual ingredient.

   Confirm final ingredient wording, serving information,
   and warnings with the client before publication.
*/

const PRODUCT_LABEL_INFORMATION = {
  servingSize: "1 Bottle (40 mL)",
  servingsPerContainer: 1,
  proprietaryBlendAmount: "9,048 mg",

  proprietaryBlend: [
    "Beta-Alanine",
    "L-Citrulline Malate 2:1",
    "Gamma Aminobutyric Acid (GABA)",
    "Caffeine Anhydrous",
    "Dicaffeine Malate",
    "AMPiberry® (Juniperus communis) (berry)",
    "Theobromine",
    "Yohimbine HCl (98%)",
    "Rauwolfia Vomitoria Extract (std. min. 90% alpha-yohimbine) (root bark)",
    "Ketones"
  ],

  otherIngredients: [
    "Purified Water",
    "Citric Acid",
    "Natural & Artificial Flavors",
    "Silicon Dioxide",
    "Calcium Silicate",
    "Sucralose",
    "Acesulfame Potassium (Ace K)",
    "FD&C Red #40",
    "Potassium Sorbate",
    "Sodium Benzoate"
  ]
};

/* === PRODUCT LABEL INFORMATION END === */


/* ============================================================
   INGREDIENT KNOWLEDGE BASE START
   ============================================================ */

/*
   Educational information only.

   Descriptions are not claims about the effects
   or safety of the finished 007-NRG product.
*/

const INGREDIENTS = [
  {
    name: "Beta-Alanine",
    category: "Amino Acid",
    group: "blend",
    description:
      "An amino acid involved in the production of carnosine.",
    details:
      "Carnosine is found in skeletal muscle and helps buffer acidity. Beta-alanine supplementation can cause temporary skin tingling, called paresthesia."
  },
  {
    name: "L-Citrulline Malate 2:1",
    category: "Amino Acid Compound",
    group: "blend",
    description:
      "A combination of L-citrulline and malate.",
    details:
      "L-citrulline participates in the body's urea cycle and can be converted into arginine, which is involved in nitric oxide production. Malate participates in cellular energy metabolism."
  },
  {
    name: "Gamma Aminobutyric Acid (GABA)",
    category: "Neurotransmitter",
    group: "blend",
    description:
      "A naturally occurring inhibitory neurotransmitter.",
    details:
      "GABA helps regulate nerve signaling in the central nervous system. Research is ongoing into whether orally consumed GABA produces meaningful effects in the brain."
  },
  {
    name: "Caffeine Anhydrous",
    category: "Stimulant",
    group: "blend",
    description:
      "A concentrated, dehydrated form of caffeine.",
    details:
      "Caffeine stimulates the central nervous system primarily by blocking adenosine receptors. Excess intake can cause insomnia, anxiety, rapid heartbeat, and other adverse effects."
  },
  {
    name: "Dicaffeine Malate",
    category: "Caffeine Compound",
    group: "blend",
    description:
      "A compound combining caffeine with malic acid.",
    details:
      "Dicaffeine malate is another source of caffeine. When assessing total caffeine exposure, caffeine from all ingredients and beverages should be considered."
  },
  {
    name: "AMPiberry®",
    category: "Botanical Ingredient",
    group: "blend",
    description:
      "A branded ingredient associated with juniper berry.",
    details:
      "Juniperus communis is an evergreen plant whose berry-like cones have a history of culinary use. The properties of a specific branded extract depend on its composition and manufacturing specifications."
  },
  {
    name: "Theobromine",
    category: "Methylxanthine",
    group: "blend",
    description:
      "A naturally occurring compound found in cacao.",
    details:
      "Theobromine is chemically related to caffeine. It has different effects on the nervous and cardiovascular systems and may contribute to overall methylxanthine exposure."
  },
  {
    name: "Yohimbine HCl (98%)",
    category: "Adrenergic Compound",
    group: "blend",
    description:
      "A pharmacologically active alpha-2 adrenergic receptor antagonist.",
    details:
      "Yohimbine can affect blood pressure, heart rate, and anxiety. It can interact with medications and other stimulants. Its presence warrants particular attention to product safety information."
  },
  {
    name: "Rauwolfia Vomitoria Extract",
    category: "Botanical Extract",
    group: "blend",
    description:
      "A botanical extract identified on the supplied label as standardized for alpha-yohimbine.",
    details:
      "Alpha-yohimbine, also known as rauwolscine, is an adrenergically active alkaloid. Its safety profile and potential interactions require caution, especially alongside other stimulants."
  },
  {
    name: "Ketones",
    category: "Formula Component",
    group: "blend",
    description:
      "A broad term for a class of chemical compounds.",
    details:
      "Ketone bodies such as beta-hydroxybutyrate are produced during fat metabolism and nutritional ketosis. The label does not specify which ketone ingredient is included, so its properties cannot be established from the name alone."
  },
  {
    name: "Purified Water",
    category: "Other Ingredient",
    group: "other",
    description:
      "Water that has undergone purification.",
    details:
      "Purified water is commonly used as a liquid base in beverage and other formulations."
  },
  {
    name: "Citric Acid",
    category: "Acidulant",
    group: "other",
    description:
      "An organic acid naturally found in citrus fruits.",
    details:
      "Citric acid is widely used in foods and beverages to contribute tartness and help adjust acidity."
  },
  {
    name: "Natural & Artificial Flavors",
    category: "Flavoring",
    group: "other",
    description:
      "Ingredients used to create or adjust flavor.",
    details:
      "Natural and artificial flavoring substances can come from different sources. The exact flavor components are not individually identified in this ingredient declaration."
  },
  {
    name: "Silicon Dioxide",
    category: "Processing Ingredient",
    group: "other",
    description:
      "A compound of silicon and oxygen.",
    details:
      "Silicon dioxide is used in some food and supplement manufacturing applications, including as an anti-caking agent in dry mixtures."
  },
  {
    name: "Calcium Silicate",
    category: "Processing Ingredient",
    group: "other",
    description:
      "A calcium-containing silicate compound.",
    details:
      "Calcium silicate is used in certain food manufacturing applications, including as an anti-caking or processing aid."
  },
  {
    name: "Sucralose",
    category: "Sweetener",
    group: "other",
    description:
      "A high-intensity sweetener.",
    details:
      "Sucralose provides sweetness in much smaller amounts than table sugar. It is used in a variety of reduced-sugar food and beverage products."
  },
  {
    name: "Acesulfame Potassium (Ace K)",
    category: "Sweetener",
    group: "other",
    description:
      "A high-intensity sweetener also called Ace K.",
    details:
      "Acesulfame potassium is often combined with other sweeteners to achieve a desired sweetness profile."
  },
  {
    name: "FD&C Red #40",
    category: "Color Additive",
    group: "other",
    description:
      "A certified synthetic red color additive.",
    details:
      "FD&C Red No. 40 is used to provide color in certain foods and beverages. Its use is subject to applicable color additive regulations."
  },
  {
    name: "Potassium Sorbate",
    category: "Preservative",
    group: "other",
    description:
      "A preservative used in certain foods and beverages.",
    details:
      "Potassium sorbate is commonly used to inhibit the growth of some yeasts and molds in suitable formulations."
  },
  {
    name: "Sodium Benzoate",
    category: "Preservative",
    group: "other",
    description:
      "A preservative often used in acidic products.",
    details:
      "Sodium benzoate is used to inhibit certain microorganisms. Its effectiveness depends in part on the acidity of the formulation."
  }
];

/* === INGREDIENT KNOWLEDGE BASE END === */


/* ============================================================
   SHARED HELPERS START
   ============================================================ */

function getElement(id) {
  return document.getElementById(id);
}

function setElementText(id, value) {
  const element = getElement(id);
  const text = String(value);

  if (element && element.textContent !== text) {
    element.textContent = text;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getProductById(id) {
  return PRODUCTS.find(product => product.id === id);
}

function formatProductPrice(product) {
  if (product.priceCents == null) return "";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(product.priceCents / 100);
}

/* === TOAST NOTIFICATIONS START === */

let toastTimeoutId = null;

function showToast(message) {
  const toast = getElement("toast");

  if (!toast) {
    return;
  }

  clearTimeout(toastTimeoutId);

  toast.textContent = message;
  setElementText("toastStatus", message);
  toast.hidden = false;
  toast.classList.add("visible");

  toastTimeoutId = setTimeout(() => {
    toast.classList.remove("visible");
    toast.hidden = true;
    setElementText("toastStatus", "");
  }, 3000);
}

/* === TOAST NOTIFICATIONS END === */

/* === SHARED HELPERS END === */



/* ============================================================
   MOBILE NAVIGATION START
   ============================================================ */

function initializeMobileNavigation() {
  const toggle = getElement("menuToggle");
  const links = getElement("navLinks");

  if (!toggle || !links) return;

  function setMenuOpen(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.textContent = open ? "✕" : "☰";
    if (open) links.querySelector("a")?.focus({ preventScroll: true });
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  links.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;

      setMenuOpen(false);
      const target = getElement(link.hash.slice(1));
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });

  document.addEventListener("click", event => {
    if (
      links.classList.contains("open") &&
      !links.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  const navigation = toggle.closest("nav");
  navigation.addEventListener("focusout", event => {
    if (event.relatedTarget && !navigation.contains(event.relatedTarget)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      toggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  const mobileLayout = window.matchMedia("(max-width: 850px)");
  mobileLayout.addEventListener("change", () => {
    if (!mobileLayout.matches) setMenuOpen(false);
  });
}

/* === MOBILE NAVIGATION END === */

/* === EXPERIENCE SWITCH START === */

let immersiveView = false;
let immersiveScene = null;
let immersiveMotionPaused = false;
let experienceRequest = 0;
let animationLibrary;

// GSAP's browser distribution expects a classic script, not a strict ES module.
function loadAnimationLibrary() {
  if (animationLibrary) return animationLibrary;
  animationLibrary = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "vendor/gsap.min.js";
    script.onload = () => resolve(window.gsap);
    script.onerror = () => {
      animationLibrary = null;
      script.remove();
      reject(new Error("GSAP unavailable"));
    };
    document.head.appendChild(script);
  });
  return animationLibrary;
}

function syncExperienceMotion() {
  const toggle = getElement("toggleHeroRotation");
  const paused = immersiveView ? immersiveMotionPaused : heroRotationPaused;
  const subject = immersiveView ? "animation" : "slideshow";
  toggle.setAttribute("aria-label", (paused ? "Play " : "Pause ") + subject);
  toggle.firstElementChild.textContent = paused ? "▶" : "Ⅱ";
  const canAnimate = !heroReducedMotion.matches && !immersiveMotionPaused;
  immersiveScene?.setMotion(canAnimate);
  document.body.classList.toggle("in-motion", immersiveView && canAnimate);
}

function syncExperienceSlide() {
  if (!immersiveView) return;
  const slide = HERO_SLIDES[currentHeroSlideIndex];
  document.body.dataset.edition = slide.edition;
  immersiveScene?.setSlide(slide);
}

function initializeExperienceSwitch() {
  const button = getElement("modeSwitch");
  button.hidden = false;
  button.addEventListener("click", async () => {
    const request = ++experienceRequest;
    immersiveView = !immersiveView;
    const destination = immersiveView ? "Classic" : "Immersive";
    button.setAttribute("aria-label", "Switch to " + destination + " view");
    document.body.classList.toggle("immersive", immersiveView);
    document.querySelector('meta[name="theme-color"]').content = immersiveView ? "#09090d" : "#120c11";
    window.scrollTo({ top: 0, behavior: "instant" });
    startHeroRotation();
    if (!immersiveView) {
      immersiveScene?.dispose();
      immersiveScene = null;
      delete document.body.dataset.edition;
      syncExperienceMotion();
      return;
    }

    syncExperienceSlide();
    syncExperienceMotion();
    try {
      // Neither library is requested on a Classic-only visit.
      const [{ createExperience }] = await Promise.all([
        import("./immersive.js"), loadAnimationLibrary()
      ]);
      if (request !== experienceRequest) return;
      immersiveScene = createExperience();
      syncExperienceMotion();
      syncExperienceSlide();
    } catch (error) {
      if (request !== experienceRequest) return;
      console.warn("[007-NRG] Using still artwork. Animation could not start.", error.name);
      getElement("bottleStage").hidden = true;
      showToast("3D unavailable. Showing the product artwork instead.");
    }
  });
}

/* === EXPERIENCE SWITCH END === */


/* ============================================================
   HERO CAROUSEL START
   ============================================================ */

let currentHeroSlideIndex = 0;
let requestedHeroSlideIndex = 0;
let heroRotationTimer = null;
let heroTransitionRequestId = 0;
let automaticSlidePending = false;
let heroRotationPaused = false;
let heroHovered = false;
let heroVisible = true;
let bottleDragging = false;

const heroImageCache = new Map();
const heroReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function preloadHeroImage(source) {
  if (heroImageCache.has(source)) {
    return heroImageCache.get(source);
  }

  const promise = new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve();
    image.onerror = () =>
      reject(new Error(`Image not found: ${source}`));

    image.src = source;
  });

  heroImageCache.set(source, promise);
  return promise;
}

function updateHeroIndicators() {
  getElement("slideIndicators")
    ?.querySelectorAll("button")
    .forEach((button, index) => {
      const active = index === currentHeroSlideIndex;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
}

async function displayHeroSlide(index, manual = false) {
  const image = getElement("heroProductImage");
  if (!image || !HERO_SLIDES.length) return;

  const normalizedIndex =
    ((index % HERO_SLIDES.length) + HERO_SLIDES.length) %
    HERO_SLIDES.length;

  const slide = HERO_SLIDES[normalizedIndex];
  const requestId = ++heroTransitionRequestId;
  automaticSlidePending = !manual;
  requestedHeroSlideIndex = normalizedIndex;

  try {
    await preloadHeroImage(slide.image);
  } catch (error) {
    console.warn("[007-NRG]", error.message);
    heroImageCache.delete(slide.image);
    if (requestId === heroTransitionRequestId) {
      automaticSlidePending = false;
      requestedHeroSlideIndex = currentHeroSlideIndex;
      image.classList.remove("changing");
      if (manual) showToast("Could not load that product image. Try again.");
    }
    return;
  }

  if (requestId !== heroTransitionRequestId) return;

  if (!heroReducedMotion.matches) {
    image.classList.add("changing");

    await new Promise(resolve =>
      setTimeout(resolve, SITE_CONFIG.heroFadeDuration)
    );

    if (requestId !== heroTransitionRequestId) return;
  }

  automaticSlidePending = false;
  currentHeroSlideIndex = normalizedIndex;

  setElementText("heroEdition", slide.edition);
  setElementText("heroDescription", slide.description);

  const title = getElement("heroTitle");
  if (title) title.innerHTML = slide.title;

  image.src = slide.image;
  image.alt = slide.alt;
  syncExperienceSlide();

  updateHeroIndicators();
  if (manual) setElementText("heroStatus", slide.alt);

  requestAnimationFrame(() => {
    image.classList.remove("changing");
  });
}

function stopHeroRotation() {
  clearInterval(heroRotationTimer);
  heroRotationTimer = null;

  // Pause can arrive during preload or fade. Keep manual selections intact.
  if (automaticSlidePending) {
    ++heroTransitionRequestId;
    automaticSlidePending = false;
    requestedHeroSlideIndex = currentHeroSlideIndex;
    getElement("heroProductImage")?.classList.remove("changing");
  }
}

function startHeroRotation() {
  stopHeroRotation();

  const paused = immersiveView
    ? immersiveMotionPaused || bottleDragging || !heroVisible
    : heroRotationPaused || heroHovered;
  if (document.hidden || heroReducedMotion.matches || paused) return;

  heroRotationTimer = setInterval(() => {
    if (requestedHeroSlideIndex === currentHeroSlideIndex) {
      displayHeroSlide(currentHeroSlideIndex + 1);
    }
  }, SITE_CONFIG.heroRotationInterval);
}

function setHeroRotationPaused(paused) {
  heroRotationPaused = paused;
  syncExperienceMotion();
  startHeroRotation();
}

function selectHeroSlide(index) {
  if (immersiveView) startHeroRotation();
  else setHeroRotationPaused(true);
  displayHeroSlide(index, true);
}

function initializeHeroSlideshow() {
  const indicators = getElement("slideIndicators");
  const hero = getElement("home");
  const toggle = getElement("toggleHeroRotation");
  if (!indicators || !hero || !toggle) return;

  indicators.innerHTML = "";

  HERO_SLIDES.forEach((slide, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.setAttribute(
      "aria-label",
      `Show ${slide.edition}`
    );
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", () => {
      selectHeroSlide(index);
    });

    indicators.appendChild(button);

  });

  toggle.hidden = heroReducedMotion.matches;
  toggle.addEventListener("click", () => {
    if (immersiveView) {
      immersiveMotionPaused = !immersiveMotionPaused;
      syncExperienceMotion();
      startHeroRotation();
    } else {
      setHeroRotationPaused(!heroRotationPaused);
    }
  });
  hero.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") {
      heroHovered = true;
      if (!immersiveView) stopHeroRotation();
    }
  });
  hero.addEventListener("pointerleave", () => {
    heroHovered = false;
    if (!immersiveView) startHeroRotation();
  });

  // The immersive bottle reacts to hover. Only direct interaction holds a slide.
  const canvas = getElement("bottleCanvas");
  canvas.addEventListener("gotpointercapture", () => {
    bottleDragging = true;
    stopHeroRotation();
  });
  canvas.addEventListener("lostpointercapture", () => {
    bottleDragging = false;
    startHeroRotation();
  });
  getElement("spinBottle").addEventListener("click", startHeroRotation);

  // The edition also sets the page colors. Keep them steady below the hero.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (heroVisible === entry.isIntersecting) return;
      heroVisible = entry.isIntersecting;
      if (immersiveView) startHeroRotation();
    });
    observer.observe(hero);
  }
  hero.addEventListener("focusin", event => {
    if (!immersiveView && event.target.matches(":focus-visible")) setHeroRotationPaused(true);
  });
  heroReducedMotion.addEventListener("change", () => {
    toggle.hidden = heroReducedMotion.matches;
    syncExperienceMotion();
    startHeroRotation();
  });

  getElement("previousSlide")?.addEventListener(
    "click",
    () => selectHeroSlide(requestedHeroSlideIndex - 1)
  );

  getElement("nextSlide")?.addEventListener(
    "click",
    () => selectHeroSlide(requestedHeroSlideIndex + 1)
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopHeroRotation();
    else startHeroRotation();
  });

  updateHeroIndicators();
  startHeroRotation();
}

/* === HERO CAROUSEL END === */


/* ============================================================
   PRODUCT COLLECTION START
   ============================================================ */

let activeProductFilter = "all";

function generateProductCard(product) {
  const price = formatProductPrice(product);

  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <button
          class="product-image-button"
          type="button"
          data-preview-product="${escapeHTML(product.id)}"
          aria-label="View ${escapeHTML(product.name)}"
          aria-haspopup="dialog"
        >
          <img
            src="${escapeHTML(product.image)}"
            alt=""
            width="${product.width}"
            height="${product.height}"
            loading="lazy"
            decoding="async"
          >
        </button>
      </div>

      <div class="product-details">
        <span class="eyebrow">
          ${escapeHTML(product.size)}
        </span>

        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>

        ${price ? `<strong class="product-price">${escapeHTML(price)}</strong>` : ""}

        <button
          class="button button-secondary"
          type="button"
          data-preview-product="${escapeHTML(product.id)}"
          aria-label="View details for ${escapeHTML(product.name)}"
          aria-haspopup="dialog"
        >
          VIEW DETAILS
        </button>
      </div>
    </article>
  `;
}

function renderProductCollection() {
  const grid = getElement("productGrid");
  if (!grid) return;

  const filtered = PRODUCTS.filter(product =>
    activeProductFilter === "all" ||
    product.type === activeProductFilter
  );

  grid.innerHTML = filtered.map(generateProductCard).join("");

  grid.querySelectorAll("[data-preview-product]")
    .forEach(button => {
      button.addEventListener("click", () => {
        openProductPreview(button.dataset.previewProduct, button);
      });
    });
}

function initializeProductCollection() {
  document.querySelectorAll(".shop-tab").forEach(button => {
    button.addEventListener("click", () => {
      activeProductFilter = button.dataset.filter;

      document.querySelectorAll(".shop-tab").forEach(tab => {
        const active = tab === button;

        tab.classList.toggle("active", active);
        tab.setAttribute("aria-pressed", String(active));
      });

      renderProductCollection();
    });
  });

  renderProductCollection();
}

/* === PRODUCT COLLECTION END === */


/* ============================================================
   DIALOG HELPERS START
   ============================================================ */

let lastFocusedElement = null;

function openDialog(element, focusTarget, returnFocus = document.activeElement) {
  if (!element) return;

  lastFocusedElement = returnFocus;

  element.hidden = false;

  document.body.style.overflow = "hidden";
  document.querySelectorAll("body > header, body > main, body > footer, .skip-link")
    .forEach(region => { region.inert = true; });
  element.scrollTop = 0;
  const panel = element.querySelector(".product-modal-panel");
  if (panel) panel.scrollTop = 0;
  focusTarget.focus({ preventScroll: true });
}

function closeDialog(element, restoreFocus = true) {
  if (!element || element.hidden) return;

  element.hidden = true;
  document.body.style.overflow = "";
  document.querySelectorAll("body > header, body > main, body > footer, .skip-link")
    .forEach(region => { region.inert = false; });

  const returnFocus = lastFocusedElement;
  lastFocusedElement = null;
  if (restoreFocus && returnFocus?.isConnected) {
    returnFocus.focus({ preventScroll: true });
  }
}

/* === DIALOG HELPERS END === */


/* ============================================================
   PRODUCT INGREDIENT DISCLOSURE START
   ============================================================ */

function createProductIngredientDisclosure() {
  const label = PRODUCT_LABEL_INFORMATION;

  const createList = items =>
    items.map(item => `<li>${escapeHTML(item)}</li>`).join("");

  return `
    <section class="product-ingredient-information">
      <details class="product-ingredient-disclosure" open>
        <summary>
          <span>INGREDIENTS & PRODUCT INFORMATION</span>
          <span class="disclosure-chevron" aria-hidden="true"></span>
        </summary>

        <div class="product-ingredient-content">
          <div class="product-serving-information">
            <span>
              <strong>Serving Size</strong>
              ${escapeHTML(label.servingSize)}
            </span>

            <span>
              <strong>Servings Per Container</strong>
              ${label.servingsPerContainer}
            </span>
          </div>

          <div class="product-ingredient-group">
            <h3>PROPRIETARY BLEND</h3>

            <p class="blend-amount">
              ${escapeHTML(label.proprietaryBlendAmount)} total
            </p>

            <ul class="product-ingredient-list">
              ${createList(label.proprietaryBlend)}
            </ul>

            <p class="ingredient-footnote">
              The stated amount is for the entire blend.
              Individual ingredient quantities are not disclosed.
            </p>
          </div>

          <div class="product-ingredient-group">
            <h3>OTHER INGREDIENTS</h3>

            <ul class="product-ingredient-list">
              ${createList(label.otherIngredients)}
            </ul>
          </div>

          <div class="product-warning-information">
            <h3>IMPORTANT PRODUCT INFORMATION</h3>

            <p>
              Contains caffeine and other stimulant
              ingredients, including yohimbine compounds.
            </p>

            <p>
              Review the manufacturer's complete
              directions and warnings before use.
            </p>
          </div>

          <a
            class="product-ingredient-label-link"
            href="#label"
            data-view-full-label
          >
            VIEW FULL PRODUCT LABEL
          </a>
        </div>
      </details>
    </section>
  `;
}

/* === PRODUCT INGREDIENT DISCLOSURE END === */


/* ============================================================
   PRODUCT QUICK VIEW START
   ============================================================ */

function initializeProductIngredientPopups() {
  const modal = getElement("productModal");
  const details = modal?.querySelector(".product-modal-details");

  if (!details) return;

  if (!details.querySelector(".product-ingredient-information")) {
    details.insertAdjacentHTML(
      "beforeend",
      createProductIngredientDisclosure()
    );
  }

  modal.querySelector("[data-view-full-label]")
    ?.addEventListener("click", event => {
      event.preventDefault();
      const returnFocus = lastFocusedElement;
      closeDialog(modal, false);
      openProductLabel(returnFocus);
    });
}

function openProductPreview(productId, trigger) {
  const product = getProductById(productId);
  const modal = getElement("productModal");

  if (!product || !modal) return;

  setElementText("productModalTitle", product.name);
  setElementText("productModalSize", product.size);
  setElementText("productModalDescription", product.description);
  const price = formatProductPrice(product);
  setElementText("productModalPrice", price);
  getElement("productModalPrice").hidden = !price;

  const image = getElement("productModalImage");

  if (image) {
    image.src = product.image;
    image.alt = `007-NRG ${product.name.toLowerCase()}`;
    image.width = product.width;
    image.height = product.height;
  }

  const disclosure = modal.querySelector(
    ".product-ingredient-disclosure"
  );

  if (disclosure) disclosure.open = true;

  openDialog(modal, getElement("closeProductModal"), trigger);
}

function closeProductPreview() {
  closeDialog(getElement("productModal"));
}

function initializeProductPreview() {
  initializeProductIngredientPopups();

  getElement("closeProductModal")?.addEventListener(
    "click",
    closeProductPreview
  );

  getElement("productModal")?.addEventListener(
    "click",
    event => {
      if (event.target.id === "productModal") {
        closeProductPreview();
      }
    }
  );
}

/* === PRODUCT QUICK VIEW END === */


/* ============================================================
   SHOPPING CART START
   ============================================================ */

function openShoppingCart() {
  const overlay = getElement("cartOverlay");
  if (overlay) overlay.hidden = false;

  openDialog(
    getElement("cartDrawer"),
    getElement("closeCart"),
    getElement("cartTrigger")
  );
}

function closeShoppingCart() {
  closeDialog(getElement("cartDrawer"));

  const overlay = getElement("cartOverlay");
  if (overlay) overlay.hidden = true;
}

function initializeShoppingCart() {
  getElement("cartTrigger")?.addEventListener(
    "click",
    openShoppingCart
  );

  getElement("closeCart")?.addEventListener(
    "click",
    closeShoppingCart
  );

  getElement("continueShopping")?.addEventListener(
    "click",
    () => {
      closeShoppingCart();
      const collection = getElement("shop");
      collection.setAttribute("tabindex", "-1");
      collection.focus({ preventScroll: true });
      collection.scrollIntoView();
    }
  );

  getElement("cartOverlay")?.addEventListener(
    "click",
    closeShoppingCart
  );
}

/* === SHOPPING CART END === */


/* ============================================================
   INGREDIENT EXPLORER — MAIN PAGE START
   ============================================================ */

let ingredientSearchQuery = "";
let activeIngredientFilter = "blend";

function generateIngredientCard(ingredient) {
  const name = escapeHTML(ingredient.name);

  return `
    <article class="ingredient-card ingredient-card--browse">
      <details class="ingredient-details">
        <summary>
          <span class="ingredient-card-heading">
            <span>
              <span class="eyebrow">${escapeHTML(ingredient.category)}</span>
              <strong class="ingredient-card-name">${name}</strong>
            </span>
            <span class="disclosure-chevron" aria-hidden="true"></span>
          </span>
        </summary>
        <div class="ingredient-card-body">
          <p>${escapeHTML(ingredient.description)}</p>
          <p>${escapeHTML(ingredient.details)}</p>
        </div>
      </details>
    </article>
  `;
}

function renderIngredientExplorer() {
  const grid = getElement("ingredientGrid");
  if (!grid) return;

  const filtered = INGREDIENTS.filter(ingredient => {
    const groupMatches =
      activeIngredientFilter === "all" ||
      ingredient.group === activeIngredientFilter;

    const searchable = [
      ingredient.name,
      ingredient.category,
      ingredient.description,
      ingredient.details
    ].join(" ").toLowerCase();

    return (
      groupMatches &&
      searchable.includes(ingredientSearchQuery)
    );
  });

  grid.innerHTML = filtered.length
    ? filtered.map(generateIngredientCard).join("")
    : `<p class="ingredient-empty-state">
         Try another search or select a different category.
       </p>`;
  setElementText("ingredientSearchStatus", `${filtered.length} of ${INGREDIENTS.length} ingredients shown.`);
  const gauge = getElement("ingredientGauge");
  if (gauge) {
    gauge.style.setProperty("--matched", String(filtered.length / INGREDIENTS.length));
    gauge.textContent = String(filtered.length);
  }
}

function initializeIngredientExplorer() {
  const grid = getElement("ingredientGrid");
  if (!grid) return;

  if (getElement("ingredientSearch")) {
    renderIngredientExplorer();
    return;
  }

  const controls = document.createElement("div");
  controls.className = "ingredient-controls";

  controls.innerHTML = `
    <div class="ingredient-meter" aria-hidden="true">
      <strong id="ingredientGauge"></strong>
      <span>of ${INGREDIENTS.length}<br>shown</span>
    </div>
    <div class="ingredient-search">
      <label for="ingredientSearch">
        SEARCH INGREDIENTS
      </label>

      <input
        id="ingredientSearch"
        type="search"
        placeholder="Search ingredients..."
        autocomplete="off"
      >
    </div>

    <div
      class="ingredient-filters"
      role="group"
      aria-label="Ingredient categories"
    >
      <button
        type="button"
        class="ingredient-filter"
        data-ingredient-filter="all"
        aria-pressed="false"
      >
        All<span class="filter-detail"> ingredients</span>
      </button>

      <button
        type="button"
        class="ingredient-filter active"
        data-ingredient-filter="blend"
        aria-pressed="true"
      >
        <span class="filter-detail">Proprietary </span>Blend
      </button>

      <button
        type="button"
        class="ingredient-filter"
        data-ingredient-filter="other"
        aria-pressed="false"
      >
        Other<span class="filter-detail"> ingredients</span>
      </button>
    </div>
    <p class="sr-only" id="ingredientSearchStatus" role="status"></p>
  `;

  grid.before(controls);

  controls.querySelector("#ingredientSearch")
    ?.addEventListener("input", event => {
      ingredientSearchQuery =
        event.target.value.trim().toLowerCase();

      renderIngredientExplorer();
    });

  controls.querySelectorAll("[data-ingredient-filter]")
    .forEach(button => {
      button.addEventListener("click", () => {
        activeIngredientFilter =
          button.dataset.ingredientFilter;

        controls.querySelectorAll("[data-ingredient-filter]")
          .forEach(tab => {
            const active = tab === button;
            tab.classList.toggle("active", active);
            tab.setAttribute("aria-pressed", String(active));
          });

        renderIngredientExplorer();
      });
    });

  renderIngredientExplorer();
}

/* === INGREDIENT EXPLORER — MAIN PAGE END === */


/* ============================================================
   INGREDIENT LABEL SUMMARY START
   ============================================================ */

function initializeIngredientLabelSummary() {
  const grid = getElement("ingredientGrid");

  if (!grid || getElement("ingredientLabelSummary")) return;

  const label = PRODUCT_LABEL_INFORMATION;
  const summary = document.createElement("div");

  summary.id = "ingredientLabelSummary";
  summary.className = "ingredient-label-summary";

  summary.innerHTML = `
    <div class="ingredient-label-summary-heading">
      <span class="eyebrow">INSIDE THE FORMULA</span>
      <h3>WHAT'S ON THE LABEL</h3>

      <p>
        Browse the proprietary blend and other ingredients
        listed on the 007-NRG label.
      </p>
    </div>

    <div class="ingredient-label-groups">
      <details class="ingredient-label-group" open>
        <summary>
          <span>
            <strong>PROPRIETARY BLEND</strong>
            <small>
              ${escapeHTML(label.proprietaryBlendAmount)}
              · ${label.proprietaryBlend.length} ingredients
            </small>
          </span>
          <span class="disclosure-chevron" aria-hidden="true"></span>
        </summary>

        <div class="ingredient-label-group-content">
          <p>
            ${label.proprietaryBlend.map(escapeHTML).join(", ")}.
          </p>

          <p class="ingredient-footnote">
            The stated amount is for the entire blend.
          </p>
        </div>
      </details>

      <details class="ingredient-label-group">
        <summary>
          <span>
            <strong>OTHER INGREDIENTS</strong>
            <small>
              ${label.otherIngredients.length} ingredients
            </small>
          </span>
          <span class="disclosure-chevron" aria-hidden="true"></span>
        </summary>

        <div class="ingredient-label-group-content">
          <p>
            ${label.otherIngredients.map(escapeHTML).join(", ")}.
          </p>
        </div>
      </details>
    </div>

    <p class="ingredient-label-summary-note">
      Search or browse the cards below to learn
      more about each ingredient.
    </p>
  `;

  const controls = grid.previousElementSibling;

  if (controls?.classList.contains("ingredient-controls")) {
    controls.before(summary);
  } else {
    grid.before(summary);
  }
}

/* === INGREDIENT LABEL SUMMARY END === */


/* ============================================================
   PRODUCT LABEL VIEWER START
   ============================================================ */

let labelZoomLevel = 1;

function updateLabelZoom() {
  const image = getElement("modalLabelImage");
  if (!image) return;

  image.style.width = `${labelZoomLevel * 100}%`;
  getElement("zoomOut").setAttribute("aria-disabled", String(labelZoomLevel <= 1));
  getElement("zoomIn").setAttribute("aria-disabled", String(labelZoomLevel >= 3));
}

function openProductLabel(returnFocus) {
  const modal = getElement("labelModal");
  if (!modal) return;

  labelZoomLevel = 1;

  updateLabelZoom();
  openDialog(modal, getElement("closeLabel"), returnFocus);
  getElement("labelViewport").scrollTo(0, 0);
}

function closeProductLabel() {
  closeDialog(getElement("labelModal"));
}

function initializeProductLabelViewer() {
  getElement("openLabelButton")?.addEventListener(
    "click",
    event => openProductLabel(event.currentTarget)
  );

  getElement("labelPreview")?.addEventListener(
    "click",
    event => openProductLabel(event.currentTarget)
  );

  getElement("closeLabel")?.addEventListener(
    "click",
    closeProductLabel
  );

  getElement("zoomIn")?.addEventListener("click", () => {
    labelZoomLevel = Math.min(3, labelZoomLevel + 0.25);
    updateLabelZoom();
  });

  getElement("zoomOut")?.addEventListener("click", () => {
    labelZoomLevel = Math.max(1, labelZoomLevel - 0.25);
    updateLabelZoom();
  });

  getElement("labelModal")?.addEventListener(
    "click",
    event => {
      if (event.target.id === "labelModal") {
        closeProductLabel();
      }
    }
  );
}

/* === PRODUCT LABEL VIEWER END === */


/* ============================================================
   SCROLL ANIMATIONS START
   ============================================================ */

function initializeScrollAnimations() {
  const elements = document.querySelectorAll(".reveal");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    reducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach(element => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px 35px 0px"
  });

  elements.forEach(element => {
    observer.observe(element);
  });
}

/* === SCROLL ANIMATIONS END === */


/* ============================================================
   KEYBOARD ACCESSIBILITY START
   ============================================================ */

function initializeKeyboardControls() {
  document.addEventListener("keydown", event => {
    const dialogs = [
      getElement("labelModal"),
      getElement("productModal"),
      getElement("cartDrawer")
    ];

    const activeDialog = dialogs.find(
      dialog => dialog && !dialog.hidden
    );

    /* === ESCAPE KEY START === */

    if (event.key === "Escape") {
      if (activeDialog?.id === "labelModal") {
        closeProductLabel();
      } else if (activeDialog?.id === "productModal") {
        closeProductPreview();
      } else if (activeDialog?.id === "cartDrawer") {
        closeShoppingCart();
      }

      return;
    }

    /* === ESCAPE KEY END === */


    /* === FOCUS TRAP START === */

    if (event.key !== "Tab" || !activeDialog) return;

    const focusable = Array.from(
      activeDialog.querySelectorAll(
        'button:not([disabled]), ' +
        'a[href], ' +
        'input:not([disabled]), ' +
        'select:not([disabled]), ' +
        'textarea:not([disabled]), ' +
        'summary, ' +
        '[tabindex]:not([tabindex="-1"])'
      )
    ).filter(element =>
      element.getClientRects().length > 0 &&
      !element.closest("[hidden]")
    );

    if (!focusable.length) {
      event.preventDefault();
      activeDialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (
      event.shiftKey &&
      (
        document.activeElement === first ||
        !activeDialog.contains(document.activeElement)
      )
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (
        document.activeElement === last ||
        !activeDialog.contains(document.activeElement)
      )
    ) {
      event.preventDefault();
      first.focus();
    }

    /* === FOCUS TRAP END === */
  });
}

/* === KEYBOARD ACCESSIBILITY END === */


/* ============================================================
   IMAGE ERROR HANDLING START
   ============================================================ */

function initializeImageErrorHandling() {
  document.addEventListener("error", event => {
    if (!(event.target instanceof HTMLImageElement)) {
      return;
    }

    console.warn(
      "[007-NRG] Image could not be loaded:",
      event.target.currentSrc || event.target.src
    );
  }, true);
}

/* === IMAGE ERROR HANDLING END === */


/* ============================================================
   GOOGLE REVIEWS INTEGRATION START
   ============================================================ */

/*
   The Google Reviews section stays hidden until
   an HTTPS review link is configured.

   Once the client supplies the official Google
   Business Profile review URL, configure it here.

   Do not generate fictional customer reviews,
   ratings, or review counts.

   A full live review feed would require an
   approved third-party widget or appropriate
   Google API integration.
*/

const GOOGLE_REVIEWS_CONFIG = {
  businessProfileUrl: "",
  reviewSubmissionUrl: ""
};

function getReviewUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    // Report configuration errors without logging the supplied value.
  }

  console.warn("[007-NRG] Review links require an absolute HTTPS URL without credentials.");
  return null;
}

function initializeGoogleReviews() {
  const reviewsSection = getElement("reviews");

  if (!reviewsSection) return;

  const reviewsPanel = reviewsSection.querySelector(
    ".google-reviews-panel"
  );

  if (!reviewsPanel) return;

  reviewsPanel.querySelector(".google-review-actions")?.remove();
  const actions = document.createElement("div");
  actions.className = "google-review-actions";

  function addReviewLink(value, label, variant) {
    const href = getReviewUrl(value);
    if (!href) return;

    const link = document.createElement("a");
    link.className = `button button-${variant}`;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    actions.appendChild(link);
  }

  addReviewLink(GOOGLE_REVIEWS_CONFIG.businessProfileUrl, "READ GOOGLE REVIEWS", "primary");
  addReviewLink(GOOGLE_REVIEWS_CONFIG.reviewSubmissionUrl, "WRITE A GOOGLE REVIEW", "secondary");

  const showReviews = actions.childElementCount > 0;
  reviewsSection.hidden = !showReviews;
  document.querySelectorAll('a[href="#reviews"]').forEach(link => {
    link.hidden = !showReviews;
  });
  if (showReviews) reviewsPanel.appendChild(actions);
}

/* === GOOGLE REVIEWS INTEGRATION END === */


/* ============================================================
   APPLICATION INITIALIZATION START
   ============================================================ */

/*
   All site features are initialized here.

   This function is called only after the
   HTML document is ready.

   Each feature checks for its required HTML
   elements before attaching event listeners.
*/

function initializeApplication() {

  /* === WEBSITE INFORMATION START === */

  setElementText(
    "currentYear",
    new Date().getFullYear()
  );

  /* === WEBSITE INFORMATION END === */


  /* === GLOBAL USER INTERFACE START === */

  initializeImageErrorHandling();

  initializeMobileNavigation();

  initializeHeroSlideshow();

  initializeExperienceSwitch();

  /* === GLOBAL USER INTERFACE END === */


  /* === PRODUCT COLLECTION START === */

  initializeProductCollection();

  initializeProductPreview();

  initializeShoppingCart();

  /* === PRODUCT COLLECTION END === */


  /* === INGREDIENT INFORMATION START === */

  initializeIngredientExplorer();

  initializeIngredientLabelSummary();

  initializeProductLabelViewer();

  /* === INGREDIENT INFORMATION END === */

  /* === REVIEWS START === */

  initializeGoogleReviews();

  /* === REVIEWS END === */


  /* === ACCESSIBILITY & VISUAL EFFECTS START === */

  initializeScrollAnimations();

  initializeKeyboardControls();

  /* === ACCESSIBILITY & VISUAL EFFECTS END === */


}

/* === APPLICATION INITIALIZATION END === */


/* ============================================================
   DOM READY START
   ============================================================ */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initializeApplication,
    { once: true }
  );

} else {

  initializeApplication();

}

/* === DOM READY END === */


/* ============================================================
   007-NRG WEBSITE
   END OF JAVASCRIPT FILE
   ============================================================ */
