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

  // tools/importer/import-home.js
  var import_home_exports = {};
  __export(import_home_exports, {
    default: () => import_home_default
  });

  // tools/importer/parsers/hero-panel-overlap.js
  function parse(element, { document }) {
    const cells = [];
    const img = element.querySelector(".hero-container-bg img") || element.querySelector("img:not(.hero-container-item-authoring-data img)");
    if (img) {
      const imageCell = document.createDocumentFragment();
      imageCell.appendChild(document.createComment(" field:image "));
      imageCell.appendChild(img);
      cells.push([imageCell]);
    } else {
      cells.push([""]);
    }
    const content = element.querySelector(".hero-container-content-width") || element;
    const textNodes = [];
    const heading = content.querySelector("h1, h2, h3, h4, h5, h6");
    if (heading) textNodes.push(heading);
    content.querySelectorAll(".text-container p, .text-container ul, .text-container ol").forEach((el) => {
      if (el.textContent.trim()) textNodes.push(el);
    });
    content.querySelectorAll("a.button").forEach((a) => {
      const p = a.closest("p") || a;
      if (!textNodes.includes(p)) textNodes.push(p);
    });
    if (textNodes.length) {
      const textCell = document.createDocumentFragment();
      textCell.appendChild(document.createComment(" field:text "));
      textNodes.forEach((n) => textCell.appendChild(n));
      cells.push([textCell]);
    } else {
      cells.push([""]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-panel-overlap", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-text-aside.js
  function parse2(element, { document }) {
    const mainCol = element.querySelector(":scope > .text-container-container");
    const leftCell = [];
    if (mainCol) {
      mainCol.querySelectorAll(".text-container p, .text-container ul, .text-container ol, h1, h2, h3, h4, h5, h6").forEach((el) => {
        if (el.textContent.trim()) leftCell.push(el);
      });
    }
    const asideCol = element.querySelector(":scope > .eyebrow-text-container, :scope > .cta-container:not(.text-container-container)");
    const rightCell = [];
    if (asideCol) {
      asideCol.querySelectorAll(".eyebrow-text-text").forEach((span) => {
        const text = span.textContent.trim();
        if (!text) return;
        const p = document.createElement("p");
        p.textContent = text;
        rightCell.push(p);
      });
      asideCol.querySelectorAll(".cta a[href]").forEach((a) => {
        const p = document.createElement("p");
        const link = document.createElement("a");
        link.href = a.getAttribute("href");
        link.textContent = a.textContent.trim();
        p.appendChild(link);
        rightCell.push(p);
      });
    }
    const cells = [[leftCell.length ? leftCell : "", rightCell.length ? rightCell : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-text-aside", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-teaser.js
  function parse3(element, { document }) {
    const leftCell = [];
    const left = element.querySelector(".teaser-left");
    const titleEl = left && left.querySelector(".teaser-title, h1, h2, h3, h4, h5, h6") || element.querySelector(".teaser-title");
    if (titleEl) {
      const h2 = document.createElement("h2");
      h2.textContent = titleEl.textContent.replace(/\s+/g, " ").trim();
      leftCell.push(h2);
    }
    const rightCell = [];
    const right = element.querySelector(".teaser-right") || element;
    right.querySelectorAll(".teaser-description p, .teaser-description ul, .teaser-description ol").forEach((el) => {
      if (el.textContent.trim()) rightCell.push(el);
    });
    right.querySelectorAll(":scope > .button-container, :scope > p > a.button").forEach((el) => {
      const p = el.tagName === "P" ? el : el.closest("p");
      if (p && !rightCell.includes(p)) rightCell.push(p);
    });
    const cells = [[leftCell.length ? leftCell : "", rightCell.length ? rightCell : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-teaser", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-eyebrow.js
  function parse4(element, { document }) {
    const cells = [];
    const cards = element.querySelectorAll(":scope > .custom-image-container");
    cards.forEach((card) => {
      const img = card.querySelector(".custom-image img");
      let imageCell = "";
      if (img) {
        imageCell = document.createDocumentFragment();
        imageCell.appendChild(document.createComment(" field:image "));
        imageCell.appendChild(img);
      }
      const textNodes = [];
      const eyebrow = card.querySelector(".eyebrow-text-text");
      if (eyebrow && eyebrow.textContent.trim()) {
        const h3 = document.createElement("h3");
        h3.textContent = eyebrow.textContent.trim();
        textNodes.push(h3);
      }
      card.querySelectorAll(".text-container p, .text-container ul, .text-container ol").forEach((el) => {
        if (el.textContent.trim()) textNodes.push(el);
      });
      card.querySelectorAll(".cta a[href]").forEach((a) => {
        const p = document.createElement("p");
        const link = document.createElement("a");
        link.href = a.getAttribute("href");
        link.textContent = a.textContent.trim();
        p.appendChild(link);
        textNodes.push(p);
      });
      let textCell = "";
      if (textNodes.length) {
        textCell = document.createDocumentFragment();
        textCell.appendChild(document.createComment(" field:text "));
        textNodes.forEach((n) => textCell.appendChild(n));
      }
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-eyebrow", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-image-text.js
  function parse5(element, { document }) {
    const cells = [];
    const cols = [...element.querySelectorAll(":scope > .grid-section")];
    let pendingImage = null;
    cols.forEach((col) => {
      if (col.classList.contains("custom-image-container")) {
        const img = col.querySelector(".custom-image img");
        if (pendingImage) cells.push([pendingImage, ""]);
        pendingImage = img || null;
        return;
      }
      if (!col.classList.contains("text-container-container") && !col.classList.contains("custom-title-container")) {
        return;
      }
      const textNodes = [];
      col.querySelectorAll(".custom-title h1, .custom-title h2, .custom-title h3, .custom-title h4, .custom-title h5, .custom-title h6").forEach((h) => {
        const h2 = document.createElement("h2");
        h2.textContent = h.textContent.trim();
        textNodes.push(h2);
      });
      col.querySelectorAll(".text-container > div > p, .text-container > div > ul, .text-container > div > ol").forEach((el) => {
        if (el.textContent.trim()) textNodes.push(el);
      });
      cells.push([pendingImage || "", textNodes.length ? textNodes : ""]);
      pendingImage = null;
    });
    if (pendingImage) cells.push([pendingImage, ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-image-text", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/abbvie-cleanup.js
  function removeAll(root, selectors) {
    selectors.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el) => el.remove());
    });
  }
  function isEmptySeparatorSection(section) {
    const children = [...section.children];
    if (!children.length) return section.textContent.trim() === "";
    return children.every((c) => c.classList.contains("separator-wrapper")) && section.textContent.trim() === "" && !section.querySelector("img, picture, video, iframe");
  }
  function transform(hookName, element, payload) {
    const root = element;
    if (hookName === "beforeTransform") {
      removeAll(root, [
        "header.header-wrapper",
        "footer.footer-wrapper",
        "header",
        "footer",
        "nav#nav",
        // OneTrust cookie consent banner / preference center
        "#onetrust-consent-sdk",
        "#onetrust-banner-sdk",
        "#onetrust-pc-sdk",
        ".onetrust-pc-dark-filter",
        "iframe.ot-text-resize",
        // Tracking pixels
        "iframe#universal_pixel_qeyyfbt",
        "iframe",
        'img[src*="t.co/i/adsct"]',
        'img[src*="analytics.twitter.com"]',
        // Non-content elements
        "script",
        "style",
        "noscript",
        "link",
        // AEM authoring-data leftovers (duplicate of rendered hero content)
        ".hero-container-item-authoring-data"
      ]);
      const main = root.querySelector("#main-content") || root.querySelector("main") || root;
      [...main.querySelectorAll(":scope > .section.separator-container")].forEach((section) => {
        if (isEmptySeparatorSection(section)) section.remove();
      });
    }
    if (hookName === "afterTransform") {
      removeAll(root, [
        "header",
        "footer",
        "#onetrust-consent-sdk",
        '[id^="onetrust-"]',
        ".hero-container-item-authoring-data",
        "script",
        "style",
        "noscript",
        "link",
        "iframe"
      ]);
      root.querySelectorAll(".separator-wrapper, .abbvie-separator").forEach((el) => {
        if (el.textContent.trim() === "" && !el.querySelector("img, picture")) el.remove();
      });
      root.querySelectorAll("*").forEach((el) => {
        [...el.attributes].forEach((attr) => {
          const n = attr.name;
          if (n.startsWith("data-aue-") || n.startsWith("data-analytics") || n.startsWith("data-track") || n === "data-block-status" || n === "data-section-status" || n.startsWith("on")) {
            el.removeAttribute(n);
          }
        });
      });
    }
  }

  // tools/importer/transformers/abbvie-sections.js
  var MARKER_ATTR = "data-excat-section-id";
  var FIRST_ATTR = "data-excat-first-section";
  function findSectionElement(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const sel = selectors[i];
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
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;
    const document = element.ownerDocument || payload.document;
    if (hookName === "beforeTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = findSectionElement(element, section);
        if (!el || !el.parentNode) continue;
        if (i === 0) {
          if (section.style) {
            const hr2 = document.createElement("hr");
            hr2.setAttribute(MARKER_ATTR, section.id);
            hr2.setAttribute(FIRST_ATTR, "true");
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
        const metaBlock = WebImporter.Blocks.createBlock(document, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        if (marker) {
          let next = marker.nextSibling;
          while (next && !(next.nodeType === 1 && next.tagName === "HR")) {
            next = next.nextSibling;
          }
          marker.parentNode.insertBefore(metaBlock, next);
          if (marker.hasAttribute(FIRST_ATTR)) {
            marker.remove();
          } else {
            marker.removeAttribute(MARKER_ATTR);
          }
        } else {
          const el = findSectionElement(element, section);
          if (el && el.parentNode) {
            el.parentNode.insertBefore(metaBlock, el.nextSibling);
          }
        }
      }
      element.querySelectorAll(`hr[${MARKER_ATTR}]`).forEach((hr) => {
        if (hr.hasAttribute(FIRST_ATTR)) hr.remove();
        else hr.removeAttribute(MARKER_ATTR);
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
    if (u.pathname.startsWith("/is/image/")) {
      return "scene7";
    }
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
  function isSoleMeaningfulDescendant(anchor, img) {
    if (anchor.textContent.trim() !== "") return false;
    const media = anchor.querySelectorAll("img, video, iframe, svg");
    return media.length === 1 && media[0] === img;
  }
  function transform3(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    const document = element.ownerDocument;
    [...element.querySelectorAll("img")].forEach((img) => {
      const src = img.getAttribute("src") || "";
      if (!isDynamicMediaImageUrl(src)) return;
      const alt = (img.getAttribute("alt") || "").trim();
      const anchor = img.closest("a");
      if (anchor) {
        if (!isSoleMeaningfulDescendant(anchor, img)) {
          console.warn(`[abbvie-dm-images] Skipping DM image inside mixed-content link: ${src}`);
          return;
        }
        anchor.setAttribute("title", src);
        anchor.textContent = alt || EMPTY_ALT_SENTINEL;
        return;
      }
      const a = document.createElement("a");
      a.setAttribute("href", src);
      if (alt) a.setAttribute("title", alt);
      a.textContent = src;
      const picture = img.parentElement && img.parentElement.tagName === "PICTURE" ? img.parentElement : null;
      (picture || img).replaceWith(a);
    });
  }

  // tools/importer/import-home.js
  var PAGE_TEMPLATE = {
    "name": "home",
    "urls": [
      "https://privacy.abbvie/"
    ],
    "representativeUrl": "https://privacy.abbvie/",
    "description": "AbbVie Privacy Center home page",
    "blocks": [
      {
        "name": "hero-panel-overlap",
        "instances": [
          ".hero-container.block"
        ]
      },
      {
        "name": "columns-text-aside",
        "instances": [
          ".grid-container-inner:has(> .grid-cols-8.text-container-container)"
        ]
      },
      {
        "name": "columns-teaser",
        "instances": [
          ".teaser.block .teaser-content"
        ]
      },
      {
        "name": "cards-eyebrow",
        "instances": [
          ".grid-container-inner:has(> .custom-image-container.eyebrow-text-container.cta-container)"
        ]
      },
      {
        "name": "columns-image-text",
        "instances": [
          ".grid-container-inner:has(> .grid-cols-6.custom-image-container)"
        ]
      }
    ],
    "urlPattern": "/",
    "sections": [
      {
        "id": "section-1",
        "name": "Hero",
        "selector": [
          ".section.hero-container-container",
          "#main-content > div.section.abbvie-container.content-wide.large-radius.container-full-width.height-default.no-bottom-margin.hero-container-container.custom-title-container.separator-container.text-container-container"
        ],
        "style": null,
        "blocks": [
          "hero-panel-overlap"
        ],
        "defaultContent": []
      },
      {
        "id": "section-2",
        "name": "Intro with helpful links",
        "selector": [
          ".section.grid-container:has(> .grid-container-inner > .grid-cols-8.text-container-container)",
          "#main-content > div.section.abbvie-container.grid-container.content-regular:nth-of-type(2)"
        ],
        "style": null,
        "blocks": [
          "columns-text-aside"
        ],
        "defaultContent": []
      },
      {
        "id": "section-3",
        "name": "We are transparent teaser",
        "selector": [
          ".section.teaser-container",
          "#main-content > div.section.abbvie-container.content-wide.no-bottom-margin.teaser-container"
        ],
        "style": null,
        "blocks": [
          "columns-teaser"
        ],
        "defaultContent": [
          ".teaser.block .teaser-eyebrow"
        ]
      },
      {
        "id": "section-4",
        "name": "Audience cards",
        "selector": [
          ".section.grid-container:has(> .grid-container-inner > .custom-image-container.eyebrow-text-container)",
          "#main-content > div.section.abbvie-container.grid-container.content-regular:nth-of-type(4)"
        ],
        "style": null,
        "blocks": [
          "cards-eyebrow"
        ],
        "defaultContent": []
      },
      {
        "id": "section-5",
        "name": "Choices and commitment",
        "selector": [
          ".section.grid-container.bg-f1f3ff",
          "#main-content > div.section.abbvie-container.grid-container.regular-padding.padding-bottom.bg-f1f3ff.content-regular"
        ],
        "style": "light-blue",
        "blocks": [
          "columns-image-text"
        ],
        "defaultContent": []
      },
      {
        "id": "section-6",
        "name": "We prioritize your security",
        "selector": [
          ".section.container-medium.custom-title-container",
          "#main-content > div.section.abbvie-container.content-regular.container-medium.height-short.no-bottom-margin.custom-title-container.separator-container.text-container-container"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          ".section.container-medium.custom-title-container > .custom-title-wrapper",
          ".section.container-medium.custom-title-container > .text-container-wrapper"
        ]
      }
    ]
  };
  var parsers = {
    "hero-panel-overlap": parse,
    "columns-text-aside": parse2,
    "columns-teaser": parse3,
    "cards-eyebrow": parse4,
    "columns-image-text": parse5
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
  var import_home_default = {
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
  return __toCommonJS(import_home_exports);
})();
