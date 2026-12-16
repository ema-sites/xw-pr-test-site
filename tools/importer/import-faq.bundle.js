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

  // tools/importer/parsers/accordion-faq.js
  function parse(element, { document: document2 }) {
    const cells = [];
    const items = Array.from(element.querySelectorAll(":scope > details.faq-item"));
    items.forEach((item) => {
      const summaryEl = item.querySelector(":scope > summary");
      const answerEl = item.querySelector(":scope > .faq-answer");
      const summaryCell = document2.createDocumentFragment();
      let questionText = "";
      if (summaryEl) {
        const span = summaryEl.querySelector("span");
        questionText = (span ? span.textContent : summaryEl.textContent).trim();
      }
      if (questionText) {
        summaryCell.appendChild(document2.createComment(" field:summary "));
        summaryCell.appendChild(document2.createTextNode(questionText));
      }
      const textCell = document2.createDocumentFragment();
      if (answerEl) {
        answerEl.querySelectorAll('img[src^="data:image/svg"]').forEach((icon) => icon.remove());
        const nodes = Array.from(answerEl.childNodes).filter(
          (n) => n.nodeType === 1 || n.nodeType === 3 && n.textContent.trim()
        );
        if (nodes.length) {
          textCell.appendChild(document2.createComment(" field:text "));
          nodes.forEach((n) => textCell.appendChild(n));
        }
      }
      cells.push([summaryCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document2, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-split.js
  function parse2(element, { document: document2 }) {
    const columns = Array.from(element.querySelectorAll(":scope > div"));
    const img = element.querySelector("img");
    let mediaColumn = img ? columns.find((col) => col.contains(img)) : null;
    const heading = element.querySelector("h1, h2, h3, h4, h5, h6");
    let textColumn = heading ? columns.find((col) => col.contains(heading)) : null;
    if (!textColumn) textColumn = columns.find((col) => col !== mediaColumn) || null;
    const secondaryColumn = columns.find(
      (col) => col !== textColumn && col !== mediaColumn && col.textContent.trim()
    ) || null;
    const imageCell = document2.createDocumentFragment();
    if (img) {
      imageCell.appendChild(document2.createComment(" field:image "));
      imageCell.appendChild(img);
    }
    const textCell = document2.createDocumentFragment();
    if (textColumn) {
      const nodes = Array.from(textColumn.children);
      if (nodes.length) {
        textCell.appendChild(document2.createComment(" field:text "));
        nodes.forEach((n) => textCell.appendChild(n));
      }
    }
    const secondaryCell = document2.createDocumentFragment();
    if (secondaryColumn) {
      const items = Array.from(secondaryColumn.querySelectorAll(".contact-items > div"));
      const nodes = [];
      if (items.length) {
        items.forEach((item) => {
          Array.from(item.children).forEach((child) => {
            if (child.tagName === "A") {
              const p = document2.createElement("p");
              p.appendChild(child);
              nodes.push(p);
            } else {
              nodes.push(child);
            }
          });
        });
      } else {
        nodes.push(...Array.from(secondaryColumn.children));
      }
      if (nodes.length) {
        secondaryCell.appendChild(document2.createComment(" field:secondaryText "));
        nodes.forEach((n) => secondaryCell.appendChild(n));
      }
    }
    const cells = [
      [imageCell],
      [textCell],
      [secondaryCell]
    ];
    const block = WebImporter.Blocks.createBlock(document2, { name: "hero-split", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  function transform(hookName, element, payload) {
    if (hookName === "beforeTransform") {
      WebImporter.DOMUtils.remove(element, [
        "script",
        "style",
        "noscript",
        "link",
        "iframe"
      ]);
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(element, [
        "a.skip-link",
        "body > .navbar",
        ".navbar",
        "#nav-menu",
        "#nav-toggle",
        "footer.footer",
        "body > footer"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        [...el.attributes].forEach((attr) => {
          if (attr.name.startsWith("data-astro-cid") || attr.name === "onclick") {
            el.removeAttribute(attr.name);
          }
        });
      });
      if (element.hasAttribute && element.hasAttribute("data-astro-cid-37fxchfa")) {
        element.removeAttribute("data-astro-cid-37fxchfa");
      }
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var MARKER_ATTR = "data-excat-section-id";
  function findSectionElement(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const sel = selectors[i];
      if (sel) {
        try {
          const el = root.querySelector(sel);
          if (el) return el;
        } catch (e) {
        }
      }
    }
    return null;
  }
  function transform2(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;
    const doc = element.ownerDocument || document;
    if (hookName === "beforeTransform") {
      const resolved = sections.map((section) => findSectionElement(element, section));
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = resolved[i];
        if (el) {
          const isFirst = i === 0;
          if (!isFirst || section.style) {
            const hr = doc.createElement("hr");
            if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
            el.parentNode.insertBefore(hr, el);
          }
        }
      }
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const isFirst = i === 0;
        const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          const sectionEl = findSectionElement(element, section);
          if (sectionEl && sectionEl.parentNode) {
            sectionEl.after(sectionMetadata);
          } else if (marker && marker.parentNode) {
            marker.after(sectionMetadata);
          }
        }
        if (marker) {
          if (isFirst) {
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
    name: "faq",
    urls: [
      "https://www.wknd-trendsetters.site/faq"
    ],
    representativeUrl: "https://www.wknd-trendsetters.site/faq",
    description: "FAQ page: split intro hero with photo, expandable question list, split contact section and a centered call-to-action band",
    urlPattern: "/*",
    blocks: [
      {
        name: "hero-split",
        instances: [
          "header.section.secondary-section .grid-layout",
          "section.section.secondary-section .grid-layout"
        ]
      },
      {
        name: "accordion-faq",
        instances: [
          ".faq-list"
        ]
      }
    ],
    sections: [
      {
        id: "faq-hero",
        name: "FAQ hero",
        selector: [
          "#main-content > header.section.secondary-section",
          "header.section.secondary-section"
        ],
        style: "light-grey",
        blocks: ["hero-split"],
        defaultContent: []
      },
      {
        id: "faq-list",
        name: "FAQ list",
        selector: [
          "#main-content > section.section:not(.secondary-section):not(.accent-section)",
          "section.section:not(.secondary-section):not(.accent-section)"
        ],
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: []
      },
      {
        id: "contact",
        name: "Let's connect",
        selector: [
          "#main-content > section.section.secondary-section",
          "section.section.secondary-section"
        ],
        style: "light-grey",
        blocks: ["hero-split"],
        defaultContent: []
      },
      {
        id: "join-cta",
        name: "Join CTA",
        selector: [
          "#main-content > section.section.accent-section",
          "section.section.accent-section"
        ],
        style: "lime, centered",
        blocks: [],
        defaultContent: [
          ".accent-section .utility-text-align-center"
        ]
      }
    ]
  };
  var parsers = {
    "hero-split": parse2,
    "accordion-faq": parse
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
