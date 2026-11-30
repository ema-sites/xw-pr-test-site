/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-privacy-center.js
  var import_privacy_center_exports = {};
  __export(import_privacy_center_exports, {
    default: () => import_privacy_center_default
  });

  // tools/importer/parsers/hero-inset-panel.js
  function parse(element, { document }) {
    const cells = [];
    const img = element.querySelector(".hero-container-bg img");
    if (img) {
      const imageFrag = document.createDocumentFragment();
      imageFrag.appendChild(document.createComment(" field:image "));
      imageFrag.appendChild(img);
      cells.push([imageFrag]);
    } else {
      cells.push([""]);
    }
    const content = element.querySelector(".hero-container-content-width") || element;
    const textNodes = [];
    const heading = content.querySelector(".custom-title h1, .custom-title h2, .custom-title h3");
    if (heading) textNodes.push(heading);
    content.querySelectorAll(".text-container p").forEach((p) => textNodes.push(p));
    content.querySelectorAll(".cta a").forEach((a) => {
      const p = document.createElement("p");
      p.appendChild(a);
      textNodes.push(p);
    });
    if (textNodes.length) {
      const textFrag = document.createDocumentFragment();
      textFrag.appendChild(document.createComment(" field:text "));
      textNodes.forEach((n) => textFrag.appendChild(n));
      cells.push([textFrag]);
    } else {
      cells.push([""]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-inset-panel", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-sidebar-links.js
  function parse2(element, { document }) {
    const left = [];
    const mainCol = element.querySelector(".grid-section.grid-cols-8");
    if (mainCol) {
      mainCol.querySelectorAll(".text-container p, .text-container ul, .text-container ol, h1, h2, h3, h4, h5, h6").forEach((n) => left.push(n));
    }
    const right = [];
    const sideCol = element.querySelector(".grid-section.grid-cols-2");
    if (sideCol) {
      const eyebrow = sideCol.querySelector(".eyebrow-text-text");
      if (eyebrow && eyebrow.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = eyebrow.textContent.trim();
        right.push(p);
      }
      sideCol.querySelectorAll(".cta a").forEach((a) => {
        const p = document.createElement("p");
        a.removeAttribute("class");
        p.appendChild(a);
        right.push(p);
      });
    }
    const cells = [[left.length ? left : "", right.length ? right : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-sidebar-links", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-teaser.js
  function parse3(element, { document }) {
    const left = [];
    const title = element.querySelector(".teaser-left .teaser-title, .teaser-left h1, .teaser-left h2, .teaser-left h3");
    if (title) {
      title.querySelectorAll('span[class*="rte-accent"]').forEach((span) => {
        const em = document.createElement("em");
        em.innerHTML = span.innerHTML;
        span.replaceWith(em);
      });
      if (/^H[1-6]$/.test(title.tagName)) {
        left.push(title);
      } else {
        const level = parseInt(title.getAttribute("aria-level"), 10);
        const h = document.createElement(`h${level >= 1 && level <= 6 ? level : 3}`);
        h.innerHTML = title.innerHTML;
        left.push(h);
      }
    }
    const right = [];
    const rightCol = element.querySelector(".teaser-right");
    if (rightCol) {
      rightCol.querySelectorAll(".teaser-description p, .teaser-description ul, .teaser-description ol").forEach((n) => right.push(n));
      rightCol.querySelectorAll(":scope > .button-container a, .cta a").forEach((a) => {
        const p = document.createElement("p");
        a.removeAttribute("class");
        if (!a.getAttribute("aria-label")) a.removeAttribute("aria-label");
        p.appendChild(a);
        right.push(p);
      });
    }
    const cells = [[left.length ? left : "", right.length ? right : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-teaser", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-borderless.js
  function parse4(element, { document }) {
    const cells = [];
    element.querySelectorAll(".grid-section.grid-cols-4").forEach((col) => {
      let imageCell = "";
      const img = col.querySelector(".custom-image img");
      if (img) {
        const frag = document.createDocumentFragment();
        frag.appendChild(document.createComment(" field:image "));
        frag.appendChild(img);
        imageCell = frag;
      }
      const textNodes = [];
      const eyebrow = col.querySelector(".eyebrow-text-text");
      if (eyebrow && eyebrow.textContent.trim()) {
        const h = document.createElement("h3");
        h.textContent = eyebrow.textContent.trim();
        textNodes.push(h);
      }
      col.querySelectorAll(".text-container p, .text-container ul, .text-container ol").forEach((n) => textNodes.push(n));
      col.querySelectorAll(".cta a").forEach((a) => {
        const p = document.createElement("p");
        a.removeAttribute("class");
        p.appendChild(a);
        textNodes.push(p);
      });
      let textCell = "";
      if (textNodes.length) {
        const frag = document.createDocumentFragment();
        frag.appendChild(document.createComment(" field:text "));
        textNodes.forEach((n) => frag.appendChild(n));
        textCell = frag;
      }
      if (imageCell || textCell) cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-borderless", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media-text.js
  function parse5(element, { document }) {
    const cells = [];
    const cols = [...element.querySelectorAll(".grid-section.grid-cols-6, .grid-section.grid-cols-5")];
    let pendingImage = null;
    cols.forEach((col) => {
      if (col.classList.contains("grid-cols-6")) {
        pendingImage = col.querySelector(".custom-image img");
        return;
      }
      const text = [];
      const heading = col.querySelector(".custom-title h1, .custom-title h2, .custom-title h3, .custom-title h4");
      if (heading) {
        const h3 = document.createElement("h3");
        h3.textContent = heading.textContent.trim();
        text.push(h3);
      }
      col.querySelectorAll(".text-container p, .text-container ul, .text-container ol").forEach((n) => {
        if (n.closest("li")) return;
        n.removeAttribute("class");
        text.push(n);
      });
      cells.push([pendingImage || "", text.length ? text : ""]);
      pendingImage = null;
    });
    if (pendingImage) cells.push([pendingImage, ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-media-text", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/abbvie-cleanup.js
  function removeAll(root, selectors) {
    selectors.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el) => el.remove());
    });
  }
  function isEmptyElement(el) {
    if (el.querySelector("img, picture, video, iframe, svg, a, h1, h2, h3, h4, h5, h6, p, ul, ol, table")) {
      return false;
    }
    return el.textContent.trim() === "";
  }
  function transform(hookName, element, payload) {
    if (hookName === "beforeTransform") {
      removeAll(element, [
        "header",
        "footer",
        "nav",
        ".header-wrapper",
        ".footer-wrapper",
        ".breadcrumb",
        ".breadcrumbs",
        "#onetrust-consent-sdk",
        "#onetrust-banner-sdk",
        "#onetrust-pc-sdk",
        ".onetrust-pc-dark-filter",
        '[id^="onetrust-"]',
        ".ot-sdk-container",
        "#ot-sdk-btn-floating",
        "script",
        "style",
        "noscript",
        "link",
        'iframe[src*="googletagmanager"]'
      ]);
      const mainContent = element.querySelector("#main-content");
      if (mainContent) {
        [...element.children].forEach((child) => {
          if (child !== mainContent && !child.contains(mainContent)) child.remove();
        });
      }
      removeAll(element, [
        "iframe",
        'img[src*="analytics.twitter.com"]',
        'img[src*="t.co/i/adsct"]',
        'img[src*="adsrvr.org"]',
        'img[src*="doubleclick.net"]',
        'img[src*="facebook.com/tr"]',
        'img[width="1"][height="1"]',
        'a[href*="insight.adsrvr.org"]'
      ]);
      removeAll(element, [".hero-container-item-authoring-data"]);
      element.querySelectorAll(".section.container-medium h1.custom-title-heading").forEach((h1) => {
        const h2 = element.ownerDocument.createElement("h2");
        [...h1.attributes].forEach((a) => h2.setAttribute(a.name, a.value));
        h2.innerHTML = h1.innerHTML;
        h1.replaceWith(h2);
      });
      element.querySelectorAll(".separator-wrapper").forEach((wrapper) => {
        if (isEmptyElement(wrapper)) wrapper.remove();
      });
      element.querySelectorAll(".separator").forEach((sep) => {
        if (sep.querySelector(".abbvie-separator") && isEmptyElement(sep)) sep.remove();
      });
      element.querySelectorAll(".section.separator-container").forEach((section) => {
        if (isEmptyElement(section)) section.remove();
      });
    }
    if (hookName === "afterTransform") {
      removeAll(element, [
        "header",
        "footer",
        "nav",
        '[id^="onetrust-"]',
        "script",
        "style",
        "noscript",
        "link",
        "meta[itemprop]"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        [...el.attributes].forEach((attr) => {
          const n = attr.name;
          if (n.startsWith("data-gtm-") || n === "data-section-status" || n === "data-block-status" || n === "data-link-rewritten" || n === "data-block-name" || n === "onclick" || n === "itemprop") {
            el.removeAttribute(n);
          }
        });
      });
    }
  }

  // tools/importer/transformers/abbvie-sections.js
  var MARKER_ATTR = "data-excat-section-id";
  var FIRST_MARKER_ATTR = "data-excat-first-section";
  function findSectionElement(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (const sel of selectors) {
      if (!sel) continue;
      try {
        const el = root.querySelector(sel);
        if (el) return el;
      } catch (e) {
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;
    const document = element.ownerDocument;
    if (hookName === "beforeTransform") {
      const resolved = sections.map((section) => ({ section, el: findSectionElement(element, section) }));
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el) continue;
        if (i === 0) {
          if (section.style) {
            const hr2 = document.createElement("hr");
            hr2.setAttribute(MARKER_ATTR, section.id);
            hr2.setAttribute(FIRST_MARKER_ATTR, "true");
            el.parentNode.insertBefore(hr2, el);
          }
          continue;
        }
        const hr = document.createElement("hr");
        if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
        el.parentNode.insertBefore(hr, el);
      }
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section.style) continue;
        const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);
        const nextMarker = sections.slice(i + 1).map((s) => element.querySelector(`hr[${MARKER_ATTR}="${s.id}"]`)).find(Boolean);
        const metadata = WebImporter.Blocks.createBlock(document, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        if (marker) {
          let cursor = marker.nextElementSibling;
          let lastInSection = null;
          while (cursor && cursor.tagName !== "HR") {
            lastInSection = cursor;
            cursor = cursor.nextElementSibling;
          }
          if (lastInSection) {
            lastInSection.after(metadata);
          } else {
            marker.after(metadata);
          }
        } else {
          const el = findSectionElement(element, section);
          if (el) el.after(metadata);
          else if (nextMarker) nextMarker.before(metadata);
        }
      }
      element.querySelectorAll(`hr[${MARKER_ATTR}]`).forEach((hr) => {
        if (hr.hasAttribute(FIRST_MARKER_ATTR)) {
          hr.remove();
        } else {
          hr.removeAttribute(MARKER_ATTR);
        }
      });
    }
  }

  // tools/importer/transformers/abbvie-dm-images.js
  var EMPTY_ALT_SENTINEL = "Image without alt text";
  function detectDynamicMediaUrl(urlStr) {
    if (typeof urlStr !== "string") return false;
    if (!/^(https?:\/\/|\/\/)/i.test(urlStr)) return false;
    let u;
    try {
      u = new URL(urlStr, "https://x/");
    } catch (e) {
      return false;
    }
    if (u.pathname.startsWith("/is/image/")) return "scene7";
    if (/^delivery-p\d+-e\d+\.adobeaemcloud\.com$/.test(u.hostname) && u.pathname.startsWith("/adobe/assets/urn:")) {
      return "dm-openapi";
    }
    return false;
  }
  function isDynamicMediaImageUrl(urlStr) {
    const family = detectDynamicMediaUrl(urlStr);
    if (family !== "dm-openapi") return family === "scene7";
    const { pathname } = new URL(urlStr, "https://x/");
    return /^\/adobe\/assets\/urn:[^/]+\/(original\/)?as\/[^/]+$/.test(pathname) && !/\.(mp4|m4v|mov|webm|m3u8|mpd)$/i.test(pathname);
  }
  function getImgSrc(img) {
    const candidates = [
      img.getAttribute("src"),
      img.getAttribute("data-src"),
      (img.getAttribute("srcset") || "").split(",")[0].trim().split(/\s+/)[0]
    ];
    return candidates.find((c) => c && isDynamicMediaImageUrl(c)) || null;
  }
  function stripImageParams(dmUrl) {
    if (detectDynamicMediaUrl(dmUrl) !== "dm-openapi") return dmUrl;
    try {
      const u = new URL(dmUrl.startsWith("//") ? `https:${dmUrl}` : dmUrl);
      ["width", "height", "quality", "preferwebp", "format"].forEach((p) => u.searchParams.delete(p));
      return u.toString();
    } catch (e) {
      return dmUrl;
    }
  }
  function hasOnlyImage(anchor, img) {
    const clone = anchor.cloneNode(true);
    clone.querySelectorAll("img, picture, source").forEach((n) => n.remove());
    if (clone.textContent.trim() !== "") return false;
    return anchor.querySelectorAll("img").length === 1 && anchor.contains(img);
  }
  function transform3(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    const document = element.ownerDocument;
    [...element.querySelectorAll("img")].forEach((img) => {
      const rawSrc = getImgSrc(img);
      if (!rawSrc) return;
      const dmUrl = stripImageParams(rawSrc);
      const alt = (img.getAttribute("alt") || "").trim();
      const picture = img.closest("picture");
      const target = picture && picture.querySelectorAll("img").length === 1 ? picture : img;
      const link = img.closest("a");
      if (link) {
        if (!hasOnlyImage(link, img)) {
          console.warn(`[abbvie-dm-images] skipping DM image inside mixed-content link: ${dmUrl}`);
          return;
        }
        link.setAttribute("title", dmUrl);
        link.textContent = alt || EMPTY_ALT_SENTINEL;
        return;
      }
      const a = document.createElement("a");
      a.setAttribute("href", dmUrl);
      if (alt) a.setAttribute("title", alt);
      a.textContent = dmUrl;
      target.replaceWith(a);
    });
  }

  // tools/importer/import-privacy-center.js
  var PAGE_TEMPLATE = {
    "name": "privacy-center",
    "urls": [
      "https://www.abbvie.com/privacy-center.html"
    ],
    "representativeUrl": "https://www.abbvie.com/privacy-center.html",
    "description": "AbbVie Privacy Center landing page: inset-panel hero, intro with helpful links sidebar, teaser, audience cards, media/text rows on light-blue band, and closing text",
    "blocks": [
      {
        "name": "hero-inset-panel",
        "instances": [
          ".hero-container"
        ]
      },
      {
        "name": "columns-sidebar-links",
        "instances": [
          ".section.grid-container.content-regular:not(.bg-f1f3ff):has(.grid-cols-8)"
        ]
      },
      {
        "name": "columns-teaser",
        "instances": [
          ".teaser .teaser-content"
        ]
      },
      {
        "name": "cards-borderless",
        "instances": [
          ".section.grid-container.content-regular:not(.bg-f1f3ff):has(.grid-cols-4)"
        ]
      },
      {
        "name": "columns-media-text",
        "instances": [
          ".section.grid-container.bg-f1f3ff"
        ]
      }
    ],
    "urlPattern": "/*",
    "sections": [
      {
        "id": "section-1",
        "name": "Hero",
        "selector": [
          ".section.hero-container-container"
        ],
        "style": null,
        "blocks": [
          "hero-inset-panel"
        ],
        "defaultContent": []
      },
      {
        "id": "section-2",
        "name": "Intro and helpful links",
        "selector": [
          ".section.grid-container.content-regular:not(.bg-f1f3ff):has(.grid-cols-8)"
        ],
        "style": null,
        "blocks": [
          "columns-sidebar-links"
        ],
        "defaultContent": []
      },
      {
        "id": "section-3",
        "name": "We are transparent teaser",
        "selector": [
          ".section.teaser-container"
        ],
        "style": null,
        "blocks": [
          "columns-teaser"
        ],
        "defaultContent": [
          ".teaser .teaser-eyebrow"
        ]
      },
      {
        "id": "section-4",
        "name": "Audience cards",
        "selector": [
          ".section.grid-container.content-regular:not(.bg-f1f3ff):has(.grid-cols-4)"
        ],
        "style": null,
        "blocks": [
          "cards-borderless"
        ],
        "defaultContent": []
      },
      {
        "id": "section-5",
        "name": "Choices and commitment",
        "selector": [
          ".section.grid-container.bg-f1f3ff"
        ],
        "style": "light-blue",
        "blocks": [
          "columns-media-text"
        ],
        "defaultContent": []
      },
      {
        "id": "section-6",
        "name": "We prioritize your security",
        "selector": [
          ".section.container-medium.custom-title-container"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          ".section.container-medium .custom-title-wrapper",
          ".section.container-medium .text-container-wrapper"
        ]
      }
    ]
  };
  var parsers = {
    "hero-inset-panel": parse,
    "columns-sidebar-links": parse2,
    "columns-teaser": parse3,
    "cards-borderless": parse4,
    "columns-media-text": parse5
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform3, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_privacy_center_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_privacy_center_exports);
})();
