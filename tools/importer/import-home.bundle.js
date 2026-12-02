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

  // tools/importer/parsers/hero-overlap-card.js
  function parse(element, { document, params }) {
    const cells = [];
    const img = element.querySelector(".hero-container-bg img, .hero-container-item img");
    const imageCell = [document.createComment(" field:image ")];
    if (img) {
      const newImg = document.createElement("img");
      newImg.setAttribute("src", img.getAttribute("src") || "");
      newImg.setAttribute("alt", img.getAttribute("alt") || "");
      imageCell.push(newImg);
    }
    cells.push([imageCell]);
    const textCell = [document.createComment(" field:text ")];
    const content = element.querySelector(".hero-container-content-width") || element;
    const heading = content.querySelector("h1, h2, h3, .custom-title-heading");
    if (heading) {
      const h1 = document.createElement("h1");
      h1.innerHTML = heading.innerHTML;
      textCell.push(h1);
    }
    content.querySelectorAll(".text-container .text-container-text").forEach((p) => {
      const np = document.createElement("p");
      np.innerHTML = p.innerHTML;
      textCell.push(np);
    });
    content.querySelectorAll(".cta a[href], .button-container a[href]").forEach((a) => {
      const p = document.createElement("p");
      p.append(a);
      textCell.push(p);
    });
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-overlap-card", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-sidebar.js
  function parse2(element, { document, params }) {
    const sections = [...element.querySelectorAll(".grid-section")];
    const textSection = sections.find((s) => s.querySelector(".text-container") && !s.querySelector(".eyebrow-text"));
    const textCell = [];
    if (textSection) {
      textSection.querySelectorAll(".text-container-text").forEach((node) => {
        const el = document.createElement(node.tagName.toLowerCase() === "ul" || node.tagName.toLowerCase() === "ol" ? node.tagName.toLowerCase() : "p");
        el.innerHTML = node.innerHTML;
        textCell.push(el);
      });
    }
    const sidebarSection = sections.find((s) => s.querySelector(".eyebrow-text"));
    const sidebarCell = [];
    if (sidebarSection) {
      const eyebrow = sidebarSection.querySelector(".eyebrow-text-text");
      if (eyebrow && eyebrow.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = eyebrow.textContent.trim();
        sidebarCell.push(p);
      }
      const links = [...sidebarSection.querySelectorAll(".cta a[href]")];
      if (links.length > 1) {
        const ul = document.createElement("ul");
        links.forEach((a) => {
          const li = document.createElement("li");
          li.append(a);
          ul.append(li);
        });
        sidebarCell.push(ul);
      } else {
        links.forEach((a) => {
          const p = document.createElement("p");
          p.append(a);
          sidebarCell.push(p);
        });
      }
    }
    const cells = [[textCell, sidebarCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-sidebar", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-teaser.js
  function parse3(element, { document, params }) {
    const leftCell = [];
    const eyebrow = element.querySelector(":scope > .teaser-eyebrow, .teaser-eyebrow");
    if (eyebrow && eyebrow.textContent.trim()) {
      const p = document.createElement("p");
      p.textContent = eyebrow.textContent.trim();
      leftCell.push(p);
    }
    const title = element.querySelector(".teaser-left .teaser-title, .teaser-left h1, .teaser-left h2");
    if (title) {
      const h2 = document.createElement("h2");
      h2.innerHTML = title.innerHTML;
      h2.querySelectorAll('span[class*="rte-accent"]').forEach((span) => {
        const em = document.createElement("em");
        em.textContent = span.textContent.trim();
        span.replaceWith(em);
      });
      h2.innerHTML = h2.innerHTML.trim();
      leftCell.push(h2);
    }
    const rightCell = [];
    const right = element.querySelector(".teaser-right");
    if (right) {
      right.querySelectorAll(".teaser-description p, .teaser-description ul, .teaser-description ol").forEach((node) => {
        rightCell.push(node);
      });
      right.querySelectorAll(":scope > .button-container a[href], :scope > p > a[href]").forEach((a) => {
        const p = document.createElement("p");
        p.append(a);
        rightCell.push(p);
      });
    }
    const cells = [[leftCell, rightCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-teaser", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-image-link.js
  function parse4(element, { document, params }) {
    const cells = [];
    const items = element.querySelectorAll(".grid-section.custom-image-container");
    items.forEach((item) => {
      const imageCell = [document.createComment(" field:image ")];
      const img = item.querySelector(".custom-image img");
      if (img) {
        const newImg = document.createElement("img");
        newImg.setAttribute("src", img.getAttribute("src") || "");
        newImg.setAttribute("alt", img.getAttribute("alt") || "");
        imageCell.push(newImg);
      }
      const textCell = [document.createComment(" field:text ")];
      const title = item.querySelector(".eyebrow-text-text");
      if (title && title.textContent.trim()) {
        const h3 = document.createElement("h3");
        h3.textContent = title.textContent.trim();
        textCell.push(h3);
      }
      item.querySelectorAll(".text-container .text-container-text").forEach((node) => {
        const tag = node.tagName.toLowerCase();
        const el = document.createElement(tag === "ul" || tag === "ol" ? tag : "p");
        el.innerHTML = node.innerHTML;
        textCell.push(el);
      });
      item.querySelectorAll(".cta a[href]").forEach((a) => {
        const p = document.createElement("p");
        p.append(a);
        textCell.push(p);
      });
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-image-link", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-media.js
  function parse5(element, { document, params }) {
    const sections = [...element.querySelectorAll(".grid-container-inner > .grid-section")];
    const buildImageCell = (section) => {
      const cell = [];
      const img = section.querySelector(".custom-image img");
      if (img) {
        const newImg = document.createElement("img");
        newImg.setAttribute("src", img.getAttribute("src") || "");
        newImg.setAttribute("alt", img.getAttribute("alt") || "");
        cell.push(newImg);
      }
      return cell;
    };
    const buildTextCell = (section) => {
      const cell = [];
      const heading = section.querySelector(".custom-title-heading, h1, h2, h3, h4, h5, h6");
      if (heading && heading.textContent.trim()) {
        const h2 = document.createElement("h2");
        h2.innerHTML = heading.innerHTML.trim();
        cell.push(h2);
      }
      section.querySelectorAll(".text-container .text-container-text").forEach((node) => {
        cell.push(node);
      });
      return cell;
    };
    const units = [];
    sections.forEach((section) => {
      if (section.querySelector(".custom-image img")) {
        units.push(buildImageCell(section));
      } else if (section.querySelector(".custom-title, .text-container")) {
        units.push(buildTextCell(section));
      }
    });
    const cells = [];
    for (let i = 0; i < units.length; i += 2) {
      cells.push([units[i], units[i + 1] || ""]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-media", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/abbvie-cleanup.js
  function transform(hookName, element, payload) {
    const root = element.ownerDocument || element;
    if (hookName === "beforeTransform") {
      WebImporter.DOMUtils.remove(element, [
        "#onetrust-consent-sdk",
        "#onetrust-banner-sdk",
        "#onetrust-pc-sdk",
        ".onetrust-pc-dark-filter"
      ]);
      WebImporter.DOMUtils.remove(element, ['[class$="-authoring-data"]', ".hero-container-item-authoring-data"]);
      element.querySelectorAll(".section.separator-container").forEach((section) => {
        const clone = section.cloneNode(true);
        clone.querySelectorAll(".separator-wrapper").forEach((s) => s.remove());
        if (!clone.textContent.trim() && !clone.querySelector("img, picture, video, iframe, a")) {
          section.remove();
        }
      });
      WebImporter.DOMUtils.remove(element, [".separator-wrapper"]);
      WebImporter.DOMUtils.remove(element, ["button.back-to-top"]);
      element.querySelectorAll(".section:not(.hero-container-container) .custom-title h1").forEach((h1) => {
        const h2 = root.createElement("h2");
        h2.innerHTML = h1.innerHTML;
        h1.replaceWith(h2);
      });
    }
    if (hookName === "afterTransform") {
      WebImporter.DOMUtils.remove(element, [
        "header.header-wrapper",
        "header",
        "nav#nav",
        ".nav-wrapper",
        ".nav-backdrop",
        "footer.footer-wrapper",
        "footer",
        "button.back-to-top",
        "#onetrust-consent-sdk"
      ]);
      WebImporter.DOMUtils.remove(element, [
        "script",
        "style",
        "noscript",
        "link",
        "iframe",
        "source"
      ]);
      if (root.body) {
        root.body.querySelectorAll(":scope > img").forEach((img) => img.remove());
        root.body.querySelectorAll(":scope > div:empty").forEach((d) => d.remove());
      }
      element.querySelectorAll("figure meta").forEach((m) => m.remove());
      element.querySelectorAll("*").forEach((el) => {
        [...el.attributes].forEach((attr) => {
          const n = attr.name;
          if (n.startsWith("data-analytics") || n.startsWith("data-track") || n === "onclick" || n === "data-aue-resource" || n === "data-aue-type" || n === "data-block-status" || n === "data-section-status" || n === "data-block-name") {
            el.removeAttribute(n);
          }
        });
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
  function normalizeUrl(src) {
    return src && src.startsWith("//") ? `https:${src}` : src;
  }
  function transform2(hookName, element, payload) {
    if (hookName !== "afterTransform") return;
    const doc = element.ownerDocument || element;
    element.querySelectorAll("img").forEach((img) => {
      const rawSrc = img.getAttribute("src") || "";
      if (!isDynamicMediaImageUrl(rawSrc)) return;
      const dmUrl = normalizeUrl(rawSrc);
      const alt = (img.getAttribute("alt") || "").trim();
      const picture = img.closest("picture");
      const media = picture || img;
      const link = media.closest("a");
      if (link) {
        const clone = link.cloneNode(true);
        clone.querySelectorAll("picture, img").forEach((n) => n.remove());
        if (clone.textContent.trim() || link.querySelectorAll("img").length > 1) {
          console.warn(`[abbvie-dm-images] skipping mixed-content anchor for ${dmUrl}`);
          return;
        }
        link.setAttribute("title", dmUrl);
        link.textContent = alt || EMPTY_ALT_SENTINEL;
        return;
      }
      const a = doc.createElement("a");
      a.setAttribute("href", dmUrl);
      if (alt) a.setAttribute("title", alt);
      a.textContent = dmUrl;
      media.replaceWith(a);
    });
  }

  // tools/importer/transformers/abbvie-sections.js
  var MARKER_ATTR = "data-excat-section-id";
  var FIRST_ATTR = "data-excat-first-section";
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
  function transform3(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && Array.isArray(template.sections) ? template.sections : [];
    if (sections.length < 2) return;
    const doc = element.ownerDocument || element;
    if (hookName === "beforeTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = findSectionElement(element, section);
        if (!el || !el.parentNode) continue;
        if (i === 0) {
          if (section.style) {
            const hr2 = doc.createElement("hr");
            hr2.setAttribute(MARKER_ATTR, section.id);
            hr2.setAttribute(FIRST_ATTR, "true");
            el.parentNode.insertBefore(hr2, el);
          }
          continue;
        }
        const hr = doc.createElement("hr");
        if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
        el.parentNode.insertBefore(hr, el);
      }
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section.style) continue;
        const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);
        if (!marker) continue;
        let last = marker;
        let next = marker.nextElementSibling;
        while (next && next.tagName !== "HR") {
          last = next;
          next = next.nextElementSibling;
        }
        const meta = WebImporter.Blocks.createBlock(doc, {
          name: "Section Metadata",
          cells: { style: section.style }
        });
        last.after(meta);
        if (marker.hasAttribute(FIRST_ATTR)) {
          marker.remove();
        } else {
          marker.removeAttribute(MARKER_ATTR);
        }
      }
    }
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
        "name": "hero-overlap-card",
        "instances": [
          ".hero-container.block"
        ]
      },
      {
        "name": "columns-sidebar",
        "instances": [
          ".grid-container.content-regular:has(.eyebrow-text.divider)"
        ]
      },
      {
        "name": "columns-teaser",
        "instances": [
          ".teaser.block"
        ]
      },
      {
        "name": "cards-image-link",
        "instances": [
          ".grid-container.content-regular:has(.grid-cols-4.custom-image-container)"
        ]
      },
      {
        "name": "columns-media",
        "instances": [
          ".grid-container.bg-f1f3ff"
        ]
      }
    ],
    "urlPattern": "/",
    "sections": [
      {
        "id": "section-1",
        "name": "Hero",
        "selector": [
          ".hero-container-container"
        ],
        "style": null,
        "blocks": [
          "hero-overlap-card"
        ],
        "defaultContent": []
      },
      {
        "id": "section-2",
        "name": "Intro with helpful links",
        "selector": [
          ".grid-container.content-regular:has(.eyebrow-text.divider)"
        ],
        "style": null,
        "blocks": [
          "columns-sidebar"
        ],
        "defaultContent": []
      },
      {
        "id": "section-3",
        "name": "We are transparent teaser",
        "selector": [
          ".teaser-container"
        ],
        "style": null,
        "blocks": [
          "columns-teaser"
        ],
        "defaultContent": []
      },
      {
        "id": "section-4",
        "name": "Audience cards",
        "selector": [
          ".grid-container.content-regular:has(.grid-cols-4.custom-image-container)"
        ],
        "style": null,
        "blocks": [
          "cards-image-link"
        ],
        "defaultContent": []
      },
      {
        "id": "section-5",
        "name": "Choices and commitment",
        "selector": [
          ".grid-container.bg-f1f3ff"
        ],
        "style": "light-blue",
        "blocks": [
          "columns-media"
        ],
        "defaultContent": []
      },
      {
        "id": "section-6",
        "name": "We prioritize your security",
        "selector": [
          ".container-medium.custom-title-container"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          ".container-medium.custom-title-container .custom-title",
          ".container-medium.custom-title-container .text-container"
        ]
      }
    ]
  };
  var parsers = {
    "hero-overlap-card": parse,
    "columns-sidebar": parse2,
    "columns-teaser": parse3,
    "cards-image-link": parse4,
    "columns-media": parse5
  };
  var sectionTransformers = [transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, ...lateTransformers, ...correctionTransformers];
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
