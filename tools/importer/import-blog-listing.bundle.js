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

  // tools/importer/import-blog-listing.js
  var import_blog_listing_exports = {};
  __export(import_blog_listing_exports, {
    default: () => import_blog_listing_default
  });

  // tools/importer/parsers/hero-split.js
  function parse(element, { document: document2 }) {
    const img = element.querySelector("img.cover-image") || element.querySelector("img");
    const heading = element.querySelector("h1, h2");
    const subheading = element.querySelector("p.subheading") || (heading ? heading.parentElement.querySelector(":scope > p") : null);
    const ctas = Array.from(element.querySelectorAll(".button-group a[href]"));
    const cells = [];
    const imageFrag = document2.createDocumentFragment();
    if (img) {
      imageFrag.appendChild(document2.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const textFrag = document2.createDocumentFragment();
    textFrag.appendChild(document2.createComment(" field:text "));
    if (heading) textFrag.appendChild(heading);
    if (subheading) textFrag.appendChild(subheading);
    ctas.forEach((a) => {
      const p = document2.createElement("p");
      const link = document2.createElement("a");
      link.setAttribute("href", a.getAttribute("href"));
      link.textContent = a.textContent.trim();
      const wrap = document2.createElement(a.classList.contains("secondary-button") ? "em" : "strong");
      wrap.appendChild(link);
      p.appendChild(wrap);
      textFrag.appendChild(p);
    });
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-split", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-featured-article.js
  function parse2(element, { document: document2 }) {
    const grid = element.querySelector(".grid-layout") || element;
    const cols = Array.from(grid.querySelectorAll(":scope > div"));
    const imageCol = cols.find((c) => c.querySelector("img")) || null;
    const textCol = cols.find((c) => c !== imageCol && c.querySelector("h1, h2, h3")) || null;
    const imageCell = [];
    const img = imageCol ? imageCol.querySelector("img") : null;
    if (img) imageCell.push(img);
    const textCell = [];
    if (textCol) {
      const tag = textCol.querySelector(".tag");
      const date = textCol.querySelector(".paragraph-sm");
      const heading = textCol.querySelector("h1, h2, h3");
      const desc = textCol.querySelector(":scope > p");
      const ctas = Array.from(textCol.querySelectorAll(".button-group a[href]"));
      if (tag) {
        const p = document2.createElement("p");
        p.textContent = tag.textContent.trim();
        textCell.push(p);
      }
      if (date) {
        const p = document2.createElement("p");
        p.textContent = date.textContent.trim();
        textCell.push(p);
      }
      if (heading) textCell.push(heading);
      if (desc) textCell.push(desc);
      ctas.forEach((a) => {
        const p = document2.createElement("p");
        const link = document2.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = a.textContent.trim();
        p.appendChild(link);
        textCell.push(p);
      });
    }
    const cells = [[imageCell, textCell]];
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-featured-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse3(element, { document: document2 }) {
    const cards = Array.from(element.querySelectorAll(":scope > a.article-card"));
    const cells = [];
    cards.forEach((card) => {
      const img = card.querySelector(".article-card-image img") || card.querySelector("img");
      const body = card.querySelector(".article-card-body") || card;
      const tag = body.querySelector(".article-card-meta .tag");
      const date = body.querySelector(".article-card-meta .paragraph-sm");
      const heading = body.querySelector("h2, h3, h4");
      const href = card.getAttribute("href");
      const imageFrag = document2.createDocumentFragment();
      if (img) {
        imageFrag.appendChild(document2.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const textFrag = document2.createDocumentFragment();
      textFrag.appendChild(document2.createComment(" field:text "));
      if (tag) {
        const p = document2.createElement("p");
        p.textContent = tag.textContent.trim();
        textFrag.appendChild(p);
      }
      if (date) {
        const p = document2.createElement("p");
        p.textContent = date.textContent.trim();
        textFrag.appendChild(p);
      }
      if (heading) {
        const h = document2.createElement(heading.tagName.toLowerCase());
        if (href) {
          const link = document2.createElement("a");
          link.setAttribute("href", href);
          link.textContent = heading.textContent.trim();
          h.appendChild(link);
        } else {
          h.textContent = heading.textContent.trim();
        }
        textFrag.appendChild(h);
      }
      cells.push([imageFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-article", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var CLEANUP_RULES = [];
  function normalizeUrl(u) {
    if (!u) return "";
    try {
      const parsed = new URL(u, "https://www.wknd-trendsetters.site");
      let path = parsed.pathname.replace(/\.html?$/, "").replace(/\/+$/, "");
      return `${parsed.host.replace(/^www\./, "")}${path || "/"}`;
    } catch (e) {
      return String(u).replace(/[?#].*$/, "").replace(/\/+$/, "");
    }
  }
  function currentPageUrl(payload) {
    const { params, url, document: document2 } = payload || {};
    return params && params.originalURL || url || document2 && document2.location && document2.location.href || "";
  }
  function pageCleanupSelectors(payload) {
    const template = payload && payload.template || {};
    const pc = template.pageCleanup;
    if (!pc) return [];
    if (Array.isArray(pc)) return pc;
    const keys = Object.keys(pc);
    const target = normalizeUrl(currentPageUrl(payload));
    const match = keys.find((k) => normalizeUrl(k) === target);
    if (match) return pc[match] || [];
    if (!target && keys.length === 1) return pc[keys[0]] || [];
    return [];
  }
  function removeUnique(root, selector) {
    let matches;
    try {
      matches = root.querySelectorAll(selector);
    } catch (e) {
      return;
    }
    if (matches.length === 1) matches[0].remove();
  }
  function transform(hookName, element, payload) {
    const root = element || payload && payload.document;
    if (!root) return;
    if (hookName === "beforeTransform") {
      pageCleanupSelectors(payload).forEach((sel) => {
        const selector = typeof sel === "string" ? sel : sel && sel.selector;
        if (selector) removeUnique(root, selector);
      });
      CLEANUP_RULES.forEach((rule) => {
        const selector = typeof rule === "string" ? rule : rule && rule.selector;
        if (!selector) return;
        let matches = [];
        try {
          matches = [...root.querySelectorAll(selector)];
        } catch (e) {
          return;
        }
        matches.filter((el) => !el.closest("main")).forEach((el) => el.remove());
      });
      return;
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(root, [
        "a.skip-link",
        ".navbar",
        "#nav-menu",
        "footer.footer",
        "footer",
        "script",
        "style",
        "link",
        "noscript",
        "iframe"
      ]);
      root.querySelectorAll("*").forEach((el) => {
        [...el.attributes].forEach((attr) => {
          const n = attr.name;
          if (n.startsWith("data-astro-") || n.startsWith("data-cf-") || n === "onclick" || n === "data-track" || n.startsWith("data-analytics")) {
            el.removeAttribute(n);
          }
        });
      });
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var MARKER = "data-excat-section-id";
  function findSection(root, section) {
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
    const sections = template && template.sections || [];
    if (sections.length < 2) return;
    const root = element || payload.document;
    const doc = payload && payload.document || root.ownerDocument || document;
    if (hookName === "beforeTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = findSection(root, section);
        if (!el) continue;
        if (i === 0 && !section.style) continue;
        const hr = doc.createElement("hr");
        if (section.style) hr.setAttribute(MARKER, section.id);
        if (i === 0) hr.setAttribute("data-excat-first-section", "true");
        el.parentNode.insertBefore(hr, el);
      }
      return;
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section.style) continue;
        const marker = root.querySelector(`hr[${MARKER}="${section.id}"]`);
        const sectionEl = marker ? null : findSection(root, section);
        const anchor = marker || sectionEl;
        if (!anchor || !anchor.parentNode) continue;
        const meta = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        let next = anchor.nextSibling;
        while (next && !(next.nodeType === 1 && next.tagName === "HR")) next = next.nextSibling;
        if (next) next.parentNode.insertBefore(meta, next);
        else anchor.parentNode.appendChild(meta);
      }
      root.querySelectorAll("hr[data-excat-first-section]").forEach((hr) => hr.remove());
      root.querySelectorAll(`hr[${MARKER}]`).forEach((hr) => hr.removeAttribute(MARKER));
    }
  }

  // tools/importer/import-blog-listing.js
  var PAGE_TEMPLATE = {
    "name": "blog-listing",
    "urls": [
      "https://www.wknd-trendsetters.site/blog"
    ],
    "description": "Listing page with split hero, a featured-article image-and-text spotlight, a grid of article cards, and a closing call-to-action band",
    "blocks": [
      {
        "name": "hero-split",
        "instances": [
          "main > header.section.secondary-section"
        ],
        "pageInstances": {
          "https://www.wknd-trendsetters.site/blog": [
            "#main-content > header"
          ]
        }
      },
      {
        "name": "columns-featured-article",
        "instances": [
          "main > section.section:not(.secondary-section):not(.accent-section)"
        ],
        "pageInstances": {
          "https://www.wknd-trendsetters.site/blog": [
            "#main-content > section:nth-child(2)"
          ]
        }
      },
      {
        "name": "cards-article",
        "instances": [
          "main > section.section.secondary-section > .container > .grid-layout.desktop-4-column"
        ],
        "pageInstances": {
          "https://www.wknd-trendsetters.site/blog": [
            "#articles > div > div.grid-layout.desktop-4-column.tablet-2-column-1.mobile-portrait-1-column.grid-gap-md"
          ]
        }
      }
    ],
    "sections": [
      {
        "id": "hero",
        "name": "hero",
        "selector": [
          "main > header.section.secondary-section"
        ],
        "style": "light",
        "blocks": [
          "hero-split"
        ],
        "defaultContent": []
      },
      {
        "id": "featured-article",
        "name": "featured-article",
        "selector": [
          "main > section.section:not(.secondary-section):not(.accent-section)"
        ],
        "style": null,
        "blocks": [
          "columns-featured-article"
        ],
        "defaultContent": []
      },
      {
        "id": "latest-articles",
        "name": "latest-articles",
        "selector": [
          "main > section.section.secondary-section"
        ],
        "style": "light",
        "blocks": [
          "cards-article"
        ],
        "defaultContent": [
          "main > section.section.secondary-section > .container > .utility-text-align-center"
        ]
      },
      {
        "id": "subscribe-cta",
        "name": "subscribe-cta",
        "selector": [
          "main > section.section.accent-section"
        ],
        "style": "accent",
        "blocks": [],
        "defaultContent": [
          "main > section.section.accent-section h2",
          "main > section.section.accent-section p",
          "main > section.section.accent-section .button-group"
        ]
      }
    ]
  };
  var parsers = {
    "hero-split": parse,
    "columns-featured-article": parse2,
    "cards-article": parse3
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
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
  function findBlocksOnPage(document2, template, url) {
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
        matches = document2.querySelectorAll(selector);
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
    const { document: document2, params } = payload;
    executeTransformers("beforeTransform", document2.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document2, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document2.querySelector(s);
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
  var import_blog_listing_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document: document2, url, params } = payload;
      const main = document2.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document2.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document: document2, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document2.createElement("hr"));
      WebImporter.rules.createMetadata(main, document2);
      WebImporter.rules.transformBackgroundImages(main, document2);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document2);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document2.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_blog_listing_exports);
})();
