# EDIT.md

This guide helps you update the portfolio site step-by-step.
It is written for beginners and includes exact file locations.

## 1. How to change the hero image

1. Place your new image in `assets/images/`.
2. Rename the file to `profile.png` or update the `src` in `index.html`:
   `src="assets/images/profile.png"`.
3. If the image is portrait, keep `object-fit: cover` on desktop and `object-fit: contain` on mobile.
4. Save the file and refresh the browser.

## Hero Text Animation Editing Guide

1. Open `index.html` and find the paragraph with `class="hero__copy hero__copy--typing"` inside the hero section.
2. The typing sentence is stored in the `data-typing-text` attribute on that paragraph.
3. To edit the sentence, update the full text inside `data-typing-text` and keep the same sentence punctuation.
4. The typing speed is controlled in `script.js` by the `typeSpeed` variable inside the `typeHeroText()` function.
5. The name reveal is controlled by the `hero__title--visible` class on the `<h1 class="hero__title">` element.
6. The CSS classes that control the animation are `hero__title`, `hero__title--visible`, `hero__copy--typing`, and `typing-active`.
7. The JavaScript function that controls the typing effect is `typeHeroText()` in `script.js`.
8. Common mistakes to avoid:
   - Do not remove the `data-typing-text` attribute from the hero copy paragraph.
   - Do not change the `class` names unless you also update the CSS and JavaScript.
   - Do not shorten the animation delay if you want the effect to run after the page loads.

## 2. How to edit the About section

### Edit the front or back

In [index.html](index.html), find the section with `id="about"` and the heading **Professional summary**. Each `.about-card` button contains both sides of one card. Search for a title or detail ID from the table to locate its text.

| Card | Front title ID | Back text ID |
| --- | --- | --- |
| Education & skills | `about-skills-title` | `about-skills-details` |
| Work experience | `about-work-title` | `about-work-details` |
| My coding journey | `about-journey-title` | `about-journey-details` |

1. Change the text inside `.about-card__title` or `.about-card__back`. Leave the IDs in place when editing the wording.
2. To change the illustration, edit the inline `<svg class="about-card__art">` inside the same button. Keep `aria-hidden="true"` on decorative artwork.
3. If you copy a card, give its title and details unique IDs. Set the button's `aria-labelledby` to the title ID and `aria-describedby` to the details ID. Start with `aria-expanded="false"` to show the front.

### Adjust the appearance and motion

Open [style.css](style.css) and search for the selector you need.

| Change | Where to edit |
| --- | --- |
| Flip speed | Change `600ms` in the `.about-card__inner` transition. A smaller value makes the flip faster. |
| Illustration size and color | Change `width` on `.about-card__art`. Set `--art-color` on `.about-card` and `body.light-mode .about-card`. This color also controls the keyboard focus outline. |
| Interaction hints | Edit the `content` values for `.about-card__hint::after` in the default, hover, and keyboard focus rules. |
| Layout | `.about-grid` uses three columns above `960px` and one column at or below it. Both faces share a grid cell so the card grows with longer text. |

The scroll animation runs on the outer button. Keep the flip on `.about-card__inner` so the animations can run independently. See [how the flip works](DOCUMENTATION.md#about-flip-cards) for the JavaScript and CSS details.

### Check your edits

Open the [local preview](#14-how-to-test-locally) and select **About**.

- Move the mouse from one card to another. The first should return to its illustration as the second reveals its text.
- On a touchscreen, tap once to read the details and tap again to return to the front.
- With a keyboard, use Tab to focus a card, Enter or Space to flip it, and Escape to show the front.
- Check both themes and a narrow window. The longest paragraph should fit without clipping or moving the next section during a flip.
- With reduced motion enabled, the content should switch immediately.

## 3. How to update Education

1. Open `index.html`.
2. Find the section with `id="education"`.
3. Update the `<article class="timeline-card">` entries.
4. Keep the timeline format consistent and avoid adding location details.

## 4. How to add/edit Experience

1. Open `index.html`.
2. Find the section with `id="experience"`.
3. Edit the `.timeline-item` blocks in reverse chronological order. The first visible entry is **AI Research Assistant (Volunteer)** at Quinnipiac University, August 2024 – June 2026. The last is **Android Application Developer** at Green Technologies, Chennai, December 2016 – January 2018.
4. Keep the dates in `.timeline-meta`, the role in `<h3>`, the organization in `.timeline-company`, and the research or work details in the list below.
5. Update the `experience` answer in [chatbot.js](chatbot.js) when the role summary changes. See the [timeline and logo guide](#experience-timeline-and-logo-editing-guide) for badge placement.

## 5. How to add/edit Projects

1. Open [Projects](index.html#projects). Each `<article class="project-card">` in `.projects-grid` determines one card's position and content.
2. Edit the title, banner link, summary, technology list and highlights in `index.html`. Keep the banner link pointed at `projects/<slug>.html` and the reading section on that page at `id="article"`.
3. Add or update the matching entry in [catalog.js](projects/glossary/catalog.js). Use the same slug exactly once. The glossary derives its counts and article links from entries with active cards.
4. Check the [explorer](index.html#filters-all), article links, [project inventory](PROJECT_SUMMARY.md#projects) and the project FAQ in `chatbot.js`.

### Editing the project glossary and atom

The [Projects editing guide](projects/glossary/README.md) covers the data format, example entries, link behavior and tests. The two disclosures and the project dialog live inside `#project-glossary` in `index.html`. Change **Research Domains & Specializations** and **Project Explorer** there. The first subtitle uses counts in [glossary.js](projects/glossary/glossary.js). Edit the second subtitle in the expanded HTML row. Both collapsed subtitles reuse those sentences.

Adjust section colors, margins, card accents, chevrons and breakpoints in [glossary.css](projects/glossary/glossary.css). Change the atom's speed, colors and geometry in [particle-atom.js](projects/glossary/particle-atom.js). Click the atom to pause or resume it. Check the site's theme switch while paused, then verify that reduced motion starts with a still image. Production uses the Canvas code. The GIFs in `previews/` are references.

## Project Banner and Project Page Editing Guide

1. Most banners live in `assets/banner/`. The [heart clustering project](#editing-the-heart-clustering-project) uses an original figure in `assets/images/`.
2. The project covers use these files.
   - `chest-xray-pipeline.png`
   - `tb-normal-classifier.png`
   - `thoracic-progression.png`
   - `thoracic-unified.png`
   - `pneumonia-longitudinal.png`
   - `heart-disease.png`
   - `icu-survival.png`
   - `icu-survival-12h.png`
   - `assets/images/heart-cluster/kmeans-overlap.png`
   - `project4lonely.png`
   - `ucla-temporal.png`
   - `llm-time-series.png`
   - `context-budget-guide.png`
   - `unhack.png`
   - `nutriquest.png`
   - `talk-mail.png`
3. The project cards on the main page are now:
   - Chest X-ray AI Pipeline
   - Longitudinal Thoracic Disease Progression Analysis
   - Unified Thoracic Disease Classification and Longitudinal Progression Benchmarking
   - Longitudinal Pneumonia Progression Analysis Using Deep Learning and Explainable AI
   - Heart Disease Prediction System
   - Predicting Patient Survival Through Heart Vital Signs in the First 24 Hours of ICU Admission
   - Clustering ICU Patients by Early Vital Signs to Understand Survival Patterns
   - Discovering Hidden Patient Groups in Heart Disease Using Machine Learning
   - Project4Lonely
   - Temporal Prediction of UCLA Loneliness Scores Using Machine Learning and Behavioral Feature Engineering
   - LLM Time Series Benchmark
   - Context Budget Guide
   - TimeLess (Unhhackathon)
   - NutriQuest
   - Mail_Hack / Talk Mail
4. To replace a standard banner image, copy the new file into `assets/banner/` using the exact file name.
5. Recommended banner size is around 1600x900 pixels for good quality and fast loading.
6. Project cards are in the `#projects` section of `index.html`.
   - Each card includes a banner, title, category label, summary, tech stack, highlights, and two links.
   - The TB vs Normal Chest X-ray Classifier is archived. To restore it, uncomment its card in `index.html` and its FAQ in `chatbot.js`, add a catalog entry, then update the chatbot’s project count and overview.
7. Each clickable banner opens a detail page in the `projects/` folder.
8. The first project's GitHub link points to the [chest X-ray repository](https://github.com/baloog/Chest_X-ray_Classsier_explainability_algo). Keep it in sync with the article's references and footer.
9. Detail pages are stored in `projects/`.
   - Use `../assets/banner/<file>.png` for banner images inside detail pages.
   - Use `../style.css` and `../script.js` for correct styling and theme support.
10. Detail page file names:
   - `chest-xray-pipeline.html`
   - `tb-normal-classifier.html`
   - `thoracic-progression.html`
   - `thoracic-unified.html`
   - `pneumonia-longitudinal.html`
   - `heart-disease.html`
   - `icu-survival.html`
   - `icu-survival-12h.html`
   - `heart-cluster.html`
   - `project4lonely.html`
   - `ucla-temporal.html`
   - `llm-time-series.html`
   - `context-budget-guide.html`
   - `unhack.html`
   - `nutriquest.html`
   - `talk-mail.html`
11. How to edit summaries, tech stacks, and highlights:
   - Open the relevant project card in `index.html`.
   - Update the `<p class="project-card__summary">`, `<p class="project-card__tech">`, and `<ul class="project-card__highlights">` entries.
   - Update the matching detail page paragraphs and bullets in `projects/<page>.html`.
12. How to add GitHub links:
   - Replace any remaining `href="#"` on the project card and the corresponding detail page.
   - Keep the link text and `aria-label` consistent.
13. Project themes
   - Keep the hero section directly inside `<main id="project-main">` and load `../script.js` once with `defer`. The script adds the [Dark mode switch](#lightdark-mode-editing-guide) below the banner automatically.
14. How to keep projects synchronized:
   - Match project titles, banner paths, and detail page file names between `index.html` and `projects/<page>.html`.
   - Use the same project banner file name in both main page cards and detail page hero images.
   - Update both the summary and detail page content when you change a project description.

### Editing the chest X-ray article

The first project card opens [the article](projects/chest-xray-pipeline.html#article). The separate file `projects/chest-xray.html` covers a different project. The page uses the existing full-height banner, title, summary and project card frame.

1. Edit the article title, subtitle and byline in `.story-header`. Update the document title, description and author in `<head>` at the same time.
2. Edit paragraphs and headings in `.story-copy`. Each chapter has an ID and a matching link in `.story-nav ol`. Keep both lists in reading order. Use an `h3` for a chapter and an `h4` for a subsection.
3. Edit the three HTML tables in `#data`, `#training` and `#results`. Keep the image counts consistent with their totals. Dataset bars use `--share` as a percentage of the largest class. Bars in `.story-scores` use the displayed example probabilities directly. Keep the example separate from the validation results and the Figure 1 sample.
4. Keep Python indentation inside `<pre><code>`. Escape HTML characters such as `&lt;` and `&gt;`. Edit the four MathML expressions and their spoken `aria-label` descriptions together.
5. Figure 1 uses the [original input](assets/images/COVID-95.png) twice and the [existing Grad-CAM banner](assets/banner/chest-xray-pipeline.png) as the upper layer on the right. If the banner changes, preserve the original overlay under its own path and update `#cam-overlay` first. Only pair images of the same scan with matching alignment. Update the dimensions, alt text and caption if the example changes.
6. Edit the diagram in `.story-flow`. The model feeds the class prediction and the Grad-CAM explanation into the final output. The diagram uses HTML and CSS and needs no Mermaid runtime.
7. Keep the technologies, repository, dataset, clinical disclaimer and return links in `.story-footer`. Use [the browser checklist](DOCUMENTATION.md#checking-the-article-and-theme-switch) after edits.

Both X-ray articles load [shared article styles](projects/project-article.css) and [chapter navigation](projects/project-article.js). Edit `.xray-story` and `.light-mode .xray-story` for the two palettes. The four-class article also loads [figure styles](projects/chest-xray-pipeline.css) and [the opacity slider script](projects/chest-xray-pipeline.js). Keep the shared and page-specific files alongside the HTML when deploying.

### Editing the longitudinal thoracic article

The second visible project opens [What Changed Between Two X-Rays?](projects/thoracic-progression.html#article). The existing banner is `assets/banner/thoracic-progression.png`. Keep the hero above the article and leave the shared theme switch in `script.js`.

1. Edit the text in [thoracic-progression.html](projects/thoracic-progression.html). Keep the byline, author metadata and page description in sync. Each link in `.story-nav ol` points to an ID in `.story-copy`. Keep the links and sections in the same order.
2. Keep numeric values in the tables. In the model score, AUROC and case tables, each `--share` value is the bar length on a 0–100% scale. A score of 0.915 uses 91.5%. If the number of measurement columns changes in a compact table, update `--measurements` too.
3. In [Scores over time](projects/thoracic-progression.html#time), the slider reads the hypothetical scores from the table. If those scores change, update the five point labels, positions and SVG coordinates above the table. For a score of 0.92, the point sits 92% above the bottom and the SVG y coordinate is 8. The example equations use the first and last scores.
4. In [Progression](projects/thoracic-progression.html#trajectories), the checkbox hides or reveals the middle two study columns. If you change the example labels, check the colors and both explanatory messages in [the page script](projects/thoracic-progression.js).
5. Each `.study-flow` figure contains HTML labels and SVG connectors. Edit the `.study-node` text in place. If a branch changes, update the paths and the matching columns. Check both themes and a 320px screen using [the page styles](projects/thoracic-progression.css).
6. Keep the recorded study results separate from hypothetical examples. Retain the research disclaimer, dataset and GitHub references. Update the `proj-thoracic` answer in [chatbot.js](chatbot.js) if the reported results change.

See the [source and testing notes](DOCUMENTATION.md#longitudinal-thoracic-article) for the data checks and which values came from the manuscript.

### Editing the unified thoracic benchmark

The homepage card and [article](projects/thoracic-unified.html) share [thoracic-unified.png](assets/banner/thoracic-unified.png). Keep the repository spelling `Thorassic_Unified` in the GitHub and README links. Update chapter IDs and the contents links together. The [page styles](projects/thoracic-unified.css) extend the shared article layout and theme.

1. The [page script](projects/thoracic-unified.js) reads the project counts, confusion matrix, trajectories, endpoint examples, finding scores, policy counts and benchmark limits directly from the HTML tables. Keep table IDs, column order and total rows consistent with the script.
2. The probability sliders use hundredths. The endpoint comparison uses half-hundredths to include both threshold boundaries exactly. If the rule changes, update the slider examples, diagrams, explanatory text, scale markings and `labelFor()` together.
3. Keep the recorded check results separate from the simulation. Numerical tolerances are evaluated in ten-thousandths and record counts use whole numbers. Update the homepage and `proj-thoracic-unified` chatbot answer if the figures change.
4. Check the [eight interactive examples](DOCUMENTATION.md#interactive-benchmark-examples), both themes, narrow layouts and the chapter menu after editing.

### Editing the pneumonia progression project

The homepage and [pneumonia article](projects/pneumonia-longitudinal.html) share the [1920 × 1000 poster](assets/banner/pneumonia-longitudinal.png). The printed text is part of the image. The [page styles](projects/pneumonia-longitudinal.css) place the project name below it. If you change the image dimensions, check the poster aspect ratios on both pages.

1. Keep the browser title, article heading and summary in sync. Match each chapter ID to its link in `.story-nav ol`. The detailed project analysis belongs below the heading. Source and output links use the repository’s `main` branch.
2. The [page script](projects/pneumonia-longitudinal.js) reads dataset, epoch, confusion matrix, trajectory and group values from the tables. Keep their IDs and column order intact. When changing the dataset, also review the captions, homepage card and `proj-pneumonia` response.
3. The trajectory sliders use integer hundredths to test both threshold boundaries exactly. The activation example is a standalone synthetic grid. Editing its settings does not affect the four saved Grad-CAM images.
4. Keep the JPEGs in [assets/images/pneumonia](assets/images/pneumonia) aligned with the group IDs, scan numbers, alt text and source links in `#scan-data`. Preserve the exports at their original size and keep the ordering limitation visible.
5. Check [all ten examples](DOCUMENTATION.md#exploring-the-pneumonia-article), both themes, compact navigation and both scan pairs with scripting disabled.

### Editing the heart disease article

The fifth visible project opens [Can Machine Learning Predict Heart Disease?](projects/heart-disease.html#article). Its banner remains at `assets/banner/heart-disease.png`. The title, article, tables, Python, MathML, diagram labels and default control values live in [heart-disease.html](projects/heart-disease.html). The [page stylesheet](projects/heart-disease.css) and [page script](projects/heart-disease.js) extend the shared article layout and navigation.

1. The header and reading card use the same layout and [theme colors](projects/project-article.css) as the two X-ray articles. Keep the 19 chapter links in reading order, each with a matching section ID. Below 921px, the contents menu stays at the top while reading. Escape closes it.
2. The comparison below the introduction reads the two rows in `#boosting` in button order. The sample size is defined in the script. Keep the default comparison numbers, the other results tables, the homepage card and the chatbot answer `proj-heart` in sync. Keep the tuned result's overlap warning directly below its table.
3. The feature filter uses the last column of `.feature-table`. The one-hot selector reads `.encoding-table`. If the categories or feature types change, update the control labels and row order too.
4. Change the four example probabilities on the tree sliders. The mean updates automatically. The cross-validation control reads the five rows in `.fold-table`. Its presets and range limit reflect the manuscript's search space.
5. The threshold example uses the fixed `examples` array in the script. Each pair contains a score in hundredths and an observed binary label. If you change the number of examples, update the caption and cell count. The calibration example uses a separate hypothetical group of 100.
6. After editing, run the [article checks](DOCUMENTATION.md#heart-disease-article). Keep the GitHub and UCI references and the clinical disclaimer intact. No build command or Flask server is required for the portfolio.

### Editing the ICU survival project

The sixth card and [ICU project page](projects/icu-survival.html) share the [1920 × 1000 poster](assets/banner/icu-survival.png). It contains a headline and a chart. The [page stylesheet](projects/icu-survival.css) keeps the formal project name below the artwork.

1. Edit the 34 chapters and their matching contents links in the HTML. Keep source links in the header, module table and resource list synchronized with the [repository](https://github.com/baloog/Mimic_heart_disease_24hour_analysis).
2. The [article script](projects/icu-survival.js) reads the tables for trends, clusters, trajectories, directions, symmetric thresholds, gaps and coefficients. Keep their IDs, row order and units aligned with the controls. Update the card and chatbot if results change.
3. In the scoring example, missing and flat trends both contribute zero. Preserve the difference between an unavailable reading and an observed flat trend. Keep the proposed thresholds separate from the labels used in the published counts.
4. Each gallery button corresponds to the figure link in the same position. Match its `aria-controls` attribute to the link ID. Preserve the PNG dimensions, alt text and link to the original file when replacing figures in [assets/images/icu](assets/images/icu).
5. Run the [ICU article checks](DOCUMENTATION.md#checking-the-icu-article) in both themes. Confirm the static article and all figures are still readable without scripting.

### Editing the 12-hour ICU study

The seventh card in [index.html](index.html) and the [12-hour article](projects/icu-survival-12h.html) share the [banner placeholder](assets/banner/icu-survival-12h.png). Replace it with a 1920 × 1000 PNG under the same filename to update both covers. The [hourly chart](projects/icu-survival-12h.html#figure-vitals) has its own file in `assets/images/icu-12h/`.

1. Keep the 19 chapters, summary and resources in sync with the contents links. The four header links open GitHub, the [seven-page report](https://github.com/baloog/hear_cluster_mimic/blob/main/output/pdf/icu_vital_signs_and_clusters.pdf), the [previous clustering article](projects/heart-cluster.html#article) and the MIMIC-III dataset.
2. Each of the [seven original figures](assets/images/icu-12h) has a `data-figure` number for report order. Keep the local link, image path, alt text, dimensions and GitHub `data-source` together. The hourly coverage chart is figure 3 even though its discussion comes later.
3. The [article script](projects/icu-survival-12h.js) reads `#example-data`, `#outcomes-data` and `#profiles-data`. Preserve the row order and units. When changing the validation numbers, update the `checks` array, the corresponding text and the relevant figure. The timing check uses only test stays linked to a hospital death.
4. Run the [12-hour study checks](DOCUMENTATION.md#checking-the-12-hour-icu-study). Keep the [24-hour study](projects/icu-survival.html) and its chatbot answer separate.

### Editing the heart clustering project

The eighth card in [index.html](index.html) and the [article](projects/heart-cluster.html) use the [K-Means overlap diagram](assets/images/heart-cluster/kmeans-overlap.png). The original `assets/banner/heart-cluster.png` is an unused placeholder. To add a separate cover, change the card and hero image paths, update their alt text and set the new aspect ratio in [heart-cluster.css](projects/heart-cluster.css). Keep the original diagram in `#overlap`.

1. Edit the 28 sections and their matching contents links together. The header links to the repository, technical documentation and saved outputs.
2. Keep each link in `#experiments-data` paired with its figure ID, such as [plots-gmm_k4](projects/heart-cluster.html#plots-gmm_k4). The [viewer](projects/heart-cluster.js) reads the metrics from the same row. The DBSCAN filename uses `k-1` for the noise label.
3. When updating [the local figures](assets/images/heart-cluster), preserve each original PNG. Match the image path, dimensions and description with the enclosing link and its GitHub `data-source`. The links open the files directly when JavaScript is disabled.
4. The demonstrations read the rows in `#records-data`, `#profiles-data`, `#logistic-data` and `#forest-data`. Keep the row order, units, control options and explanatory text in sync. Update the homepage highlights and `proj-heart-cluster` in [chatbot.js](chatbot.js) when the findings change.
5. Run the [heart clustering checks](DOCUMENTATION.md#checking-the-heart-clustering-article) after changes.

### Editing the loneliness prediction article

The ninth project opens [project4lonely.html](projects/project4lonely.html). Keep the banner at `assets/banner/project4lonely.png` and the [repository link](https://github.com/baloog/Loneliness_Prediction).

1. Edit the prose, native HTML tables, MathML, Python excerpts and seven workflow diagrams directly in the article. Keep the 25 chapter links in reading order with matching section IDs. Update each compact table’s `data-heading` labels when its column headings change.
2. Use [project4lonely.css](projects/project4lonely.css) for the charts and paired opening example. The shared article files provide the palette, mobile tables, study controls, navigation, reading progress, code controls and diagram layout.
3. [Project JavaScript](projects/project4lonely.js) reads the tables with IDs `sleep-data`, `source-data`, `selection-data`, `fold-data`, `model-data`, `ranking-data`, `trend-data` and `regression-data`. Keep their column order consistent with the script. Check the axis limits, comparison text and range controls after changing any values.
4. Update the homepage card in [index.html](index.html) and the `proj-lonely` entry in [chatbot.js](chatbot.js) with any changes to the study summary. Keep the initial 33-person classifier results distinct from the later daily-report analysis. Use the [example checks](DOCUMENTATION.md#loneliness-prediction-article) to verify the page.

### Editing the temporal prediction article

The tenth visible project uses [ucla-temporal.html](projects/ucla-temporal.html), [ucla-temporal.css](projects/ucla-temporal.css) and [ucla-temporal.js](projects/ucla-temporal.js). The homepage card and article use [the same banner](assets/banner/ucla-temporal.png). Keep its filename when replacing the artwork.

1. Keep chapter headings and IDs aligned with `.story-nav ol`. The GitHub link belongs below the title. Keep the six Python source links and the results link in `#source` current. Preserve the shared article stylesheet and script.
2. Keep the five example counts in `#recorded-days`. The coverage grid reads them directly. The fold sizes are 8, 8, 8, 7 and 7. The mask example uses eight invented values to show the distinction between a recorded value and an imputed one.
3. Each pattern contains 12 ratings. The three opening patterns have the same mean and the same distribution. Keep the four-observation periods in `features()` consistent with the bar labels. The example column uses the feature names in the second cell of each `#feature-data` row. Preserve those names when editing the descriptions.
4. Keep the three models in raw, masked and behavioral order in `#model-data`, `#config-data` and `#max-errors`. Keep the input counts in the first configuration row and the comparison counts in `#benefit-data`. If the results change, update the explanatory text, correlation and importance bars, homepage highlights and `proj-ucla-temporal` chatbot answer.
5. Use the [seven example checks](DOCUMENTATION.md#exploring-the-temporal-study) in both themes. Test chapter navigation on mobile and select observations by button or arrow key. Reload to clear the examples. See that the article and tables still work with JavaScript disabled.

### Editing the LLM time series benchmark article

The eleventh project uses [llm-time-series.html](projects/llm-time-series.html), [llm-time-series.css](projects/llm-time-series.css) and [llm-time-series.js](projects/llm-time-series.js). Keep the [benchmark directory](https://github.com/baloog/llm_timeseries_forecaster/tree/main/llm_timeseries_benchmark) as the GitHub destination and the [technical report](https://github.com/baloog/llm_timeseries_forecaster/blob/main/llm_timeseries_benchmark/PROJECT_UNDERSTANDING_REPORT.md) below the title.

1. Edit the headings, article text, tables, MathML, code examples and workflow diagrams in the HTML. Keep chapter links aligned with section IDs. Each narrow table uses the corresponding `data-heading` labels for individual values.
2. The next-value, window and token examples read the numeric MathML entries near them. Keep the window size, token intervals, slider limits and chart scales aligned with the article examples. The waveform demo uses illustrative signals and repeatable noise.
3. The score comparisons read the HTML table bodies by ID. Keep the rows of `original-rules` and `revised-rules` in matching order. Preserve separate tables for `individual`, `aggregate`, `architecture-data` and `demand-errors`. The explanation view reads `shap-data` and `peaks`. The proposed validation timeline reads `folds`.
4. Use [project-article.css](projects/project-article.css) for the shared study controls, table layout and article themes. Keep time-series charts and prompt styling in the page stylesheet.
5. Update the card in [index.html](index.html) and the `proj-llm-ts` answer in [chatbot.js](chatbot.js) when results change. Distinguish the offline strategies from future pretrained model experiments. Follow the [example checks](DOCUMENTATION.md#llm-time-series-benchmark-article) after editing.

### Editing Context Budget Guide

The [project page](projects/context-budget-guide.html) and twelfth homepage card use the same [1920 × 1000 poster](assets/banner/context-budget-guide.png). The artwork includes the headline. Keep the calculator button in the strip below the poster so the image remains readable.

1. If the deployment moves, update the [website](https://context-calculator-webapp.vercel.app/) and [calculator](https://context-calculator-webapp.vercel.app/#tools) links in `index.html`, `projects/context-budget-guide.html`, `chatbot.js` and the documentation. Check all nine section anchors in `#guide-data` against the new deployment. The launch buttons use `.btn--guide` in `style.css`.
2. Edit the 27 chapters and matching contents links in the HTML. [Page styles](projects/context-budget-guide.css) extend the shared article layout. The optional `data-copy-label` on a code block changes the copy button text for the prompt, template and briefing.
3. The [article script](projects/context-budget-guide.js) loads its English and JavaScript examples from `#sample-data` and turns `#checks-data` into a checklist. Keep these rows in sync with the estimator, the displayed formulas and the [live implementation](https://github.com/baloog/Context_Calculator_Webapp/blob/main/script.js). Label any proposed features clearly.
4. Run the [article checks](DOCUMENTATION.md#checking-the-interactive-article) in both themes. Without scripting, all article text, tables, code, diagrams, playbook strategies and external links remain available.

### Editing the TimeLess article

The thirteenth project uses [unhack.html](projects/unhack.html), [unhack.css](projects/unhack.css) and [unhack.js](projects/unhack.js). Keep the existing `assets/banner/unhack.png` image, shared article styles and scripts, and the repository URL. The [test notes](DOCUMENTATION.md#timeless-article) list expected values.

1. Update each chapter heading and its link in the contents list together. Keep Dart indentation in the code blocks and escape angle brackets in generic types. The stylesheet sets `--code-language` to Dart.
2. The session replay reads app names and durations from `.history`. The example starts at 9 AM and spans an hour. If you change it, update the clock labels, totals, start time and default slider position together.
3. The weekly chart reads the five app rows in `.week-data tbody`. Keep the total in the table footer. The savings example uses the Instagram row. Keep the chart labels and example report consistent with the table.
4. The timer and duplicate-check example share the 30-minute limit and 70% rule. Update the table, control presets and sampled check times together if those thresholds change. If you change the quotations in `#near-message` or `#over-message`, replace the corresponding `assets/audio/timeless-near.wav` or `assets/audio/timeless-over.wav` demo. Keep each transcript associated with its player.
5. Keep the card in [index.html](index.html) and the `proj-unhack` answer in [chatbot.js](chatbot.js) consistent with the prototype’s current capabilities. The web examples run locally without API keys.

### Editing NutriQuest

The fourteenth card and [project page](projects/nutriquest.html) share the [NutriQuest banner](assets/banner/nutriquest.png). Keep the same filename and 1920 × 1000 dimensions when updating the artwork.

1. Edit the manuscript in [nutriquest.html](projects/nutriquest.html). Keep chapter IDs in sync with `.story-nav ol`, preserve indentation in the Python blocks and update the MathML and diagrams alongside the prose. Keep the [README link](https://github.com/baloog/npq#readme) under the title. The footer and module table link to the Python files.
2. Use [nutriquest.css](projects/nutriquest.css) for page-specific styles. The article inherits its palette, navigation, tables, code blocks and theme switch from the common project template. Keep the interactive figures hidden until [nutriquest.js](projects/nutriquest.js) initializes them.
3. The meal tracker reads `#food-records tbody` in the order food name, calories, protein, carbohydrates, fat and vitamin score. Use plain numbers. Keep `#xp-records`, the sample trio, `foodScore()`, the food artwork and the worked examples consistent. The three additional challenge cards in `penalties` use values from [temp.py](https://github.com/baloog/npq/blob/main/temp.py).
4. The character controls and SVG artwork share option names. Update both together. The `progress()` function carries excess XP across levels. The round timer uses milliseconds. Keep its duration, reward threshold, points and `roundXP()` consistent with the challenge instructions and the independent score comparison.
5. Test the [interactive examples](DOCUMENTATION.md#playing-the-browser-examples) on a narrow screen and with the keyboard. The demo profile and snapshot reset on reload. If the project changes, update the NutriQuest card in [index.html](index.html) and the `proj-nutriquest` answer in [chatbot.js](chatbot.js).

### Editing the Talk Mail article

The fifteenth project uses [talk-mail.html](projects/talk-mail.html), [talk-mail.css](projects/talk-mail.css) and [talk-mail.js](projects/talk-mail.js). Keep the shared article files, original banner and [repository URL](https://github.com/baloog/mail_hack). See [example checks](DOCUMENTATION.md#talk-mail-article) for a walkthrough.

1. Keep the 25 chapter links in reading order and match each fragment to its section ID. Edit the text and workflow labels directly in the HTML. The shared diagram rules in `project-article.css` also apply to TimeLess.
2. The practice inbox reads the paragraphs in `#sarah-body`, `#sarah-task`, `#sarah-reply` and the corresponding `#interview-*` blocks. Edit those original examples to update the inbox. The interactive drafts and demo Sent list last only until the page reloads.
3. If the opening messages change, replace [the email](assets/audio/talk-mail-inbox.wav), [spoken instruction](assets/audio/talk-mail-instruction.wav) or [draft](assets/audio/talk-mail-draft.wav) as needed. For [the conversation](assets/audio/talk-mail-conversation.wav), match each `#dialogue li` transcript line and its `data-at` start time in seconds to the updated clip.
4. Keep the five rows of `#sarah-fields` in order. The meeting preview reads those cells and the two JSON blocks under `#extraction`. If the examples change, update the matching date badges and clarification notes in `meetings()`. Keep the recovery messages in the same order as `#failures-table`.
5. Update the Mail_Hack / Talk Mail card in [index.html](index.html) and `proj-talkmail` in [chatbot.js](chatbot.js) when project details change. Distinguish the simulated inbox from the future account and calendar integrations.

## 6. How to edit Skills

1. Open `index.html`.
2. Find the section with `id="skills"`.
3. Each skill category is an `<article class="skill-card">`.
4. Change the category title and comma-separated list of skills.

## 7. How to add Achievements

1. Open `index.html`.
2. Find the section with `id="achievements"`.
3. Add a new `<li>` within the appropriate `<article class="achievement-card">`.
4. Keep achievements short and impactful.

## 8. How to edit Community Work

1. Open `index.html`.
2. Find the section with `id="community"`.
3. Each outreach item is a `<article class="community-card">`.
4. Update the title and paragraph text as needed.

## 9. How to replace resume PDF

1. Add the PDF file to `assets/resume/`.
2. Name it `Vignesh_Balaji_Resume.pdf`.
3. The buttons in `index.html` already use this path.
4. If you use a different filename, update the href in both hero and resume section links.

## 10. How to update social links

1. Open `index.html`.
2. Find the section with `id="contact"`.
3. Replace the GitHub, LinkedIn, or email link values.
4. Keep the visible text and the URL consistent.

## 11. How to change colors

1. Open `style.css`.
2. Find the `:root` section at the top.
3. Update the color variables such as `--bg`, `--text`, `--accent-red`, and `--accent-blue`.
4. Save and refresh to see the new palette.

## 12. How to edit navbar links

1. Open `index.html`.
2. Find the `<ul id="primary-navigation" class="nav-links">` list.
3. Update or add `<li><a href="#section-id">Label</a></li>`.
4. Match the `href` to the target section `id`.

## 13. How to add a new section

1. Open `index.html`.
2. Add a new `<section id="new-section" class="section reveal-on-scroll">` block.
3. Add a heading and content inside the new section.
4. Add a new navbar item linking to `#new-section`.
5. Optionally add styling in `style.css` if you need a unique layout.

## 14. How to test locally

1. Open `index.html` in your browser.
2. For a better local test, run a simple server from `f:\portfolio`:

```powershell
python -m http.server 8000
```

3. Open `http://localhost:8000`.
4. Refresh after each change.

## 15. How to push changes to GitHub

1. Stage the modified files:
   `git add index.html style.css script.js projects/glossary/ FULL_WEBSITE.md EDIT.md DOCUMENTATION.md PROJECT_SUMMARY.md`
2. Commit your changes:
   `git commit -m "Update portfolio site content and docs"`
3. Push to GitHub:
   `git push origin main`

## 16. How Vercel auto-deploys

1. Connect the GitHub repo to Vercel.
2. Vercel will deploy each push automatically.
3. There is no build step for this static HTML/CSS/JS site.
4. Use the Vercel dashboard to view preview and production URLs.

## 17. Common beginner mistakes

- Forgetting to update the `href` to a matching section `id`.
- Leaving old color values in `style.css` and causing inconsistent branding.
- Adding too much text in one section, which makes the layout feel crowded.
- Forgetting to save the file before refreshing the browser.

## 18. Debugging tips

- Use the browser console to check for JavaScript errors.
- Use the Elements inspector to confirm section `id` names and link hrefs.
- Open the Network tab to verify that `assets/images/profile.png` and `assets/resume/Vignesh_Balaji_Resume.pdf` are loading.
- Resize the browser to test responsive behavior.
- If the hero image does not appear, confirm the filename and path in `index.html`.

## Light/Dark Mode Editing Guide

1. Where the theme toggle is located

- The homepage switch is in the navigation bar near the menu controls.
- All project pages use a right-aligned **Dark mode** switch immediately below the banner. Edit the shared markup in `script.js` and the `.project-tools` rules in `style.css`. The switch uses the existing top padding and leaves the banner in place.

2. How the toggle works

- Clicking the toggle adds or removes the `light-mode` class on the `<body>`.
- CSS variables defined in `style.css` change the page colors automatically.
- The homepage button updates its icon and `aria-pressed` state. The project switch uses `role="switch"` and `aria-checked="true"` when dark mode is on. Both accept clicks, Enter and Space.

3. Where dark mode colors are defined

- Dark mode uses the default values inside the `:root` section at the top of `style.css`.
- These CSS variables control background, text, border, and accent colors.

4. Where light mode colors are defined

- Light mode overrides are defined in the `body.light-mode` block in `style.css`.
- This block sets the cream background, mint accents, lavender highlights, and charcoal text.

5. How to edit the light palette

1. Open `style.css`.
2. Find the `body.light-mode` selector.
3. Update values such as `--bg`, `--text`, `--accent-red`, `--accent-blue`, and `--card-bg`.
4. Save and refresh to preview the light theme.

6. How to edit the dark palette

1. Open `style.css`.
2. Find the `:root` selector at the top.
3. Update values such as `--bg`, `--text`, `--accent-red`, and `--accent-blue`.
4. Save and refresh to preview the dark theme.

7. How localStorage remembers the theme

- The JavaScript code in `script.js` stores the selected theme under the key `theme`.
- The saved value is `dark` or `light`. Dark is the default. Pages on the same origin share the choice across navigation, reloads and open tabs. If storage is blocked, the switch still works for the current page.

8. How to reset theme preference

1. Open the browser developer tools.
2. Go to the Application / Storage tab.
3. Find `localStorage` for the site.
4. Delete the `theme` key or clear localStorage.
5. Refresh the page to return to the default theme.

9. Common mistakes

- Forgetting CSS variables and using hardcoded colors instead.
- Changing a color in one place instead of the shared variables.
- Using the wrong `localStorage` key name in `script.js`.
- Adding the toggle button in the HTML but not connecting it to JavaScript.
## Hero Button Palette System

1. Which palette colors are used for each button

- `View Projects` uses the teal / purple gradient defined by `--btn-primary-start` and `--btn-primary-end`.
- `Download Resume` uses the purple gradient defined by `--btn-secondary-start` and `--btn-secondary-end`.
- `Contact Me` uses the yellow gradient defined by `--btn-tertiary-start` and `--btn-tertiary-end`.

2. Where button gradients are defined

- Gradients are defined in `style.css` using CSS variables at the top of the file.
- The `hero__actions` button rules use those variables to style hero buttons consistently.

3. How to change button colors later

- Open `style.css` and update the color variables:
  - `--btn-primary-start` / `--btn-primary-end`
  - `--btn-secondary-start` / `--btn-secondary-end`
  - `--btn-tertiary-start` / `--btn-tertiary-end`
- Save and refresh the page to see the new hero button palette.

4. Hover effect customization

- Hero buttons use `transform: translateY(-2px)` and soft shadows for hover.
- You can adjust the hover effect by editing `.hero__actions .btn--outline:hover` and `.hero__actions .btn--ghost:hover` in `style.css`.
- The transition timing is controlled by `--transition` at the top of `style.css`.

5. Dark mode vs light mode button behavior

- Dark mode preserves the existing aesthetic while using subtle palette glows.
- Light mode uses brighter teal, purple, and yellow gradients for the hero buttons.
- The same button styles are applied consistently through CSS variables.

6. How to add new palette-based buttons later

- Add a new button with class `btn` and one of the style variants.
- Define a new pair of variables in `style.css` for the gradient colors and shadow.
- Add a hero-specific selector in `style.css` to style the new button in the hero action group.
## Light Mode Section Color Editing Guide

1. How light mode section colors are assigned

- Light mode colors are applied using the `body.light-mode` class in `style.css`.
- Each section has its own background color rule under the `body.light-mode` block.
- Cards and inner panels still use `#FBF7F0` so they stay readable against the section colors.

2. Where to edit teal, purple, cream, dark text, and yellow variables

- Open `style.css`.
- The `body.light-mode` block contains the main theme variables:
  - `--bg` controls the page background color.
  - `--text` controls main text color.
  - `--btn-primary-start` and `--btn-primary-end` control button gradients.
  - `--card-bg` controls card and panel backgrounds.
- Most section backgrounds use selectors like `body.light-mode #about` in the same file. Edit `body.light-mode #projects` in [glossary.css](projects/glossary/glossary.css).

3. How to change the section color order

- In `style.css`, update the rules under the `body.light-mode` section color block.
- The current order is:
  1. `#about` → teal
  2. `#education` → purple
  3. `#experience` → yellow
  4. `#projects` → ivory with mint and lavender gradients
  5. `#skills` → purple
  6. `#achievements` → teal
  7. `#community` → purple
  8. `#resume` → yellow
  9. `#contact` → teal
- Change the hex values if you want a new palette, but keep section IDs the same.

4. How to fix hero image washout

- In `style.css`, the hero overlay values are in the `body.light-mode` block.
- Use a dark gradient like `rgba(45, 55, 72, 0.35)` to `rgba(45, 55, 72, 0.55)`.
- Avoid strong white overlays because they fade the image and reduce contrast.
- The hero image appears behind the overlay and remains visible when the overlay is dark.

5. Why white overlays make images look faded

- White or bright overlays increase brightness over the image, washing out details.
- A dark translucent overlay preserves the underlying image while still making text readable.
- Light mode should keep the hero image visible, not hide it.

6. Where the theme toggle is located

- The homepage toggle is in the navbar on the right side of the menu links. For project pages, see the [shared switch instructions](#lightdark-mode-editing-guide).
- In `index.html`, it sits inside the `.navbar__actions` element.
- That keeps it visible on desktop and mobile.

7. How to move the toggle if needed

- If you want a different position, move the `.navbar__actions` block in `index.html`.
- Place it after the `nav-links` list to keep it at the far right.
- Avoid placing it in the center of the navbar or inside the brand block.

8. Common mistakes

- Editing section backgrounds in the wrong place, such as the default `:root` block.
- Using hardcoded white backgrounds instead of the shared `--card-bg` variable.
- Leaving the hero overlay set to white values in light mode.
- Moving the toggle HTML without keeping the same `.theme-toggle` class and JavaScript selector.

## Experience Timeline and Logo Editing Guide

This section explains where timeline logos live, how to replace them, and how to add or edit experience entries.

1. Where company logos are stored

- Company logos live in `assets/logos/` inside the project root.

2. Required company logo file names

- `assets/logos/quinnipiac.png` (QU placeholder)
- `assets/logos/goaira.png`
- `assets/logos/amazon.png`
- `assets/logos/ijona.png`
- `assets/logos/exela.png`
 - `assets/logos/compass.png`

3. How to replace a company logo

1. Place the new PNG into `assets/logos/` and name it exactly as above.
2. Use a square PNG with transparent background for best results.
3. Refresh the site; the timeline will load the new image automatically.

4. How to add a new company / experience entry

1. Open `index.html` and find the `<section id="experience">` block.
2. Copy one of the existing `.timeline-item` blocks and paste it where you want the entry to appear.
3. Update the `timeline-meta` date, the `<h3>` title, the `.timeline-company` name, and the `<ul>` bullets.
4. Add a company logo file to `assets/logos/` and update the `<img src="...">` path inside the badge.

5. How to edit dates, role titles, company names, and bullet points

1. Open `index.html` and find the appropriate `.timeline-item` block.
2. Edit the text content directly: `div.timeline-meta` (dates), `h3` (role), `.timeline-company` (company), and the `<li>` items (details).

6. How the alternating timeline layout works

- Each entry uses a wrapper with either `timeline-item--left` or `timeline-item--right` which controls whether the content appears on the left or right side of the center line.
- The central badge column (company logo) is always in the middle column.
- For right-side entries, place `.timeline-badge` before `.timeline-content`. For left-side entries, place the content first. This keeps each badge in the same grid row as its card.

7. How the mobile timeline layout works

- At narrow widths the timeline becomes a single column. The center line hides and the badge and card stack in their HTML order.
- The layout is controlled by a media query in `style.css` targeting `max-width: 1100px`.

8. How fallback initials / text work if logo files are missing

- Replace `assets/logos/quinnipiac.png` to change the Quinnipiac University placeholder. The badge shows `QU` if the image fails to load.
- Infogro Technologies and Green Technologies use `IG` and `GT` directly inside `.timeline-badge`. To add a logo later, replace the `<strong>` element in the relevant entry with an image and fallback initials using the Amazon badge as a template.
- Image badges contain an `<img>` and a `.logo-fallback` element.
- If the image fails to load the inline `onerror` handler hides the image and shows the fallback initials so the layout remains intact.

9. Where social / contact logos are stored

- Social icons live in `assets/logos/`.

10. Required social logo file names

- `assets/logos/github.png`
- `assets/logos/linkedin.png`
- `assets/logos/email.png`
- `assets/logos/resume.png`

11. How to update GitHub, LinkedIn, Email, and Resume links

1. Open `index.html` and find the `<section id="contact">` block.
2. Update the `href` for the appropriate `<a>` tag (GitHub / LinkedIn / mailto / resume PDF path).

12. How to replace resume PDF

1. Place the PDF in `assets/resume/` and name it `Vignesh_Balaji_Resume.pdf`.
2. If you use a different filename, update the resume link in `index.html`.

13. Common mistakes

- Wrong file path (use `assets/logos/` exactly).
- Wrong image extension (case-sensitive on some servers).
- Logo not placed inside `assets/logos` directory.

14. Recommended logo format

- Format: PNG
- Aspect ratio: square
- Background: transparent preferred
- Recommended sizes: 512x512 or 256x256 pixels

If you need help creating properly sized PNGs, I can add a short script to optimize logos.

## Ripple Logo Animation

1. Which classes control ripple animation

- `.timeline-badge` is the circular logo container and controls the outer glow.
- `.timeline-badge::before` and `.timeline-badge::after` create the expanding ripple rings.
- `@keyframes logoRipple` controls the ring expansion, opacity fade, and overall ripple speed.
- `@keyframes logoHalo` controls the continuous halo glow and third ripple layer.

## Header Logo and Footer GIF Editing Guide

This section explains how to place and customize the header logo and footer GIF.

### Header Logo Placement

1. **Where the header logo is stored**
   - Place the header logo in `assets/images/`
   - File name: `header-logo.png` (exact spelling required)

2. **Where the header logo appears**
   - The logo is positioned in the top-right corner of the navbar/header
   - It appears immediately after the dark/light mode toggle button
   - It stays inside the `.navbar__actions` container
   - It aligns vertically with the toggle button using flexbox

3. **How to change the header logo image**
   - Place your new logo in `assets/images/`
   - Rename or update the file to `header-logo.png`
   - Refresh the browser to see the new logo
   - The image will load automatically in the navbar

4. **Recommended header logo sizes (desktop)**
   - Width: auto (scales with height)
   - Height: 42px on desktop
   - Height: 36px on tablets (max-width: 768px)
   - Height: 32px on mobile (max-width: 480px)
   - Object-fit: contain (preserves aspect ratio, no cropping)

5. **How to adjust header logo size**
   - Open `style.css`
   - Find the `.header-logo` CSS rule
   - Change the `height` value: `height: 42px;` for desktop
   - Update the media queries below for tablet and mobile sizes
   - Max-height should be slightly smaller than navbar height (currently 18px padding)
   - Save and refresh to see the new size

6. **How the header logo is positioned**
   - The logo uses flexbox alignment inside `.navbar__actions`
   - Gap between toggle button and logo: 12px (controlled by `.navbar__actions { gap: 12px; }`)
   - No overflow outside the navbar
   - Responsive scaling on all screen sizes

7. **CSS classes controlling header logo**
   - `.header-logo` — main image class
   - `.navbar__actions` — flex container for logo and toggle button

### Footer GIF Placement

1. **Where the footer GIF is stored**
   - Place the footer GIF in `assets/images/`
   - File name: `footer-gif.gif` (exact spelling required)
   - GIF format is recommended for animations; PNG also works

2. **Where the footer GIF appears**
   - The GIF is positioned in the bottom-right corner of the footer
   - It sits inside the `.footer` container
   - It uses absolute positioning (footer has `position: relative`)
   - It does not overlap the footer text badly
   - It stays responsive on mobile

3. **How to change the footer GIF**
   - Place your new GIF in `assets/images/`
   - Rename or update the file to `footer-gif.gif`
   - Refresh the browser to see the new GIF
   - The image will load automatically in the footer

4. **Recommended footer GIF sizes (desktop)**
   - Width: auto (scales with height)
   - Height: 110px on desktop
   - Height: 80px on tablets (max-width: 768px)
   - Height: 64px on mobile (max-width: 480px)
   - Object-fit: contain (preserves aspect ratio, no cropping)

5. **How to adjust footer GIF size**
   - Open `style.css`
   - Find the `.footer-gif` CSS rule
   - Change the `height` value: `height: 110px;` for desktop
   - Update the media queries below for tablet and mobile sizes
   - Adjust `bottom` and `right` values to control spacing from edges
   - Save and refresh to see the new size

6. **How the footer GIF is positioned**
   - Footer GIF uses `position: absolute` inside the `.footer` container
   - Desktop positioning: `bottom: 12px; right: 24px;`
   - Tablet positioning: `bottom: 8px; right: 16px;` (at max-width: 768px)
   - Mobile positioning: `bottom: 6px; right: 12px;` (at max-width: 480px)
   - Opacity: 0.85 (slightly transparent) for a subtle look
   - Opacity increases to 1 on hover for better visibility

7. **CSS classes controlling footer GIF**
   - `.footer` — container (needs `position: relative`)
   - `.footer-gif` — main GIF image class
   - Hover effect increases opacity for better interaction feedback

8. **Preventing footer text overlap**
   - The GIF is positioned in the bottom-right corner away from text
   - Text is left-aligned and centered; GIF is bottom-right
   - Padding inside footer ensures text doesn't collide: `padding: 28px 32px 40px;`
   - Adjust `right` and `bottom` values if text overlaps
   - On mobile, the GIF is smaller and positioned with less padding to save space

9. **How flex alignment works in header**
   - `.navbar__actions` uses `display: flex` and `align-items: center`
   - Items inside (toggle button and logo) vertically align to center
   - Gap between items: `gap: 12px`
   - Both toggle and logo use `height` and `max-height` to stay within navbar bounds

10. **Mobile sizing notes**
    - Header logo scales down: 42px (desktop) → 36px (tablet) → 32px (mobile)
    - Footer GIF scales down: 110px (desktop) → 80px (tablet) → 64px (mobile)
    - Both use media queries at `max-width: 768px` and `max-width: 480px`
    - Margins/spacing also shrink on mobile to preserve screen space
    - All images use `object-fit: contain` to maintain aspect ratio

11. **Common mistakes to avoid**
    - Wrong file path: use `assets/images/` exactly (not `assets/` or other paths)
    - Wrong file name: use exact spelling `header-logo.png` and `footer-gif.gif`
    - Missing `position: relative` on `.footer` — GIF will not position correctly
    - GIF extends outside footer bounds — check `bottom` and `right` values and footer padding
    - Logo too large — adjust `height` in `.header-logo` CSS
    - Opacity too high/low — adjust `.footer-gif { opacity: 0.85; }` value (0-1 range)

2. How to change ripple color

- Open `style.css`.
- Update the `border-color` values in `.timeline-badge::before` and `.timeline-badge::after`.
- Update the `box-shadow` and `filter: drop-shadow()` values in `.timeline-badge`.
- Use white and silver tones like `rgba(255,255,255,0.95)` and `rgba(220,220,220,0.85)` for maximum visibility.

3. How to increase or decrease ripple brightness

- Increase opacity values in `.timeline-badge::before` and `.timeline-badge::after`.
- Increase the white glow in `.timeline-badge` box-shadow and `logoHalo` keyframe values.
- Make `border-color` brighter and stronger for better contrast in both themes.

4. How to fix hidden ripple issues

- Ensure `.timeline-badge` has `overflow: visible` so rings can expand outside the badge.
- Ensure `.timeline-badge` has a higher `z-index` than surrounding content.
- Ensure the pseudo-elements are positioned absolutely inside `.timeline-badge` and not clipped by parent containers.
- If rings still appear behind other elements, increase `.timeline-badge { z-index: 5; }`.

5. How to change animation speed

- Change the `1.75s` duration in `animation: logoHalo 1.75s ease-in-out infinite;`.
- Change the `1.75s` duration in `animation: logoRipple 1.75s ease-out infinite;` on the pseudo-elements.
- Recommended duration values: `1.4s` to `2s` for a smooth, premium loop.
- Use `animation-delay: 0s`, `0.35s`, and `0.7s` for staggered ripple timing.

6. How to apply ripple to future logos

- Add any new experience entry inside `index.html` using the existing `.timeline-badge` markup structure.
- The ripple effect is automatically applied to logos inside `.timeline-badge`.

7. Which CSS keyframes are used

- `@keyframes logoRipple`
- `@keyframes logoHalo`

## Dark Mode Prisma-Inspired Theme Editing Guide

1. Dark mode palette

- Primary black: `#000000`
- Deep violet: `#3B0066`
- Bright purple: `#8A00FF`
- Lavender highlight: `#C084FC`
- Muted lavender text: `#B9A7D8`
- Pure white: `#FFFFFF`

2. Where dark section colors are defined

- Dark mode uses the default `:root` colors at the top of `style.css`.
- The `body.light-mode` selector only overrides those values for light mode.
- The after-hero section backgrounds and card styling are controlled by `.section`, `.section--soft`, `.section--dark`, and the card selectors in `style.css`.

3. How purple gradients are applied

- Gradient accents are layered through the `.section` background rule for dark mode.
- These gradients are added behind sections using violet and lavender glow stops over `#000000`.
- This keeps the structure high-contrast while giving a premium purple glow behind content.

4. How card backgrounds and borders work

- Cards use `--card-bg` with a near-black translucent fill.
- The card border is a subtle purple tint using `--card-border`.
- Hover effects add a soft purple glow to cards, preserving the premium tech-forward feel.

5. How to adjust dark mode without affecting hero/light mode

- Only edit the default `:root` values for dark theme colors in `style.css`.
- Do not modify the `body.light-mode` block; it is the light theme override.
- Avoid changing hero-specific variables like `--hero-image-layer-*` and `--hero-overlay-*`.
- Keep hero button and overlay styles untouched to preserve the hero section appearance.

6. Warning not to edit hero image settings

- The hero image and its overlay are controlled by hero-specific CSS variables and HTML structure.
- Do not change hero image file paths, overlay color variables, or hero button color definitions when updating dark mode.
- Focus only on the `.section` and card styling after the hero section for dark mode updates.

## Advanced Scroll Animation System

1. Reveal animation logic

- All sections with `class="reveal-on-scroll"` automatically animate when they enter the viewport.
- The animation starts with `opacity: 0` and `transform: translateY(80px)`.
- When the section is visible, it fades in and slides up to `opacity: 1` and `translateY(0)`.
- The easing function is `cubic-bezier(0.34, 1.56, 0.64, 1)` for a smooth premium feel with slight bounce.
- Animation takes `0.9s` to complete and uses GPU acceleration with `will-change: opacity, transform`.

2. Intersection Observer usage

- `revealObserver` watches all `.reveal-on-scroll` elements for visibility changes.
- When an element enters the viewport, the `reveal-visible` class is applied.
- The observer has a threshold of `0.12` and a bottom margin of `-8%` to trigger earlier.
- Once the animation plays, the element is unobserved to avoid re-triggering.

3. Card stagger animation timing

- Individual cards inside sections (`.about-card`, `.project-card`, `.skill-card`, etc.) animate separately.
- Each card gets a staggered delay of `index * 0.12s` for a layered reveal effect.
- The `card-reveal` animation uses `translate3d(0, 80px, 0)` for hardware acceleration.
- The [About flip cards](#2-how-to-edit-the-about-section) use this delay only when entering the viewport. Each flip starts as soon as the visitor interacts with a card.

4. Alternating timeline animations

- The Experience section uses special animations for timeline items.
- Timeline items marked `.timeline-item--left` slide in from the left with `timeline-slide-left` animation.
- Timeline items marked `.timeline-item--right` slide in from the right with `timeline-slide-right` animation.
- Each timeline animation takes `0.85s` with staggered delays of `index * 0.15s`.
- This creates a cinematic alternating left-right reveal as the user scrolls through experience entries.

5. Contact section glow customization

- The Contact section has special background gradients and a pulsing glow effect.
- In dark mode, the background uses purple radial gradients over `#000000` for a premium tech feel.
- In light mode, the background uses lavender radial gradients over the cream base.
- The `contactGlowPulse` animation pulses every `6s` with opacity and scale changes.
- When the Contact section enters the viewport, the `contact-glow-active` class is added to trigger the glow.

6. Performance optimization choices

- All animations use `transform` and `opacity` to avoid layout reflows.
- The `translate3d()` function is used instead of `translateY()` for explicit GPU acceleration.
- The `will-change: opacity, transform` property hints the browser to prepare for animation.
- No blur effects are used to keep animations smooth even on lower-end devices.
- Stagger delays are kept under `200ms` so the entire animation feels responsive and not delayed.

7. CSS classes responsible for animations

- `.reveal-on-scroll` — base class for sections; holds initial opacity/transform state.
- `.reveal-visible` — applied when section is visible; triggers fade and slide up.
- `.card-reveal` — applied to individual cards; animations them with stagger.
- `.timeline-slide-left` — applied to left timeline items; slides in from left.
- `.timeline-slide-right` — applied to right timeline items; slides in from right.
- `.contact-glow-active` — applied to contact section; activates pulsing glow effect.
- `body:not(.light-mode)` — dark mode selector for dark-specific glow backgrounds.
- `body.light-mode` — light mode selector for light-specific glow backgrounds.

8. Differences between dark/light animation behavior

- Dark mode uses purple and lavender glows (`rgba(138, 0, 255, 0.15)` for contact glow).
- Light mode uses softer lavender glows (`rgba(210, 196, 233, 0.12)` for contact glow).
- Dark mode reveals feel deeper and more cinematic due to the black background.
- Light mode reveals feel softer and more elegant due to the cream background.
- The card reveal animations use the same easing in both modes for consistency.
- The contact glow pulses at `6s` in both modes but with different color depths.

9. How to adjust animation timing

1. Open `style.css`.
2. Find `.reveal-on-scroll` and change the transition time from `0.9s` to a different value (e.g., `0.6s` for faster, `1.2s` for slower).
3. Find `.card-reveal` and adjust the animation duration (default `0.8s`).
4. Find `.timeline-slide-left` and `.timeline-slide-right` to adjust timeline timing (default `0.85s`).
5. In `script.js`, modify the stagger delays: `(index * 0.12)` for cards (smaller = tighter, larger = more spread) and `(index * 0.15)` for timeline items.
6. Find `contactGlowPulse` to adjust contact glow speed (default `6s`).

10. How to disable or customize animations for specific sections

1. Open `index.html`.
2. Remove the `reveal-on-scroll` class from a section to disable animations for that section.
3. To animate a section differently, create a new CSS class (e.g., `.custom-animation`) and define custom keyframes in `style.css`.
4. Add the custom class to the desired section in `index.html` instead of (or in addition to) `reveal-on-scroll`.

11. Common animation mistakes to avoid

- Do not use `transition` and `animation` on the same element without `animation-fill-mode: forwards` to prevent state jumping.
- Do not increase stagger delays too much (keep under `200ms` per card) or the animation will feel sluggish.
- Do not remove `will-change: opacity, transform` or animations may lag on scroll.
- Do not use `blur()` or `filter` effects during reveals as they hurt performance.
- Do not use `left`, `top`, `bottom`, `right` for animation—always use `transform` for GPU acceleration.
- Do not remove `.reveal-on-scroll` from sections in the HTML, or they will appear without animation.
