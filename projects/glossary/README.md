# Projects section editing guide

Start at [Projects](../../index.html#projects). The homepage runs directly from disk and on a static server. All runtime files for the explorer and particle atom are in this folder. The homepage supplies the markup and the project cards.

## Where to edit

| File | Responsibility |
| --- | --- |
| [index.html](../../index.html#projects) | Section title, atom button and canvas, two native disclosures, filter dialog, full project cards and card order. The second subtitle is in the Project Explorer disclosure. |
| [catalog.js](catalog.js) | Domain order, specializations, definitions, short titles, methods, project types and search terms. |
| [glossary.js](glossary.js) | Connection to the cards, first subtitle and counts, tables, links, fragment routing, search, filter logic and results. |
| [glossary.css](glossary.css) | Projects backgrounds, header and animation dimensions, panels, table layout, dialog, card accents, mobile layout and motion preferences. |
| [particle-atom.js](particle-atom.js) | Canvas drawing, motion timing, pause and resume behavior, visibility and theme changes. |
| [style.css](../../style.css) and [script.js](../../script.js) | Shared typography and colors, card grid, sticky navigation, theme persistence and section reveals. |

Load `glossary.css` after the shared stylesheet. Keep the classic scripts deferred and load `catalog.js` before `glossary.js`. No build, fetch request, third-party animation library or GIF is needed. The files in `previews/` are design references. Changes there do not update the homepage.

## Add or change a project

1. Add the page in `projects/` with a unique `id="article"` on the reading section. Follow the [banner and article guide](../../EDIT.md#project-banner-and-project-page-editing-guide).
2. Put the homepage card in the desired position in `.projects-grid`. Its `.project-card__banner-link` should point to `projects/<slug>.html`. Keep the full name in the card’s `h3`.
3. In [catalog.js](catalog.js), add one `project()` entry under the relevant `area()`. Use the filename without the extension for the slug. The other fields are the short link label, method list, type list and extra search terms. Here is the existing NutriQuest entry.

```js
project('nutriquest', 'NutriQuest · Nutrition Game & Meal Tracker',
  [game], ['Game'], 'python pygame gamified nutrition education meal tracking software development')
```

4. For a new method or type, include its exact label in the corresponding ordered list at the end of `catalog.js`. A project can have several methods or types. The lowercase `game` variable means the Gamification method. The string `'Game'` is a project type.
5. For a new specialization, use `area(name, definition, projects)`. A new domain needs a unique `name` and an `areas` array. Use distinct names because collection URLs derive from those names. Renaming a group can change shared links.
6. Check the count under **Research Domains & Specializations** against the visible cards. Review the project overview and any linked answers in [chatbot.js](../../chatbot.js) and update the [project list](../../PROJECT_SUMMARY.md#projects).

The glossary reads only matching live cards. Commenting out a card removes it from the derived counts and results. For permanent removal, delete its catalog entry too. Empty groups and unused filter values disappear. A new card needs a matching catalog entry to appear in the explorer. The archived TB classifier remains excluded.

## Mark a project as a Top Pick

In [index.html](../../index.html#projects), wrap the existing GitHub link and the following image in a `<div class="project-card__repository">` at the end of `.project-card__actions`. Keep the link first so the stars sit at the lower right and wrap with the link on narrow screens. To unmark a project, remove the image and unwrap the GitHub link.

```html
<img class="project-card__top-pick" src="assets/logos/top-picks-stars.svg" width="80" height="24" alt="Top pick" />
```

## Reader behavior

Both sections start closed and toggle independently. The collapsed subtitles use the expanded text. The first sentence includes linked counts when open. A single match opens the article at `#article`. Multiple matches open a native dialog. Each column of Project Explorer lists independent choices.

- [View all projects](../../index.html#all) lists the published entries. [Open filters](../../index.html#filters-all) also focuses the search field.
- [Academic Specializations](../../index.html#specializations) starts with definitions visible. A specific specialization with several projects opens a focused list.
- [Clinical Data Science](../../index.html#domain-clinical-data-science) and [Unsupervised Learning](../../index.html#method-unsupervised-learning) open preset filters. A shared URL records the initial collection. Subsequent search and filter changes stay local to the dialog.
- All selected filters and all search words must match. Search uses word prefixes, full and short titles, group names, methods, types and extra terms. Clear filters resets the search and dropdowns. Escape, the close button and a click outside dismiss the dialog.

## Animation and layout

The atom is a button. Click, tap, or press Enter or Space to pause or resume. The 9.6-second cycle projects three tilted rings and a rotating nucleus onto a 390 × 256 drawing area. Change `duration` in milliseconds to adjust the speed. A 120-degree turn exchanges the rings at the loop boundary. Keep the three rings and electron phases synchronized when editing the geometry.

The drawing follows `body.light-mode`. Edit the canvas colors in `drawAtom` and the section colors in `glossary.css`. The animation stops when offscreen, when the tab is hidden or when the picker is open. Reduced motion starts with a still image. The atom stacks under the title at 680px and below. The glossary switches to stacked lists at 760px. The existing project grid changes to one column at 1100px.

## Quick regression check

- Follow Projects from the desktop and mobile menus. Check that the sticky header clears the title and the atom. Try both themes and keyboard navigation.
- The initial catalog has **15 projects, 4 research domains and 10 specializations**. Check [Clinical Prediction](../heart-disease.html#article) as a single-project link and Critical Care & Patient Outcomes as a two-project list.
- In Project Explorer, combine Clinical Data Science, Unsupervised Learning and Research Study. Expect three projects. Search for `ICU` to narrow that to two. Switch Project Type to Game to see the empty state, then clear the filters.
- Check browser Back and Forward, focus on closing a dialog, and a shared link opened in a fresh tab. Verify each destination on a narrow phone and a wide desktop after changing a slug.
