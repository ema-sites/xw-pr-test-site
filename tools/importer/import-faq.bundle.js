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

  // tools/importer/import-faq.js
  var import_faq_exports = {};
  __export(import_faq_exports, {
    default: () => import_faq_default
  });

  // tools/importer/parsers/columns-featured.js
  var INLINE_TAGS = /* @__PURE__ */ new Set(["A", "SPAN", "STRONG", "EM", "B", "I", "SMALL"]);
  var WRAPPER_TAGS = /* @__PURE__ */ new Set(["DIV", "SECTION", "ARTICLE", "HEADER", "FOOTER"]);
  function collectContent(root, document2, out = []) {
    Array.from(root.children).forEach((child) => {
      if (WRAPPER_TAGS.has(child.tagName)) {
        collectContent(child, document2, out);
      } else if (INLINE_TAGS.has(child.tagName)) {
        if (!child.textContent.trim() && !child.querySelector("img, picture")) return;
        const p = document2.createElement("p");
        p.appendChild(child);
        out.push(p);
      } else {
        out.push(child);
      }
    });
    return out;
  }
  function parseHomeFeaturedArticle(element, document2) {
    const imageCol = element.querySelector(":scope > .featured-article-image");
    const textCol = element.querySelector(":scope > div:not(.featured-article-image)");
    const left = [];
    const img = imageCol ? imageCol.querySelector("img") : element.querySelector("img");
    if (img) left.push(img);
    const right = [];
    if (textCol) {
      const tag = textCol.querySelector(":scope > .tag");
      const heading = textCol.querySelector("h1, h2, h3");
      const desc = textCol.querySelector(":scope > p:not(.tag)");
      if (tag) right.push(tag);
      if (heading) right.push(heading);
      if (desc) right.push(desc);
      textCol.querySelectorAll(".featured-article-footer a").forEach((a) => {
        const p = document2.createElement("p");
        const link = document2.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = a.textContent.trim();
        p.appendChild(link);
        right.push(p);
      });
    }
    return [[left, right]];
  }
  function parseGenericGrid(element, document2) {
    const columns = Array.from(element.querySelectorAll(":scope > div"));
    if (!columns.length) {
      return [[collectContent(element, document2)]];
    }
    const row = columns.map((col) => collectContent(col, document2));
    return [row];
  }
  function parse(element, { document: document2 }) {
    const isHomeFeatured = element.classList.contains("featured-article") || !!element.querySelector(":scope > .featured-article-image");
    const cells = isHomeFeatured ? parseHomeFeaturedArticle(element, document2) : parseGenericGrid(element, document2);
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-featured", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse2(element, { document: document2 }) {
    let items = Array.from(element.querySelectorAll(":scope > .faq-item"));
    if (!items.length) items = Array.from(element.querySelectorAll(":scope > details"));
    const cells = [];
    items.forEach((item) => {
      const question = item.querySelector(":scope > .faq-question, :scope > summary, :scope > button");
      const answer = item.querySelector(":scope > .faq-answer") || item.querySelector(":scope > div:not(.faq-question)");
      const summaryFrag = document2.createDocumentFragment();
      let qText = "";
      if (question) {
        const label = question.querySelector(":scope > span:not(.faq-icon)");
        qText = (label || question).textContent.replace(/\s+/g, " ").trim();
      }
      if (qText) {
        summaryFrag.appendChild(document2.createComment(" field:summary "));
        summaryFrag.appendChild(document2.createTextNode(qText));
      }
      const textFrag = document2.createDocumentFragment();
      if (answer && answer.textContent.trim()) {
        textFrag.appendChild(document2.createComment(" field:text "));
        const hasBlockChildren = answer.querySelector("p, ul, ol, h2, h3, h4, h5, h6, img");
        if (hasBlockChildren) {
          Array.from(answer.childNodes).forEach((n) => textFrag.appendChild(n));
        } else {
          const p = document2.createElement("p");
          Array.from(answer.childNodes).forEach((n) => p.appendChild(n));
          textFrag.appendChild(p);
        }
      }
      cells.push([summaryFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-cleanup.js
  function transform(hookName, element, payload) {
    var _a;
    if (hookName === "beforeTransform") {
      WebImporter.DOMUtils.remove(element, [
        "a.skip-link",
        "div.navbar",
        "footer.footer.inverse-footer",
        "#nav-menu",
        ".nav-megamenu",
        "#nav-toggle",
        ".mega-menu",
        "button.nav-mobile-menu-button"
      ]);
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(element, [
        // keep <header class="section ..."> content sections (FAQ page intro)
        "header:not(.section)",
        "footer",
        "nav",
        "script",
        "style",
        "noscript",
        "link",
        "iframe"
      ]);
      const base = ((_a = payload == null ? void 0 : payload.params) == null ? void 0 : _a.originalURL) || (payload == null ? void 0 : payload.url);
      if (base) {
        element.querySelectorAll("img[src]").forEach((img) => {
          const src = img.getAttribute("src");
          if (!src || /^(data:|https?:|\/\/|\.\/|\.\.\/|\/)/i.test(src)) return;
          try {
            img.setAttribute("src", new URL(src, base).toString());
          } catch (e) {
          }
        });
      }
      element.querySelectorAll("*").forEach((el) => {
        ["onclick", "data-track", "data-analytics", "data-gtm"].forEach((attr) => {
          if (el.hasAttribute(attr)) el.removeAttribute(attr);
        });
      });
    }
  }

  // tools/importer/transformers/wknd-sections.js
  var MARKER_ATTR = "data-excat-section-id";
  function findSectionElement(root, section, claimed) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (const sel of selectors) {
      if (!sel) continue;
      try {
        const el = [...root.querySelectorAll(sel)].find((c) => !claimed || !claimed.has(c));
        if (el) return el;
      } catch (e) {
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && template.sections;
    if (!sections || sections.length < 2) return;
    const doc = element.ownerDocument || document;
    if (hookName === "beforeTransform") {
      const claimed = /* @__PURE__ */ new Set();
      const resolved = sections.map((section) => {
        const el = findSectionElement(element, section, claimed);
        if (el) claimed.add(el);
        return { section, el };
      });
      for (let i = resolved.length - 1; i >= 0; i -= 1) {
        const { section, el } = resolved[i];
        if (!el) continue;
        const isFirst = i === 0;
        if (isFirst && !section.style) continue;
        const hr = doc.createElement("hr");
        if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
        if (isFirst) hr.setAttribute("data-excat-first", "true");
        el.parentNode.insertBefore(hr, el);
      }
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);
        if (section.style) {
          const metadata = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          let anchor = null;
          if (marker) {
            let cursor = marker.nextElementSibling;
            let last = marker;
            while (cursor && cursor.tagName !== "HR") {
              last = cursor;
              cursor = cursor.nextElementSibling;
            }
            anchor = last;
          } else {
            anchor = findSectionElement(element, section);
          }
          if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(metadata, anchor.nextSibling);
          }
        }
        if (marker) {
          if (marker.hasAttribute("data-excat-first")) {
            marker.remove();
          } else {
            marker.removeAttribute(MARKER_ATTR);
          }
        }
      }
    }
  }

  // tools/importer/import-faq.js
  var PAGE_TEMPLATE = {
    "name": "faq",
    "urls": [
      "https://www.wknd-trendsetters.site/faq"
    ],
    "representativeUrl": "https://www.wknd-trendsetters.site/faq",
    "description": "WKND Trendsetters FAQ page: intro text beside photo, FAQ accordion, contact details and closing join CTA",
    "urlPattern": "/faq",
    "blocks": [
      {
        "name": "columns-featured",
        "instances": [
          "header.section.secondary-section .grid-layout",
          "section.section.secondary-section .grid-layout"
        ]
      },
      {
        "name": "accordion-faq",
        "instances": [
          ".faq-list"
        ]
      }
    ],
    "sections": [
      {
        "id": "rc1",
        "name": "Page Intro",
        "selector": [
          "#main-content > header.section.secondary-section",
          "header.section.secondary-section"
        ],
        "style": "light-grey",
        "blocks": [
          "columns-featured"
        ],
        "defaultContent": []
      },
      {
        "id": "rc2",
        "name": "FAQ List",
        "selector": [
          "section.section:has(.faq-list)",
          "#main-content > section.section:nth-of-type(1)"
        ],
        "style": null,
        "blocks": [
          "accordion-faq"
        ],
        "defaultContent": []
      },
      {
        "id": "rc3",
        "name": "Let's Connect",
        "selector": [
          "section.section.secondary-section",
          "#main-content > section.section.secondary-section"
        ],
        "style": "light-grey",
        "blocks": [
          "columns-featured"
        ],
        "defaultContent": []
      },
      {
        "id": "rc4",
        "name": "Join CTA",
        "selector": [
          "section.section.accent-section",
          "#main-content > section.section.accent-section"
        ],
        "style": "lime, centered",
        "blocks": [],
        "defaultContent": [
          "section.accent-section h2",
          "section.accent-section p",
          "section.accent-section .button-group"
        ]
      }
    ]
  };
  var parsers = {
    "columns-featured": parse,
    "accordion-faq": parse2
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
  var import_faq_default = {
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
  return __toCommonJS(import_faq_exports);
})();
