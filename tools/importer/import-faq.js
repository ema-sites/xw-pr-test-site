/* eslint-disable */
/* global WebImporter */

import columnsFeaturedParser from "./parsers/columns-featured.js";
import accordionFaqParser from "./parsers/accordion-faq.js";
import cleanupTransformer from "./transformers/wknd-cleanup.js";
import sectionsTransformer from "./transformers/wknd-sections.js";

const PAGE_TEMPLATE = {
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

const parsers = {
  "columns-featured": columnsFeaturedParser,
  "accordion-faq": accordionFaqParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, "")}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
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
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute("data-excat-section", String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers("beforeTransform", main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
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

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, "")
      .replace(/\.html?$/, "");
    const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
