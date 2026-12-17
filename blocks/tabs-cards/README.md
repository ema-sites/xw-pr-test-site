# tabs-cards

Custom **tabs** block. Purpose: Tabbed browser where each panel shows a grid of article cards.

## Authoring (Document Authoring)

Model: `collection`

Repeating rows — one row per item. Each item: one row per article card: tab label | card content (image, tag paragraph, H3 linked to the detail page, description paragraph). Repeat the tab name on every card of that tab; rows with the same tab name are grouped into one tab.

## Supported variations

No variations.

## Universal Editor fields

- Content fields derived from the block's decorate contract.
- A separate `-item` model defines one repeated item.
