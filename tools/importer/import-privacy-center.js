/* eslint-disable */
/* global WebImporter */

import heroInsetPanelParser from './parsers/hero-inset-panel.js';
import columnsSidebarLinksParser from './parsers/columns-sidebar-links.js';
import columnsTeaserParser from './parsers/columns-teaser.js';
import cardsBorderlessParser from './parsers/cards-borderless.js';
import columnsMediaTextParser from './parsers/columns-media-text.js';
import cleanupTransformer from './transformers/abbvie-cleanup.js';
import sectionsTransformer from './transformers/abbvie-sections.js';
import dmImagesTransformer from './transformers/abbvie-dm-images.js';

const PAGE_TEMPLATE = {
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

const parsers = {
  'hero-inset-panel': heroInsetPanelParser,
  'columns-sidebar-links': columnsSidebarLinksParser,
  'columns-teaser': columnsTeaserParser,
  'cards-borderless': cardsBorderlessParser,
  'columns-media-text': columnsMediaTextParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, dmImagesTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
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
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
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

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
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
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
