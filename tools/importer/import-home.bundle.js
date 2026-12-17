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

  // tools/importer/parsers/hero-fullbleed.js
  function parse(element, { document: document2 }) {
    const cells = [];
    const img = element.querySelector(".hero-bg img");
    const imageFrag = document2.createDocumentFragment();
    if (img) {
      imageFrag.appendChild(document2.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const inner = element.querySelector(".hero-content-inner") || element.querySelector(".hero-content");
    const textFrag = document2.createDocumentFragment();
    if (inner) {
      const tag = inner.querySelector(":scope > .tag");
      const heading = inner.querySelector("h1, h2");
      const lead = inner.querySelector(":scope > .hero-lead, :scope > p.paragraph-xl");
      const ctas = Array.from(inner.querySelectorAll(".button-group a"));
      const parts = [];
      if (tag) parts.push(tag);
      if (heading) parts.push(heading);
      if (lead && lead !== tag) parts.push(lead);
      ctas.forEach((a) => {
        const p = document2.createElement("p");
        const link = document2.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = a.textContent.trim();
        if (a.classList.contains("accent-button")) {
          const strong = document2.createElement("strong");
          strong.appendChild(link);
          p.appendChild(strong);
        } else {
          const em = document2.createElement("em");
          em.appendChild(link);
          p.appendChild(em);
        }
        parts.push(p);
      });
      if (parts.length) {
        textFrag.appendChild(document2.createComment(" field:text "));
        parts.forEach((p) => textFrag.appendChild(p));
      }
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-fullbleed", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-featured.js
  function parse2(element, { document: document2 }) {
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
    const cells = [[left, right]];
    const block = WebImporter.Blocks.createBlock(document2, { name: "columns-featured", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-cards.js
  function parse3(element, { document: document2 }) {
    const labels = Array.from(element.querySelectorAll(".tab-menu > .tab-menu-link"));
    const panes = Array.from(element.querySelectorAll(".tab-pane"));
    const cells = [];
    panes.forEach((pane, i) => {
      const labelText = labels[i] ? labels[i].textContent.trim() : "";
      const cards = Array.from(pane.querySelectorAll("a.article-card"));
      cards.forEach((card) => {
        const titleFrag = document2.createDocumentFragment();
        if (labelText) {
          titleFrag.appendChild(document2.createComment(" field:title "));
          titleFrag.appendChild(document2.createTextNode(labelText));
        }
        const contentFrag = document2.createDocumentFragment();
        const nodes = [];
        const href = card.getAttribute("href");
        const img = card.querySelector(".article-card-image img");
        const tag = card.querySelector(".article-card-meta .tag");
        const heading = card.querySelector(".article-card-body h2, .article-card-body h3, .article-card-body h4");
        const desc = card.querySelector(".article-card-body > p");
        if (img) {
          contentFrag.appendChild(document2.createComment(" field:content_image "));
          const p = document2.createElement("p");
          p.appendChild(img);
          contentFrag.appendChild(p);
        }
        if (tag) {
          const p = document2.createElement("p");
          p.textContent = tag.textContent.trim();
          nodes.push(p);
        }
        if (heading) {
          const h = document2.createElement(heading.tagName);
          if (href) {
            const link = document2.createElement("a");
            link.setAttribute("href", href);
            link.textContent = heading.textContent.trim();
            h.appendChild(link);
          } else {
            h.textContent = heading.textContent.trim();
          }
          nodes.push(h);
        }
        if (desc) {
          const p = document2.createElement("p");
          p.textContent = desc.textContent.trim();
          nodes.push(p);
        }
        if (nodes.length) {
          contentFrag.appendChild(document2.createComment(" field:content_richtext "));
          nodes.forEach((n) => contentFrag.appendChild(n));
        }
        cells.push([titleFrag, contentFrag]);
      });
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "tabs-cards", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-ticker.js
  function parse4(element, { document: document2 }) {
    const track = element.querySelector(".ticker-track") || element;
    let labels = Array.from(track.querySelectorAll(":scope > span:not(.ticker-sep)")).map((s) => s.textContent.trim());
    if (!labels.length) {
      labels = track.textContent.split("\xB7").map((t) => t.replace(/\s+/g, " ").trim());
    }
    const seen = /* @__PURE__ */ new Set();
    const cells = [];
    labels.forEach((label) => {
      if (!label || label === "\xB7" || seen.has(label)) return;
      seen.add(label);
      const imageFrag = document2.createDocumentFragment();
      const textFrag = document2.createDocumentFragment();
      textFrag.appendChild(document2.createComment(" field:text "));
      const p = document2.createElement("p");
      p.textContent = label;
      textFrag.appendChild(p);
      cells.push([imageFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-ticker", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse5(element, { document: document2 }) {
    const items = Array.from(element.querySelectorAll(":scope > .faq-item"));
    const cells = [];
    items.forEach((item) => {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      const summaryFrag = document2.createDocumentFragment();
      let qText = "";
      if (question) {
        const label = question.querySelector("span:not(.faq-icon)");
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

  // tools/importer/parsers/cards-numbered.js
  function parse6(element, { document: document2 }) {
    const items = Array.from(element.querySelectorAll(":scope > .editorial-index-item"));
    const cells = [];
    items.forEach((item) => {
      const number = item.querySelector(".editorial-index-number");
      const heading = item.querySelector("h2, h3, h4, h5, h6");
      const paragraphs = Array.from(item.querySelectorAll(":scope > div p"));
      const imageFrag = document2.createDocumentFragment();
      const img = item.querySelector("img");
      if (img) {
        imageFrag.appendChild(document2.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const textFrag = document2.createDocumentFragment();
      const nodes = [];
      if (number && number.textContent.trim()) {
        const p = document2.createElement("p");
        p.textContent = number.textContent.trim();
        nodes.push(p);
      }
      if (heading) nodes.push(heading);
      paragraphs.forEach((p) => nodes.push(p));
      if (nodes.length) {
        textFrag.appendChild(document2.createComment(" field:text "));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-numbered", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse7(element, { document: document2 }) {
    const images = Array.from(element.querySelectorAll(":scope > img"));
    const sibling = element.nextElementSibling;
    if (sibling && sibling.classList.contains("utility-margin-top-lg")) {
      const wide = sibling.querySelector("img.gallery-img--wide");
      if (wide) {
        images.push(wide);
        sibling.remove();
      }
    }
    const cells = [];
    images.forEach((img) => {
      const imageFrag = document2.createDocumentFragment();
      imageFrag.appendChild(document2.createComment(" field:image "));
      imageFrag.appendChild(img);
      cells.push([imageFrag, ""]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-cta.js
  function parse8(element, { document: document2 }) {
    const cells = [];
    const imageFrag = document2.createDocumentFragment();
    const img = element.querySelector("img");
    if (img) {
      imageFrag.appendChild(document2.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const heading = element.querySelector("h1, h2, h3");
    const lead = element.querySelector(":scope > p");
    const ctas = Array.from(element.querySelectorAll(".button-group a"));
    const nodes = [];
    if (heading) nodes.push(heading);
    if (lead) nodes.push(lead);
    ctas.forEach((a) => {
      const p = document2.createElement("p");
      const link = document2.createElement("a");
      link.setAttribute("href", a.getAttribute("href"));
      link.textContent = a.textContent.trim();
      const wrap = document2.createElement(a.classList.contains("button--ghost") ? "em" : "strong");
      wrap.appendChild(link);
      p.appendChild(wrap);
      nodes.push(p);
    });
    const textFrag = document2.createDocumentFragment();
    if (nodes.length) {
      textFrag.appendChild(document2.createComment(" field:text "));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-cta", cells });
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
        "#nav-toggle"
      ]);
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(element, [
        "header",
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
    const sections = template && template.sections;
    if (!sections || sections.length < 2) return;
    const doc = element.ownerDocument || document;
    if (hookName === "beforeTransform") {
      const resolved = sections.map((section) => ({ section, el: findSectionElement(element, section) }));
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

  // tools/importer/import-home.js
  var PAGE_TEMPLATE = {
    "name": "home",
    "urls": [
      "https://wknd-adventures.com/"
    ],
    "representativeUrl": "https://wknd-adventures.com/",
    "description": "WKND Adventures home page: full-bleed hero, featured article, activity tabs, ticker, intro, FAQ, editorial index, gallery and closing CTA",
    "urlPattern": "/",
    "blocks": [
      {
        "name": "hero-fullbleed",
        "instances": [
          "section.hero-section.hero-section--full"
        ]
      },
      {
        "name": "columns-featured",
        "instances": [
          ".featured-article"
        ]
      },
      {
        "name": "tabs-cards",
        "instances": [
          ".tab-container"
        ]
      },
      {
        "name": "cards-ticker",
        "instances": [
          ".ticker-strip"
        ]
      },
      {
        "name": "accordion-faq",
        "instances": [
          ".faq-list"
        ]
      },
      {
        "name": "cards-numbered",
        "instances": [
          ".editorial-index"
        ]
      },
      {
        "name": "cards-gallery",
        "instances": [
          ".grid-layout.grid-images"
        ]
      },
      {
        "name": "hero-cta",
        "instances": [
          "section.accent-section > .container"
        ]
      }
    ],
    "sections": [
      {
        "id": "rc1",
        "name": "Hero",
        "selector": [
          "section.hero-section.hero-section--full"
        ],
        "style": null,
        "blocks": [
          "hero-fullbleed"
        ],
        "defaultContent": []
      },
      {
        "id": "rc2",
        "name": "Featured Article",
        "selector": [
          "section.secondary-section:has(.featured-article)",
          "#main-content > section.section.secondary-section:nth-of-type(2)"
        ],
        "style": "beige",
        "blocks": [
          "columns-featured"
        ],
        "defaultContent": []
      },
      {
        "id": "rc3",
        "name": "Browse by Activity",
        "selector": [
          "section.section:has(.tab-container)",
          "#main-content > section.section:nth-of-type(3)"
        ],
        "style": null,
        "blocks": [
          "tabs-cards"
        ],
        "defaultContent": [
          ".section-heading"
        ]
      },
      {
        "id": "rc4",
        "name": "Activity Ticker",
        "selector": [
          "div.ticker-strip"
        ],
        "style": null,
        "blocks": [
          "cards-ticker"
        ],
        "defaultContent": []
      },
      {
        "id": "rc5",
        "name": "Start Here",
        "selector": [
          "section.inverse-section:not(:has(.grid-images))",
          "#main-content > section.section.inverse-section:nth-of-type(4)"
        ],
        "style": "dark",
        "blocks": [],
        "defaultContent": [
          ".container--narrow > .tag",
          ".container--narrow > h2",
          ".container--narrow > p",
          ".container--narrow > .button-group"
        ]
      },
      {
        "id": "rc6",
        "name": "Quick Answers",
        "selector": [
          "section.section:has(.faq-list)",
          "#main-content > section.section:nth-of-type(5)"
        ],
        "style": null,
        "blocks": [
          "accordion-faq"
        ],
        "defaultContent": [
          ".section-heading"
        ]
      },
      {
        "id": "rc7",
        "name": "How We Work",
        "selector": [
          "section.secondary-section:has(.editorial-index)",
          "#main-content > section.section.secondary-section:nth-of-type(6)"
        ],
        "style": "beige",
        "blocks": [
          "cards-numbered"
        ],
        "defaultContent": [
          ".section-heading"
        ]
      },
      {
        "id": "rc8",
        "name": "In the Field",
        "selector": [
          "section.inverse-section:has(.grid-images)",
          "#main-content > section.section.inverse-section:nth-of-type(7)"
        ],
        "style": "dark",
        "blocks": [
          "cards-gallery"
        ],
        "defaultContent": [
          ".section-heading"
        ]
      },
      {
        "id": "rc9",
        "name": "Closing CTA",
        "selector": [
          "section.accent-section"
        ],
        "style": "orange, centered",
        "blocks": [
          "hero-cta"
        ],
        "defaultContent": []
      }
    ]
  };
  var parsers = {
    "hero-fullbleed": parse,
    "columns-featured": parse2,
    "tabs-cards": parse3,
    "cards-ticker": parse4,
    "accordion-faq": parse5,
    "cards-numbered": parse6,
    "cards-gallery": parse7,
    "hero-cta": parse8
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var transformers = [transform, ...lateTransformers];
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
  var import_home_default = {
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
  return __toCommonJS(import_home_exports);
})();
