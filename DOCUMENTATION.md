# Day 1 — Cinematic AI Engineer Portfolio

Sections 1–25 record the original landing page build. The [About flip cards](#about-flip-cards) entry documents a later update to the portfolio.

## 1. Project title

Cinematic AI Engineer Portfolio — Day 1 Landing Page

## 2. Project goal

Build the first landing page and hero section for a personal portfolio website using only HTML, CSS, and vanilla JavaScript. The design should feel cinematic, premium, and modern, while keeping the implementation beginner-friendly.

## 3. Day 1 progress summary

- Created the full-screen hero landing page with a dark cinematic background.
- Implemented a fixed top navbar, centered hero copy, CTA buttons, and a scroll indicator.
- Added overlay layers for readability and responsive mobile behavior.
- Added smooth scrolling, a hero fade-in effect, and graceful fallback support.

## 3.1 Day 1 Debug Update: Hero Background Image Fix

- Discovered the missing hero background image was caused by using the wrong file extension in the CSS and JavaScript asset path.
- Updated all references to use `assets/images/profile.png` instead of `profile.jpg`.
- Added console debugging to show whether the hero image loaded successfully or failed.
- Kept a dark gradient fallback background so the hero still looks intentional if the asset cannot load.

### What caused the image issue

The background image path in the CSS was pointing to `profile.jpg`, but the actual asset file is named `profile.png`. This mismatch prevented the browser from loading the image.

### How relative asset paths work

Relative paths like `assets/images/profile.png` are resolved from the location of the CSS file when used in `background-image` inside `style.css`.
If the CSS file is in the project root, `assets/images/profile.png` points to a folder next to it.

### Difference between .jpg and .png usage

JPEG and PNG are different image formats. The browser must request the exact file name and extension that exists on disk.
Using `.jpg` when the file is `.png` causes a 404 error and the image will not display.

### How CSS background-image works

`background-image` loads the image behind the hero content.
With `background-size: cover`, the image fills the hero area, and `background-position: center top` anchors it at the top center of the section.

### How overlays interact with background layers

The hero overlay sits on top of the background image and below the text.
It darkens the image and improves readability without blocking the image completely.

### How z-index layering affects visibility

The `.hero__content` has a higher z-index than the overlay so the text stays visible.
The overlay has no pointer events and sits above the image but below the hero text.

## 3.2 Day 1 Update: Responsive Hero Image Scaling

- Switched from using a CSS `background-image` to an absolutely positioned `<img>` element.
- This gives better control over `object-fit` and responsive scaling for portrait images.
- On desktop the image still feels cinematic with `object-fit: cover`.
- On tablet/mobile the code switches to `object-fit: contain` so more of the subject stays visible.

### Why portrait images get cropped in fullscreen heroes

Portrait images are taller than they are wide. When you fill a wide hero area with `background-size: cover`, the browser crops the image to fill the frame.
That can cut off the head or body of a person.

### Difference between `background-size: cover` and `background-size: contain`

- `cover` fills the hero area and may crop content to avoid empty space.
- `contain` fits the whole image inside the hero area but may add empty space around it.

### Difference between `object-fit: cover` and `object-fit: contain`

- `object-fit: cover` behaves like `background-size: cover` for `<img>` elements.
  It fills the container and can crop edges.
- `object-fit: contain` behaves like `background-size: contain`.
  It keeps the full image visible, even if that means some empty space appears.

### Why the implementation was changed

Using a real image element gives more responsive control and lets the browser preserve the subject.
It also makes it easier to provide a graceful fallback state when the asset fails to load.

### Responsive image handling strategy

- Desktop: use `object-fit: cover` for an immersive cinematic hero.
- Mobile/tablet: use `object-fit: contain` so the portrait subject is not cropped.
- Keep the dark overlay to maintain readability and atmosphere.

### Best practices for cinematic portfolio hero images

- Prefer portrait images that are centered and composed for hero layouts.
- Use object-fit to choose whether to prioritize fill or full visibility.
- Keep overlays subtle so the image remains visible but text stays readable.

## 4. Technologies used

- HTML5
- CSS3
- Vanilla JavaScript

No frameworks, no CSS libraries, and no external JavaScript libraries were used.

## 5. Folder / file structure

- `index.html` — main landing page
- `style.css` — all styling for the hero and layout
- `script.js` — behavior, smooth scrolling, and image fallback logic
- `DOCUMENTATION.md` — project notes and learning log
- `assets/`
  - `images/`
    - `profile.png` — hero background image path

Directory tree:

```
assets/
└── images/
    └── profile.png
index.html
style.css
script.js
DOCUMENTATION.md
```

## 6. Purpose of each file

- `index.html`: Defines the semantic page layout, navigation, and hero content.
- `style.css`: Controls visual styling, responsive behavior, and animation.
- `script.js`: Adds smooth navigation, hero load handling, and user experience polish.
- `DOCUMENTATION.md`: Describes the project, the design choices, and the next steps.

## 7. Explanation of assets/images folder

The `assets/images` folder stores image assets used by the site. For Day 1, the hero image should be placed at `assets/images/profile.png`.

## 8. Explanation of profile.png usage

- The hero section uses `assets/images/profile.png` as a real `<img>` element layered behind the text.
- The image is styled with `object-fit` so it can be scaled and cropped in a responsive way.
- On desktop we use `object-fit: cover` for cinematic fill and on smaller screens we switch to `object-fit: contain` to preserve the full portrait.
- If the image cannot load, the page falls back to a dark gradient background so the layout remains intact.

## 9. Explanation of full-screen hero design

- The hero fills the browser height with `min-height: 100vh`.
- Content is centered for a bold introduction.
- The image scrolls away naturally as the user navigates down the page.
- The design uses minimal text and premium spacing to feel cinematic.

## 10. Explanation of overlay system

- A dark overlay ensures text remains readable on top of the hero background.
- A second gradient layer adds visual depth and subtle cinematic lighting.
- Overlay layers are placed above the background and below the text content.

## 11. Explanation of z-index layering

- The hero background is the lowest layer.
- The overlay layer is stacked above the background.
- The hero text content is above the overlay using a higher `z-index`.
- The navigation bar sits above everything else to stay visible while scrolling.

## 12. HTML concepts used

- Semantic elements: `<nav>`, `<main>`, `<section>`, `<h1>`.
- In-page anchors for navigation targets.
- Accessibility features such as `aria-label` and a skip link.
- Clear and maintainable structure for future sections.

## 13. CSS concepts used

- CSS variables for colors, spacing, and transitions.
- Background image styling with gradients and fallback color.
- Flexbox for layout and button alignment.
- Responsive media queries for tablet and mobile screens.
- Keyframe animations for premium motion.

## 14. JavaScript concepts used

- DOM selection with `querySelector` and `querySelectorAll`.
- Event listeners for `DOMContentLoaded` and click events.
- Smooth scrolling using `scrollIntoView()`.
- Image load/error detection for graceful fallback states.
- Adding classes dynamically to trigger CSS transitions.

## 15. Responsive design explanation

- Breakpoints are applied at `900px` and `560px`.
- Typography scales using `clamp()` to remain readable.
- Buttons become full-width and stack vertically on mobile.
- Navigation wraps gracefully on smaller screens.

## 16. Animation explanation

- The hero content fades up on page load.
- The scroll indicator moves gently to guide the user downward.
- Button hover states use subtle elevation and glow.
- Reduced motion preferences are respected.

## 17. Color system explanation

- Dark gray and black tones form the primary background palette.
- `#541212` is used for subtle red depth.
- `#468A9A` is used for understated blue accents.
- Primary text remains light (`#EEEEEE`), with muted gray for secondary copy.

## 18. UI/UX design philosophy

- Keep the initial impression bold, clean, and professional.
- Emphasize readability with strong contrast and clear typography.
- Use minimal UI elements to support an immersive hero experience.
- Keep interactions gentle and premium.

## 19. How to add/replace profile image

1. Place your chosen image at `assets/images/profile.png`.
2. Prefer a portrait-oriented image for the best hero composition.
3. Refresh `index.html` in the browser to see the updated background.

## 20. How to run locally

- Open `index.html` directly in your browser.
- No local server is required for this static landing page.

Optional server command:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## 21. How GitHub hosting works

- GitHub Pages serves static sites from a branch such as `main`.
- Push this repo to GitHub.
- Enable Pages in settings, choose the branch and folder, and publish.
- The site is served at your GitHub Pages URL.

## 22. How Vercel deployment works

- Vercel supports static HTML/CSS/JS projects.
- Connect your GitHub repository to Vercel.
- Deploy without a build step.
- Vercel provides a live staging and production URL.

## 23. What was learned during Day 1

- How to build a cinematic landing page with plain HTML/CSS.
- How to layer overlays for text readability on background images.
- How to make navigation smooth with JavaScript.
- How to plan a simple but scalable portfolio structure.

## 24. Day 1 limitations

- Only the landing page is built so far.
- Contact and Projects began as placeholders. See the [current Projects implementation](#projects-glossary-and-particle-atom).
- Advanced accessibility and image optimization can be improved later.

## 25. Planned Day 2 improvements

- Add an About section and full project showcase.
- Create a functional contact form.
- Add responsive image loading with `srcset`.
- Improve keyboard navigation and focus styling.
- Add more portfolio sections for skills, experience, and case studies.

## About flip cards

The **Professional summary** section now presents three illustrated buttons. A graduation cap represents education and skills, a briefcase represents work experience, and a game controller represents the start of Vignesh's coding journey. Each back contains its original paragraph. The illustrations are inline SVGs in [index.html](index.html), so they need no separate image files.

### How a card flips

1. Each `.about-card` starts with `aria-expanded="false"`. Its `aria-labelledby` and `aria-describedby` attributes point to the title and details. This gives the button an accessible name and description.
2. In [script.js](script.js), `showDetails()` updates `aria-expanded` on the individual button. Mouse entry sets it to `true` and mouse exit sets it to `false`. The pointer handlers check for a mouse so a touch gesture cannot trigger a hover preview before the tap.
3. A click, tap, Enter, or Space toggles the current state through the button's native click event. Escape restores the front of the focused card.
4. In [style.css](style.css), the selector `.about-card[aria-expanded="true"] .about-card__inner` rotates the inner layer by 180 degrees over 600 milliseconds. The back starts at 180 degrees, so its text faces the reader when the flip finishes. Each face uses `backface-visibility: hidden` to hide mirrored text and artwork.

### Why the layout stays steady

The outer button keeps the same pointer target throughout the flip. Its existing `.card-reveal` animation moves the card into view on scroll. The inner layer handles rotation separately, so the two animations can run at the same time without overwriting each other's transforms.

Both faces occupy the same CSS Grid cell and contribute to its height. The longer side determines how much space the card needs before it flips. This keeps the Education section below it in place when the details appear.

With `prefers-reduced-motion: reduce`, the About section and its cards skip their entrance animations and switch faces immediately. The controls still work. See the [About editing guide](EDIT.md#2-how-to-edit-the-about-section) for the text IDs, styling controls, and checks after an edit.

## Projects glossary and particle atom

The [homepage](index.html#projects) places two native disclosures between the animated section heading and the original card grid. The [maintenance guide](projects/glossary/README.md) maps each file to its role and walks through adding, moving or removing a project.

### Catalog and navigation

The [catalog](projects/glossary/catalog.js) groups projects by domain and specialization. [Glossary logic](projects/glossary/glossary.js) matches each slug to a published card and uses its banner link and full title. This keeps article paths aligned, excludes archived cards and preserves the homepage order. At integration, 15 articles covered four domains and ten specializations.

The first panel links to subjects and definitions. The second lists research domains, technical methods and project types. A single result opens the article. Collections have shareable fragments such as [Clinical Data Science](index.html#domain-clinical-data-science) and open in a native dialog. Multiple terms and filters narrow results together. The status text reports the count.

The section measures the sticky navigation bar so a link to Projects shows the entire header. Its fade preserves the anchor position. The navigation observer recognizes tall sections as soon as they intersect its active region. The mobile menu keeps links in one scrollable column and the theme button stays within the viewport.

### Motion and accessibility

[Particle atom](projects/glossary/particle-atom.js) projects three rotating rings, electron trails and a spherical nucleus onto Canvas. The 9.6-second loop follows elapsed time. The canvas button toggles motion by mouse, touch, Enter or Space. Reduced motion starts paused. The animation suspends itself offscreen, in background tabs and while the dialog is open. A theme change repaints the canvas even while manually paused.

The [section stylesheet](projects/glossary/glossary.css) adapts the tables and dialog to narrow screens. Both themes use the existing site preference. Static artwork and GIFs in the preview folder are references only.

### Checking the glossary

At integration, browser checks covered 43 directory links, 15 article destinations, independent disclosure states, keyboard focus, browser history, both themes, motion controls and layouts from 320px through 2284px. See the [regression checklist](projects/glossary/README.md#quick-regression-check) for a repeatable filter example.

## Explainable chest X-ray article

[What Is My AI Actually Looking At? Building an Explainable Chest X-Ray Classifier](projects/chest-xray-pipeline.html#article) is Vignesh Balaji Ravichandran's write-up of the four-class project. The first card on the homepage still opens the same URL. The existing banner, hero copy and portfolio links remain in place. The article replaces the short overview and its unfinished results and visuals.

The [editing guide](EDIT.md#editing-the-chest-x-ray-article) lists the markup and files to change. Deployment uses the same static site with no build step.

### Reading and navigation

- The HTML contains the complete article, tables, two Python examples and four MathML equations. The pasted diagram styles were replaced with an HTML and CSS flowchart. The text and figures require no external rendering service.
- The article stays visible independently of the homepage's scroll animation. A long article can be taller than the area required to trigger the original reveal effect.
- [Shared article CSS](projects/project-article.css) keeps the reading column at most 45rem wide. The contents list sits beside it on desktop, moves above the copy at 920px and switches to two columns at 680px. The [first article's styles](projects/chest-xray-pipeline.css) place each results category above its four measurements below 581px and stack the scans vertically at 370px and below.
- [Shared chapter navigation](projects/project-article.js) highlights the current section with `aria-current="location"`. Chapter links remain normal fragment links. The [opacity slider](projects/chest-xray-pipeline.js) remains hidden until its handler is ready, so a reader without JavaScript still sees the full comparison.

### Figure 1 and reported results

Both 299 × 299 images match files in [the author's GitHub snapshot](https://github.com/baloog/Chest_X-ray_Classsier_explainability_algo/tree/4e231bdd108940c81bcdb6cc742b370ea8f4e888).

| Figure layer | Local asset | Repository source |
| --- | --- | --- |
| Original scan | [COVID-95.png](assets/images/COVID-95.png) | [Original test input](https://github.com/baloog/Chest_X-ray_Classsier_explainability_algo/blob/4e231bdd108940c81bcdb6cc742b370ea8f4e888/test/COVID-95.png) |
| Heatmap and red box | [Existing project banner](assets/banner/chest-xray-pipeline.png) | [Saved Grad-CAM output](https://github.com/baloog/Chest_X-ray_Classsier_explainability_algo/blob/4e231bdd108940c81bcdb6cc742b370ea8f4e888/outputs/predictions/COVID-95_masked_cam_abnormal.png) |

The left image stays fixed. The slider fades the saved overlay over a second copy of the original image. At 0% both scans look identical. At 100% the right side shows the saved result. The slider changes display opacity only. It never runs inference or recalculates the activation threshold.

The article cites the [COVID-19 Radiography Database](https://www.kaggle.com/datasets/tawsifurrahman/covid19-radiography-database) and the [project's results table](https://github.com/baloog/Chest_X-ray_Classsier_explainability_algo#results). The reported 94% accuracy refers to 4,234 validation images. The probability chart is illustrative. A red box indicates model activation, and the article retains the author's clinical validation caveat.

## Longitudinal thoracic article

[What Changed Between Two X-Rays?](projects/thoracic-progression.html#article) follows the four-class project. The existing homepage card and hero lead into the author's article on report mining, multilabel classification and progression over time. The article shares layout and chapter navigation with the earlier project. Its [page stylesheet](projects/thoracic-progression.css) and [page script](projects/thoracic-progression.js) handle the diagrams, responsive tables and examples. See [editing instructions](EDIT.md#editing-the-longitudinal-thoracic-article).

### Data and editorial notes

- The author's manuscript supplies the prose, tables, formulas, illustrative PyTorch example and workflow definitions. The closing editorial note concerned source verification, so it is recorded here separately from the public byline. The code illustrates the model setup. It was syntax-checked but was not run against clinical data or independently compared with each training script.
- The [repository README](https://github.com/baloog/Thorasic_longitudinal) supports the cohort sizes, report counts, split, progression totals and resolution metrics. The individual classification AUROCs come from the author's supplied evaluation. Their mean is 0.7944. The highest reported resolution F1-score is 0.404 for pleural effusion. These metrics address different tasks. The chatbot's `proj-thoracic` answer now uses those two values and links to the article.
- The [MIMIC-CXR dataset](https://physionet.org/content/mimic-cxr/) requires credentialed access. The page uses the existing project banner and the supplied illustrative and aggregate data. The examples run locally without requesting clinical records or running a model. The clinical validation disclaimer remains at the end of the article.
- The six diagrams use selectable text and connectors drawn with inline SVG. Native MathML renders the six display equations. No client-side Markdown, Mermaid or math library is needed.

### Checking the longitudinal article

1. Open the second visible project in both themes. Confirm the original banner and single switch remain in place. Choose a chapter from the contents list. On screens up to 920px, open the collapsed list first.
2. In [Scores over time](projects/thoracic-progression.html#time), use the slider to compare the hypothetical first study with studies 2 through 5. The respective differences should be −0.11, −0.29, −0.55 and −0.74. The separate [case study](projects/thoracic-progression.html#case) reports 0.915 to 0.239, a drop of 67.6 percentage points.
3. In [Progression](projects/thoracic-progression.html#trajectories), hide studies 2 and 3. Patients A and C have the same endpoints. Restore the middle visits to reveal the recurrence for Patient C.
4. With JavaScript disabled, confirm the full tables, article, diagrams and section anchors remain available. The optional slider and checkbox should be hidden.
5. Check the first article's opacity slider after changing the shared assets. Ask the portfolio chatbot “What changed between two X-rays?” and follow its article link.

The source comparison covered 17 tables with 346 cells, 69 workflow labels, the Python example, and the manuscript's headings and prose. Headless Chrome checks covered widths from 320 to 1440 pixels, both themes, the two comparisons, keyboard input, chapter links and the previous article. These are website and transcription checks. They do not independently validate the medical model.

## Unified thoracic benchmark

[Can a Chest X-Ray Model Detect Disease and Understand How It Changes Over Time?](projects/thoracic-unified.html#article) is the third visible project. The [README](https://github.com/baloog/Thorassic_Unified#readme) appears below the title. The [implementation table](projects/thoracic-unified.html#implementation) links to the Python files and recorded outputs. The article uses the shared theme switch, chapter menu, reading progress bar and copy controls. The manuscript, 25 tables, nine diagrams, eleven display equations and five Python examples remain visible without scripting.

### Interactive benchmark examples

| Example | What to verify |
| --- | --- |
| [Record counts](projects/thoracic-unified.html#project-lab) | The 18,547 predictions combine 4,233 reconstructed validation images for A, 5,856 records for B and 8,458 test records for C. Project B evaluates classification on a 624-image test subset. |
| [Confusion matrix](projects/thoracic-unified.html#matrix-lab) | Select Lung Opacity to see 173 errors out of 312 overall. Each bar uses the selected class as its denominator. |
| [Pneumonia trajectories](projects/thoracic-unified.html#trajectory-lab) | The direct change rule includes ±0.15. Selecting a single scan removes the second slider and the change calculation. |
| [Repeat scans](projects/thoracic-unified.html#patients-lab) | Excluding single scans leaves 1,330 patients. Sixteen cross the threshold. |
| [Endpoint averaging](projects/thoracic-unified.html#endpoint-lab) | Two studies at 0.80 and 0.60 yield a direct change of −0.20 and an averaged change of −0.10. With a third study, change the middle probability to see its effect on the endpoint. |
| [Finding ranks](projects/thoracic-unified.html#finding-lab) | Switching tasks preserves the selection. Atelectasis ranks fifth for classification AUROC and eighth for resolution F1. The two metrics answer different questions. |
| [Uncertain labels](projects/thoracic-unified.html#uncertainty-lab) | The example contrasts a missing follow-up with a zero. The historical count was 305 and the recomputation yielded 490. The original uncertainty-preserving labels are needed to reproduce the first count. |
| [Benchmark check](projects/thoracic-unified.html#check-lab) | The simulator accepts the exact tolerance boundary. Moving one unit beyond it fails. The recorded run stays at 52 passed, three unverified, zero failed and zero skipped. Some comparisons use preserved artifacts. |

These examples run locally on the page using aggregate table values and illustrative probabilities. They do not run the Python models, infer patient outcomes or regenerate the historical data. See the [editing guide](EDIT.md#editing-the-unified-thoracic-benchmark).

The built-in image generator produced [the banner](assets/banner/thoracic-unified.png). The scans and charts illustrate the project and contain no patient data or measured results. The final prompt was

> Create a wide 2:1 portfolio banner for a medical AI research project. Three sequential frontal chest X-rays show the same thorax over time, with subtle glowing cyan localization contours over changing lung regions. Weave in a fine layered neural network, a temporal progression graph, and small unlabeled diagnostic probability bars. Deep midnight blue, luminous cyan, crisp radiographic detail, restrained scientific editorial design. Keep the middle dark enough for a white title added later. Use fictional scans, no words, numbers, identifying marks, or logos.

## Longitudinal pneumonia progression

[When a Pneumonia Model’s Score Falls, Is the Patient Improving?](projects/pneumonia-longitudinal.html#article) is the fourth visible project. The homepage, chatbot and article label 98.66% as the best internal validation accuracy and 88.94% as accuracy on the 624-image test set. The article links to the [project analysis](https://github.com/baloog/pneumonia-longitudinal-xray-analysis/blob/main/Project%20Analysis.md) under the title, with links to the implementation, data and README at the end.

The [banner artwork](assets/banner/pneumonia-longitudinal.png) contains its own text and illustrative scans. This page places the formal project title under the poster to keep the lettering clear. The homepage uses the full poster aspect ratio. Its Projects section begins to appear when it enters the viewport, even when less than 12% of the tall grid fits onscreen. Other sections keep their previous reveal threshold.

### Exploring the pneumonia article

| Example | Expected behavior |
| --- | --- |
| [Opening scores](projects/pneumonia-longitudinal.html#scan-lab) | The fictional scores 0.94 and 0.72 give the same class. At 0.31 the label changes. A score alone cannot confirm recovery. |
| [Class balance](projects/pneumonia-longitudinal.html#mix-lab) | Combining 2,780 bacterial and 1,493 viral images produces 4,273 pneumonia labels. The 72.97% majority baseline applies to the full collection. |
| [Filename parsing](projects/pneumonia-longitudinal.html#filename-lab) | Changing the prefix updates the binary label. Changing scan order keeps the example group ID fixed. |
| [Training history](projects/pneumonia-longitudinal.html#history-lab) | The chart reads epochs 5 to 15 from the table. Validation accuracy at epoch 10 is 91.98%, with loss of 0.2967. |
| [Test errors](projects/pneumonia-longitudinal.html#error-lab) | Each tile counts a test image. There were 68 false positives and one false negative. Select the actual class to inspect the denominator. |
| [Trajectory rule](projects/pneumonia-longitudinal.html#trajectory-lab) | A change of exactly −0.15 or +0.15 qualifies as a change in trajectory. A single scan has no measurable change. |
| [Endpoint comparison](projects/pneumonia-longitudinal.html#sequence-lab) | Both sequences drop 0.60. Summing absolute changes across four scans gives 0.60 for A and 2.10 for B. |
| [Repeated scans](projects/pneumonia-longitudinal.html#group-lab) | The threshold was reached by 16 of 1,330 eligible groups overall and four of 80 in the test split. All grouping and ordering came from filenames. The dataset lacks verified progression labels. |
| [Activation filtering](projects/pneumonia-longitudinal.html#activation-lab) | A synthetic grid demonstrates thresholding, four-neighbor component labeling and area filtering. The default cutoff of 0.50 and minimum of 50 pixels retain two boxes. |
| [Scan viewer](projects/pneumonia-longitudinal.html#scan-viewer) | The four original [repository exports](https://github.com/baloog/pneumonia-longitudinal-xray-analysis/tree/main/outputs/vis/bboxes) are stored in [assets/images/pneumonia](assets/images/pneumonia). Group 3932811 shows scans 1 and 3. Group 5272604 shows scans 1 and 2. The green boxes describe model activation. They have no independent localization annotations. |

The examples run locally without loading the model or raw prediction dataset. With JavaScript disabled, both scan pairs, 23 tables, eight workflow diagrams, eleven equations, ten Python examples and one filename block remain in the article. See the [editing guide](EDIT.md#editing-the-pneumonia-progression-project).

## Heart disease article

[Can Machine Learning Predict Heart Disease?](projects/heart-disease.html#article) presents Vignesh Balaji Ravichandran's manuscript in 19 chapters. It has 12 tables, seven MathML equations, eight formatted Python examples and six diagrams drawn with HTML and CSS. The original project banner and shared theme switch remain above the article. The reading progress bar, chapter navigation and four shortcuts help readers return to individual examples. See [editing instructions](EDIT.md#editing-the-heart-disease-article).

### Interpreting the results

The manuscript describes binary classification using 13 features from 303 Cleveland records. It links to the [project repository](https://github.com/baloog/Heart_Disease_Prediction) and the [UCI dataset](https://archive.ics.uci.edu/dataset/45/heart+disease). The portfolio describes the separate Flask application. The examples run in the browser and neither collect patient measurements nor call a model.

- The [baseline comparison](projects/heart-disease.html#model-comparison) converts the author's reported accuracies to counts on the 61-record test split. Random Forest gives 54 correct (88.52%, ROC-AUC 0.9453) and XGBoost gives 53 correct (86.89%, ROC-AUC 0.9394). The dots illustrate totals. Their positions do not identify individual records or show which predictions the models agreed on.
- The [evaluation diagram](projects/heart-disease.html#split-demo) isolates a consequential detail. The search refitted the selected model on all 303 records before evaluation on 61 of those same records. The recorded 98.36% accuracy and 0.9957 ROC-AUC therefore cannot establish performance on unseen patients. The suggested split reserves 61 records before tuning and refits on 242. A new run is needed to measure its score.
- The forest, threshold and calibration experiments use illustrative values. The matrix recomputes accuracy, precision, recall and F1 at a chosen cutoff. A dash indicates a zero denominator. The gauge compares a hypothetical group score with its observed positive fraction. Agreement in a single group cannot establish calibration across all scores.

### Checking the heart disease article

1. On the fifth project card and in the chatbot, follow the heart disease links. Verify the GitHub destination, the dark mode switch, and the direct links to individual chapters. Check both desktop and phone widths.
2. Switch baselines, then select each feature filter. Expect 13 total, six numerical and seven categorical. In preprocessing, category 2 should highlight the vector 0, 0, 1, 0.
3. In [the forest](projects/heart-disease.html#ensemble), changing the first tree from 60% to 100% moves the mean from 55% to 65%. Reset restores the original values.
4. In [cross-validation](projects/heart-disease.html#folds), step through all five iterations. Each fold validates once. The 40 and 3,200 configuration presets produce 200 and 16,000 fits before refitting. Compare the two evaluation methods to see the overlap change from 61 to zero.
5. In [the threshold experiment](projects/heart-disease.html#threshold), a cutoff of 0.50 gives eight true negatives, two false positives, two false negatives and eight true positives. Select a cell to highlight the matching examples. At 1.00, precision is undefined. In [the gauge](projects/heart-disease.html#gauge), matching the observed count to the score removes the initial 20 percentage point gap.
6. Without JavaScript the text, diagrams, equations, tables and code remain available. Copy buttons appear where the Clipboard API is available. Long code lines scroll within the code blocks.

The checks covered manuscript transcription, Python syntax, local references, both themes, keyboard input, navigation, all 101 cutoff values and Chrome layouts from 320 to 1440 pixels. The reported model results come from the author. Website testing did not reproduce the training experiments or establish clinical validity.

## ICU survival project

[What Can the First 24 Hours in the ICU Tell Us About Patient Outcomes?](projects/icu-survival.html#article) is the sixth featured project, between Heart Disease Prediction and the 12-hour ICU study. Its header links to the [GitHub repository](https://github.com/baloog/Mimic_heart_disease_24hour_analysis), [README](https://github.com/baloog/Mimic_heart_disease_24hour_analysis#readme) and [research figures](https://github.com/baloog/Mimic_heart_disease_24hour_analysis/tree/main/outputs/figures). The [source table](projects/icu-survival.html#files-data) links to all 18 Python files. Ask the chatbot about patient survival or MIMIC-III to reach the article and its scoring example.

The analysis covers 61,532 ICU stays. Several stays can share a hospital admission and its mortality flag. K-Means assigned groups using first-day features. A separate rule assigned trajectory labels from four trend directions. The article describes retrospective associations and explains why an independently validated prediction target would be needed to estimate future outcomes.

### Checking the ICU article

| Interactive example | What to verify |
| --- | --- |
| [Mortality comparison](projects/icu-survival.html#outcomes-lab) | The trajectory groups span 9.95% to 13.65%, a gap of 3.70 percentage points. Switching to clusters shows 8.83% to 11.50% on the same scale. |
| [Heart rate trends](projects/icu-survival.html#trend-lab) | At hour zero, a single measurement has no slope. At hour 24, both hypothetical stays average 100 bpm. Their fitted slopes are −1.67 and +1.67 bpm per hour. |
| [Cluster comparisons](projects/icu-survival.html#cluster-lab) | Cluster 2 is 2.67 percentage points above Cluster 1, a 30.24% relative difference using the displayed rates. The other comparisons include the small 92-stay cluster. |
| [Trajectory rule](projects/icu-survival.html#score-lab) | Test two favorable, two unfavorable, three favorable and all missing. The published categories are Stable, Deteriorated, Improved and Stable, respectively. Only +2 changes label under the proposed symmetric rule. A zero score with all trends missing cannot establish physiological stability. |
| [Feature comparisons](projects/icu-survival.html#driver-lab) | Respiratory rate leads the frequency gaps at 55.56 percentage points. Mean blood pressure has the largest absolute regression coefficient. The target is derived from the same inputs. |

Five galleries cover [stay duration](projects/icu-survival.html#cohort-figures), [missing data](projects/icu-survival.html#missing-figures), [cluster selection](projects/icu-survival.html#selection-figures), [PCA projections for K=2 through K=8](projects/icu-survival.html#pca-figures) and [clusters by trajectory](projects/icu-survival.html#combined-figures). The [18 original aggregate PNGs](assets/images/icu) are local. No individual patient files or raw MIMIC-III tables are included.

With scripting disabled, the 26 tables, 19 equations, 15 Python listings, 10 workflow diagrams and all 18 figures remain available. See the [editing guide](EDIT.md#editing-the-icu-survival-project).

## 12-hour ICU survival study

The seventh project opens [Beyond Heart Disease Clustering — What 52,088 ICU Stays Taught Me About Machine Learning](projects/icu-survival-12h.html#article). The [previous study](projects/heart-cluster.html#article) used 297 Cleveland records. This study used 2,262,593 readings from the first 12 hours of ICU stays. K-Means selected three groups. The smallest held two stays, so the [outcome comparison](projects/icu-survival-12h.html#outcomes) focuses on the other two. The reported mortality proportions are per stay. The [validation audit](projects/icu-survival-12h.html#validation) explains why these findings cannot establish whether cluster membership improves prediction.

All [seven local figures](assets/images/icu-12h) match the original Git blob hashes in [the source revision](https://github.com/baloog/hear_cluster_mimic/tree/9fee9f9a85e477602cb7bcfb6aacbfa1ea9bfb12/output/png). The [hourly chart](projects/icu-survival-12h.html#figure-vitals) appears in the article. The homepage card and project cover share the [banner placeholder](assets/banner/icu-survival-12h.png). The article links to the [seven-page report](https://github.com/baloog/hear_cluster_mimic/blob/main/output/pdf/icu_vital_signs_and_clusters.pdf), the [dataset](https://physionet.org/content/mimiciii/1.4/) and [individual scripts](projects/icu-survival-12h.html#structure). The browser uses aggregate counts and hypothetical examples. It never loads patient records or trains any model. See the [editing guide](EDIT.md#editing-the-12-hour-icu-study).

### Checking the 12-hour ICU study

1. Check the card, title links, contents and theme switch on desktop and mobile. Open any figure and navigate all seven using the buttons or arrow keys. Verify the PNG and GitHub links, then close with Escape. With JavaScript disabled, the figures still open directly.
2. In the [trend example](projects/icu-survival-12h.html#trend-lab), a change of 40 bpm gives slopes of +3.33 and −3.33 bpm per hour. Set the change to zero and confirm both lines stay at 90 bpm. In the [interval example](projects/icu-survival-12h.html#interval-lab), increasing the gap from one minute to 60 minutes changes the slope from 1,200 to 20 bpm per hour.
3. Check all six [comparisons](projects/icu-survival-12h.html#compare-lab) against the tables. The mortality gap is 10.6 percentage points and the median ICU duration gap is 16 hours.
4. In the [audit example](projects/icu-survival-12h.html#audit-lab), 3,934 of 10,418 test stays share a patient with training and 1,063 share an admission. The 95 deaths by hour 12 are measured against 1,272 positive test stays. The checks can overlap.

Ask the chatbot about the first 12 hours or three vital signs to check `proj-icu-survival-12h`. Ask about the first 24 hours to check that `proj-icu-survival` still links to the separate study of 61,532 stays.

## Heart clustering project

The eighth project, between the 12-hour ICU study and Loneliness Prediction, opens [Can Machine Learning Discover Heart Disease Patterns Without Knowing Who Has Heart Disease?](projects/heart-cluster.html#article) The homepage card and `proj-heart-cluster` chatbot answer link to the study. The [repository](https://github.com/baloog/heart_cluster), [README](https://github.com/baloog/heart_cluster#readme) and [saved results](https://github.com/baloog/heart_cluster/tree/main/outputs) appear under the article title.

The [27 local images](assets/images/heart-cluster) match the Git blob hashes of the repository originals. The [K-Means diagram](https://github.com/baloog/heart_cluster/blob/main/docs/kmeans-overlap.png) shows how the same 297 records move between two and three clusters. It appears on the homepage, above the article and in the [profile comparison](projects/heart-cluster.html#overlap). Each of the 13 experiments has two [saved projections](https://github.com/baloog/heart_cluster/tree/main/outputs/figures), one PCA and one t-SNE.

The [experiment table](projects/heart-cluster.html#experiments-data) links each run to its plot pair. The [metrics file](https://github.com/baloog/heart_cluster/blob/main/outputs/metrics/clustering_metrics.csv) counts the sole DBSCAN label, −1, which denotes noise. The viewer reports zero clusters and 297 noise records. The [prediction comparison](projects/heart-cluster.html#classifier-lab) distinguishes fitting before the split from fitting on training records alone. The latter added one correct prediction out of 60 for each classifier while ROC-AUC fell slightly. The browser reads the reported values from the article tables. It does not retrain models or load patient files.

### Checking the heart clustering article

1. Open the eighth project card and confirm the complete overlap diagram is visible. Check the theme switch and contents links at phone and desktop widths. Ask the chatbot about “heart clustering” and follow its plot link.
2. [Compare the plots](projects/heart-cluster.html#projection-viewer) for K = 2 through 5 for K-Means, Gaussian mixtures and Ward clustering. Check DBSCAN hides K. Enlarge a plot and check the full-size PNG, GitHub source, Close and Escape. Reload a [direct link](projects/heart-cluster.html#plots-gmm_k4) and verify the method and K.
3. Compare raw and standardized distance, then select positive labels in the [profile chart](projects/heart-cluster.html#profile-lab). Check 72.4%, 53.2% and 24.8%. Dropping the [six-record example](projects/heart-cluster.html#small-group-lab) from five positives to four changes 83.33% to 66.67%. One categorical mismatch in the [radius example](projects/heart-cluster.html#radius-lab) has minimum distance 1.414.
4. Check both classifiers and all three setups against the article tables. Each grid should contain 60 marks. Disable JavaScript to confirm that all 27 figures and the full text remain accessible. See the [editing guide](EDIT.md#editing-the-heart-clustering-project).

## Loneliness prediction article

[Can Machine Learning Understand Loneliness Through Our Everyday Behavior?](projects/project4lonely.html#article) is the ninth visible project. It keeps the [original banner](assets/banner/project4lonely.png), existing page address and [GitHub repository](https://github.com/baloog/Loneliness_Prediction). The project card and the `proj-lonely` chatbot answer lead to this article.

### Reading the results

The [UCI dataset page](https://futurehealth.uci.edu/resources/dataset-loneliness-and-well-being-in-finnish-immigrants/) describes 39 study participants followed for 28 days. The author's baseline analysis uses one row for each of 33 people. The label indicates whether a UCLA score falls below 54 or reaches at least 54. This threshold belongs to this experiment. The reported scores are five-fold validation means, with XGBoost reaching 79.52% accuracy and 0.8556 ROC-AUC. The [project paper](https://github.com/baloog/Loneliness_Prediction/blob/main/outputs/reports/Predicting%20Loneliness.pdf), [model comparison](https://github.com/baloog/Loneliness_Prediction/blob/main/outputs/reports/model_comparison.csv) and [feature analysis](https://github.com/baloog/Loneliness_Prediction/blob/main/outputs/reports/top_features.csv) are linked from the article.

The later sections describe separate work on multiple outcomes, SHAP and daily ratings. The temporal regression experiment uses 856 observations from 38 people and predicts a continuous score. Keep these figures separate from the classifier results. The page runs interactive illustrations locally, collects no participant data and offers no personal assessment.

### Example checks

| Example | Expected behavior |
| --- | --- |
| [Splitting repeated observations](projects/project4lonely.html#split-lab) | Splitting days leaves all three fictional people in both sets. Grouping by person removes overlap. |
| [Sleep variability](projects/project4lonely.html#sleep-lab) | Both means stay at seven hours. Moving between the slider endpoints changes B’s sample standard deviation from 0 to 1.58 hours. |
| [Predictor counts](projects/project4lonely.html#feature-lab) | Switch between 30 smartphone and 318 wearable features, then 15 retained and 333 removed. Positions illustrate counts only. |
| [Five folds](projects/project4lonely.html#fold-lab) | Each of the 33 marks appears in validation once. One changed prediction shifts accuracy by 14.29 percentage points for seven people and 16.67 for six. |
| [Classifier results](projects/project4lonely.html#model-lab) | Check all five metrics against the table. Three models tie at 75% recall. ROC-AUC uses a zero-to-one scale. |
| [Feature rankings](projects/project4lonely.html#ranking-lab) | The largest absolute coefficient is −0.9042 for variation in previous-night readiness. The highest ANOVA F-score among the six shown is 19.7940 for minimum REM sleep score. |
| [Daily trajectories](projects/project4lonely.html#trend-lab) | The two lines cross on day four. Their seven-day means are both 6 and both sample standard deviations are 2.16. |
| [Temporal regression](projects/project4lonely.html#regression-lab) | Switching from MAE to R² shows the negative raw-sequence result. Engineered features reduce MAE from 5.0554 to 4.1213, with R² of 0.0809. |

### Layout and verification

The page shares the article theme, reading progress, chapter menu and copy controls. At narrow widths, wide tables show labeled rows and long feature names sit above their descriptions. Without JavaScript, readers still have the full narrative, tables, seven workflow diagrams, MathML expressions and Python examples.

Check the homepage card, chatbot, back links, both themes, keyboard controls and viewport widths from 320 to 1440 pixels. The content checks compare the article against the supplied manuscript. The Python examples were syntax-checked. These checks do not retrain the models or independently reproduce their scores. See the [editing guide](EDIT.md#editing-the-loneliness-prediction-article) for details.

## Temporal prediction article

[Does the Way We Experience Loneliness Matter as Much as How Often We Feel It?](projects/ucla-temporal.html#article) is the tenth visible project, immediately after the [loneliness classification study](projects/project4lonely.html#article). Its homepage card and article share [the existing banner](assets/banner/ucla-temporal.png). The title links to the [repository](https://github.com/baloog/Loneliness_UCLA_temporal). The [source section](projects/ucla-temporal.html#source) links to daily aggregation, matrix construction, feature extraction, all three regressors and the reported results.

The article estimates one continuous UCLA score for each of 38 participants using 856 daily ratings. Each position represents a recorded observation. A sequence can span gaps in calendar time. The study uses shuffled five-fold validation with one row per participant. Forecasting a future assessment would require a defined cutoff before the assessment.

### Exploring the temporal study

| Example | What to check |
| --- | --- |
| [Equal averages](projects/ucla-temporal.html#pattern-lab) | All three fictional patterns average 5. Alternating separates four elevated observations into four runs. “Edit this sequence” opens the feature editor with the selected pattern. |
| [Sequence coverage](projects/ucla-temporal.html#coverage-lab) | The five recorded counts come from the article. P1 fills 23 positions and P3 fills all 35. Unfilled positions describe sequence completeness. |
| [Validation](projects/ucla-temporal.html#fold-lab) | Three folds hold out eight participants and two hold out seven. The marks illustrate counts without exposing the participant assignments. |
| [Observation masks](projects/ucla-temporal.html#mask-lab) | The demonstration uses eight fictional positions. With five observations the three added values equal 5 and their mask entries remain zero. The full experiment combines 35 values with 35 indicators. |
| [Predictor editor](projects/ucla-temporal.html#feature-lab) | Edit twelve fictional ratings in three groups of four. All 17 example values update. The threshold is strictly above 5. The editor uses population standard deviations. |
| [Model comparison](projects/ucla-temporal.html#model-lab) | Compare MAE, RMSE, R² and input count. The raw sequence model has negative R², so its bar extends left of zero. |
| [Individual errors](projects/ucla-temporal.html#individual-lab) | The behavioral model has smaller absolute errors for 25 of 38 participants versus raw sequences and 23 of 38 versus masked sequences. The marks show grouped counts only. |

The behavioral configuration reduced MAE from 5.0554 to 4.1213 points (18.48%). Its R² of 0.0809 and maximum absolute error of 10.94 points show the limits of these estimates. Input representation, model complexity and regularization changed together. The comparison cannot isolate the effect of feature engineering.

The examples run in the browser without storing ratings, retrieving participant records or training a model. Without JavaScript the article retains 23 sections, 22 tables, 13 displayed equations, five workflow diagrams and 11 Python examples. The shared template handles navigation, reading progress, code copying and the theme switch. See the [editing guide](EDIT.md#editing-the-temporal-prediction-article).

## LLM time series benchmark article

[Can Language Models Understand Time Series? I Built a Benchmark to Find Out](projects/llm-time-series.html#article) is the eleventh visible project. The banner and page address are unchanged. The link below the title opens the [Project Understanding Report](https://github.com/baloog/llm_timeseries_forecaster/blob/main/llm_timeseries_benchmark/PROJECT_UNDERSTANDING_REPORT.md). The homepage and article link to the [benchmark directory](https://github.com/baloog/llm_timeseries_forecaster/tree/main/llm_timeseries_benchmark). The footer also links to [experimental outputs](https://github.com/baloog/llm_timeseries_forecaster/tree/main/llm_timeseries_benchmark/outputs).

### Reading the results

The article compares a trained LSTM and Transformer with the Direct Query, Prompt Design and Tokenization algorithms. The latter three use offline rules. The project describes evaluation of pretrained generative models as future work. The website uses the author's saved numbers and local illustrations. It calls no model API.

Keep each run separate. The LSTM had the lowest MAE of 0.0239 in the individual synthetic forecasts. Direct Query led the separate aggregate run at 0.0286. In the dedicated architecture comparison, the Transformer achieved 100% classification accuracy while the LSTM produced a lower forecasting MAE. The electricity experiment used 1,383 windows of 50 observations with five features. Prompt Design led forecasting at 0.0599 MAE and LSTM led classification at 60.29% accuracy. Waveform identification and electricity demand classification have different targets.

### Interactive checks

| Example | What to verify |
| --- | --- |
| [Next observation](projects/llm-time-series.html#next-lab) | On the rising sequence, repeating the last value gives 10 and extending the change gives 12. On the second sequence the two projections are 0.54 and 0.40. |
| [Waveforms](projects/llm-time-series.html#wave-lab) | Select each of three shapes. At zero noise both traces coincide. The disturbance is fixed for repeatable comparisons. |
| [Sliding window](projects/llm-time-series.html#window-lab) | Shift the four input observations through four examples. The targets are 21, 24, 28 and 31. |
| [Tokens](projects/llm-time-series.html#token-lab) | Adjust the last value. The A to E bins change every 0.20, with both 0.81 and 0.99 in E. |
| [Forecast runs](projects/llm-time-series.html#runs-lab) | Compare MAE and RMSE for the individual, aggregate and electricity experiments. Each selection shows one experiment. |
| [Prompt strategies](projects/llm-time-series.html#prompt-lab) | For all three strategies the revisions increased MAE and lowered classification accuracy. |
| [Architecture comparison](projects/llm-time-series.html#architecture-lab) | The Transformer leads accuracy and F1. The LSTM leads MAE and RMSE. |
| [Classification](projects/llm-time-series.html#classes-lab) | LSTM and Tokenization tie on the synthetic test. LSTM leads the consumption task on all four metrics. |
| [SHAP and attention](projects/llm-time-series.html#lags-lab) | Check five SHAP ranks, led by t−48 at 0.0220. The three class attention peaks fall at positions 46, 47 and 46. Unmarked positions have no value supplied. |
| [Walk-forward validation](projects/llm-time-series.html#walk-lab) | The proposed training windows expand from 500 to 900 points. Each test period contains the next 100 observations. |

### Verification

The page includes 28 chapter links, 27 tables, 24 displayed MathML expressions, eight workflow diagrams, four Python examples and two sample prompts. The manuscript comparison checks the original prose, tables and examples in order. Browser checks cover the ten interactions, 76 scores across the comparison controls, navigation, both themes and widths from 320 to 1440 pixels. Without JavaScript, readers retain the article, report links, tables, diagrams, mathematics and examples. The Python excerpts were checked for syntax. The training experiments were not rerun. See the [editing guide](EDIT.md#editing-the-llm-time-series-benchmark-article).

## Context Budget Guide

The twelfth project opens [How Much Context Are You Wasting When You Talk to AI?](projects/context-budget-guide.html#article). The **Launch Live Website** text link on the portfolio card and the yellow button beneath the article title open [Context Budget Guide](https://context-calculator-webapp.vercel.app/) in a new tab. **Open the calculator** beneath the banner goes directly to the [live Tools section](https://context-calculator-webapp.vercel.app/#tools). The [guide directory](projects/context-budget-guide.html#tour) also links to each of the nine live sections. Ask the portfolio chatbot about the context calculator for both destinations and the article.

The portfolio article uses the existing light and dark themes. Its examples run in the browser. The estimator uses only the text in its input and has no prompt storage or network calls. Its estimate is an English word-count heuristic with a punctuation adjustment. The 4,000-token denominator is an illustration, independent of model or account limits.

### Checking the interactive article

| Section | What to try |
| --- | --- |
| [Context window](projects/context-budget-guide.html#window-lab) | Remove the earlier file, repeated log and resolved bug. The example drops from 2,880 tokens (72%) to 1,520 (38%). |
| [Local estimator](projects/context-budget-guide.html#token-lab) | The English example gives 11 tokens, JavaScript gives 9 and whitespace gives 0. Exactly 9 selected symbols in 20 words leaves the multiplier at 1. A tenth raises it to 1.22. |
| [Budget meter](projects/context-budget-guide.html#meter-lab) | Move to 6,000 tokens. The bar remains full and reports a 2,000-token excess. |
| [Playbook](projects/context-budget-guide.html#playbook) | Use the arrow keys, Home or End to choose Keep, Shrink, Move or Delete. With scripting disabled, all four sections remain readable. |
| [Daily briefing](projects/context-budget-guide.html#workflow) | Copy the template. If the browser denies clipboard access, the text is selected for manual copying. The [research example](projects/context-budget-guide.html#research) links to the related thoracic study. |
| [Readiness](projects/context-budget-guide.html#checklist) | Each item contributes 25 percentage points. Clearing an item reverses its contribution. |
| [Quiz](projects/context-budget-guide.html#quiz-lab) | Answer four practice questions, review the explanations and retry. Only the first choice counts for each question. |
| [Comparison preview](projects/context-budget-guide.html#compare-lab) | The hypothetical change from 2,400 tokens to 900 is a 62.5% reduction. This article previews a proposed feature of the standalone guide. No actual usage or costs are measured. |

The [source section](projects/context-budget-guide.html#source) links to the [repository](https://github.com/baloog/Context_Calculator_Webapp), README and three implementation files. See [Editing Context Budget Guide](EDIT.md#editing-context-budget-guide) for maintenance notes.

## TimeLess article

[I Built an AI App That Tells Me to Put My Phone Down](projects/unhack.html#article) is the thirteenth visible project. The homepage, chatbot and article identify the screen-time coach as TimeLess. The article retains the [original banner](assets/banner/unhack.png), the existing URL and the [hackathon repository](https://github.com/baloog/timeless_unhhackapp). See the [editing guide](EDIT.md#editing-the-timeless-article).

### What the examples show

The author’s manuscript supplies the 23 chapters, 15 tables, six Dart excerpts, live timer equation, seven workflows and reminder messages. The diagrams use selectable HTML text, and the equation uses MathML. The article shares the other project pages’ typography and palettes. TimeLess and Heart Disease also share a reading progress bar, mobile chapter menu and code-copy buttons.

The website illustrates the prototype using the manuscript’s sample data. It does not monitor devices, store activity, request notification access or send usage information to an external service. The phone app supports manually saving completed sessions to Supabase. Reliable continuous background tracking, predictive alerts and a controlled effectiveness study are future work.

| Example | What to check |
| --- | --- |
| [Daily limit](projects/unhack.html#coach) | Set the timer to 10, 21 and 30 minutes. A 30-minute allowance triggers an early reminder at 70% and a stronger one at 100%. Turn off the limit to keep tracking without alerts. |
| [Session replay](projects/unhack.html#replay) | At 9:50 AM, Instagram has 12 completed minutes and eight active minutes for a live total of 20. At a switch, the replay shows the outgoing app immediately before its session closes. |
| [Duplicate alerts](projects/unhack.html#alert-demo) | Step through the checks around 21 and 30 minutes. Only the first check at each threshold sends a reminder. The middle jump skips the quiet interval. |
| [Voice preview](projects/unhack.html#listen) | The [early reminder](assets/audio/timeless-near.wav) and [limit reminder](assets/audio/timeless-over.wav) were generated offline with Microsoft Zira. The app uses ElevenLabs. The clips play only on request and starting one pauses the other. |
| [Weekly chart](projects/unhack.html#weekly) | Switch between hours and percentage shares. The five example apps total 26 hours. Instagram’s 9 hours and 15 minutes account for 35.6%. |
| [Visit frequency](projects/unhack.html#visit-demo) | Four visits average 30 minutes each. Forty visits average three minutes each. Both examples total two hours. |
| [Weekly savings](projects/unhack.html#savings) | Saving 20 minutes each day frees 2 hours and 20 minutes across a week. The illustrative Instagram total falls to 6 hours and 55 minutes. |

### Checking the TimeLess article

Open the homepage project card, ask the chatbot about TimeLess, and test the GitHub link. Check both themes, chapter links, keyboard navigation, the code buttons and narrow layouts. With scripts disabled, the prose, tables, diagrams, Dart examples and equation remain readable. The audio players still work, and the script-powered controls stay hidden.

The source check compares the manuscript’s prose, table cells and Dart excerpts with the page. Browser tests cover the examples, including browser playback of both local clips and switching between them. They do not compile the Flutter app or measure behavioral outcomes.

## NutriQuest

[What If Eating Healthy Was a Video Game?](projects/nutriquest.html#article) is the fourteenth project, between TimeLess and Talk Mail. The card and article share the [existing banner](assets/banner/nutriquest.png). The [README](https://github.com/baloog/npq#readme) appears below the title. The footer links to the standalone implementation, player progression code and mini-game. The chatbot entry `proj-nutriquest` links directly to the story and [player dashboard](projects/nutriquest.html#play).

The 26 chapters include 20 Python examples, 16 tables, 14 display equations in MathML and 12 workflow diagrams. The article uses the shared reading progress bar, chapter navigation, theme switch and code controls. With JavaScript disabled the manuscript remains readable and the interactive figures stay hidden.

### Playing the browser examples

- Start at the [dashboard](projects/nutriquest.html#play). The [character editor](projects/nutriquest.html#avatar-lab) draws an SVG portrait from five skin tones, nine hairstyles and six outfits. The dashboard, meal tracker and challenge share the same player.
- In the [meal tracker](projects/nutriquest.html#meal-lab), preview a food, record it or undo the last entry. Logging the sample apple, banana and yogurt together earns 130 XP. A new player reaches level 2 with 30 XP left over. The [feedback example](projects/nutriquest.html#advice-lab) shows which game conditions are active and lets readers cycle through eligible messages.
- The [30-second challenge](projects/nutriquest.html#arcade) uses three cards per hand. Each hand offers both a reward and a penalty. Click, tap or press 1, 2 or 3 while the game has focus. Use Pause or Escape to stop the clock. Leaving the tab or scrolling the game out of view pauses it automatically. Resume continues the same round.
- The challenge awards 10 points below 200 game calories and deducts 5 otherwise. It uses the five article records plus salmon, pizza and chocolate from [temp.py](https://github.com/baloog/npq/blob/main/temp.py). These values demonstrate a scoring rule and have no dietary meaning. The demo uses the author’s proposed zero-XP minimum at the end of a round. A negative score cannot take XP from the player.
- Inspect the [JSON snapshot](projects/nutriquest.html#save-lab), save a copy, change the player and restore it. Restoring clears the active round and recomputes totals from the saved profile. The browser holds the profile and snapshot in memory only. Reloading clears both. The Python game has its own file-based save system.
- The [frame budget](projects/nutriquest.html#frame-lab), [level calculator](projects/nutriquest.html#level-lab) and [score comparison](projects/nutriquest.html#score-lab) run independently of the player. A score of −5 shows the difference between Python floor division (−3 XP) and the proposed minimum (0 XP).

### Checking NutriQuest

Test the card and chatbot links, both themes and the compact chapter menu. Check the example meal against the totals in the article. Try 15 rewarded selections and four penalties in a timed round to confirm a score of 130 and a 65 XP award. Check replay, snapshot restore and a fresh reload. See [Editing NutriQuest](EDIT.md#editing-nutriquest) for the data sources and controls.

## Talk Mail article

[What If You Could Talk to Your Inbox?](projects/talk-mail.html#article) is the fifteenth project on the homepage. The card, chatbot and article point to the same project. The article keeps the [existing banner](assets/banner/talk-mail.png), [GitHub repository](https://github.com/baloog/mail_hack) and shared theme switch.

The manuscript describes a hackathon prototype that combines browser speech features with an Express backend, an AI service and localStorage. The portfolio runs its examples entirely in the browser using prepared text and local audio. It never requests microphone access, calls the prototype’s endpoints, signs into an inbox, sends mail or creates calendar events. Refreshing the article clears the practice drafts and demo Sent folder. The portfolio still remembers the reader’s theme preference.

### Layout and examples

The page uses the same reading column, contents menu, reading progress and code controls as TimeLess. Its 25 chapters include nine tables, eight code or prompt examples and ten diagrams. The diagrams use HTML and [shared styles](projects/project-article.css) in place of the pasted Mermaid styles. The [article stylesheet](projects/talk-mail.css) handles the conversation, inbox and meeting views. [Article JavaScript](projects/talk-mail.js) adds the following interactions.

| Example | What to check |
| --- | --- |
| [Opening messages](projects/talk-mail.html#idea) | Play Sarah’s email, the instruction and the prepared draft. Starting another clip pauses the first. |
| [Conversation](projects/talk-mail.html#listen) | Select any of the seven lines with a pointer or keyboard. The player jumps to that speaker and highlights the current line as playback continues. |
| [Practice inbox](projects/talk-mail.html#practice-inbox) | Edit the reply to Sarah, switch to the interview thread and return. Each thread keeps its draft. Test restoring the sample, saving to demo Sent, clearing the folder and refreshing. Empty replies cannot be saved. |
| [Conversation state](projects/talk-mail.html#state-demo) | Compare how “Yes” is interpreted during confirmation, dictation and meeting entry. |
| [Reply review](projects/talk-mail.html#reply-instruction) | Try both choices. Only B preserves the uncertainty about Friday. |
| [Meeting preview](projects/talk-mail.html#meeting-preview) | Inspect the JSON for both requests. Sarah’s relative date stays unresolved. John’s request specifies March 15, 2027 at 10 AM. |
| [Failure handling](projects/talk-mail.html#failure-demo) | Select each of the seven errors. Each message illustrates a possible recovery action. |

### Audio and verification

The four WAV files in [assets/audio](assets/audio) were synthesized offline with Microsoft Zira and David using the article’s text. The conversation uses separate voices for the assistant and user. Playback starts on request. If a static host cannot seek within the audio file, selecting a line loads a seekable copy of the same conversation clip in memory. No third-party audio service is needed.

Check the card and chatbot links, the shared theme preference, narrow screens, chapter navigation, audio playback and the interactions above. Without JavaScript the full text, transcript, diagrams, tables, code and native audio controls remain available. See the [editing guide](EDIT.md#editing-the-talk-mail-article) for the links between source text and examples. These checks cover the portfolio page only. The original application and its backend run separately.

## Project theme switch

[Shared JavaScript](script.js) adds one `.project-tools` element immediately after `#project-main > .hero` on all 21 detail pages, including the archived TB classifier and five other pages without homepage cards. [Shared CSS](style.css) places the **Dark mode** switch at the upper right inside the space above the next heading. It also keeps banner text readable against the existing dark overlay in light mode. The hero image files and positioning rules are unchanged.

The homepage button and project switches use the same `applyTheme()` function. A checked project switch means dark mode is active. The homepage retains its previous icon and button behavior. The `theme` preference is shared by pages on the same origin. The script restores it on load and browser history restoration, listens for changes in other tabs and allows a local choice if browser storage is unavailable.

### Checking the article and theme switch

Run `python -m http.server 8000 --bind 127.0.0.1` from the portfolio root and open [the local homepage](http://127.0.0.1:8000/index.html). Serving the files together gives them a shared origin for storage.

1. Open the first project. Confirm the original banner appears, followed by one right-aligned switch and the article title and byline.
2. Use Tab and Space to change the theme. Open another project, refresh it and return to the homepage. Check that the choice persists. Open the same site in a second tab and switch themes again.
3. Jump to Results and Grad-CAM from the contents list. Check the highlighted link, equations and tables. The four dataset counts sum to 21,165, the validation counts sum to 4,234 and the illustrative probabilities sum to 100%.
4. In Figure 1, use Home, End and the arrow keys on the range control. Confirm only the overlay changes and the displayed percentage follows the slider.
5. Check phone and desktop widths in both themes. Look for clipped text, horizontal page scrolling and unreadable figure labels. Long Python lines scroll inside their own code blocks.

Headless Chrome checks covered all 15 project switches, navigation, keyboard interaction, saved and blocked storage, cross-tab updates and article widths from 320 to 1440 pixels. Separate checks confirmed the original banner markup and image hashes, local links, section IDs and Python example syntax. These checks cover the website. They do not reproduce model training or establish clinical validity.
