# Portfolio Website — Context Summary for LLMs

## What this is
A static personal portfolio website for **Vignesh Balaji Ravichandran**, an AI/ML engineer. Single-page site (`index.html`) with cinematic dark theme + separate detail pages for each project. Pure HTML/CSS/vanilla JS — **no framework, no build step, no bundler, no dependencies**.

## Stack & how to run
- HTML5, CSS3 (custom properties / design tokens), vanilla JavaScript (no libraries).
- No package.json, no npm install needed. Just open `index.html` in a browser, or serve statically:
  `python -m http.server 8000`
- Deployment target: static hosting (GitHub Pages / Vercel, no build command).

## File structure
```
index.html          # homepage sections, including About card text and inline SVGs
style.css           # themes, responsive layouts, card flips and scroll animations
script.js           # navigation, theme switch, About interactions, scroll reveals,
                    #   active sections and hero typing effect
projects/            # 21 standalone detail pages, one per project (see below)
  glossary/               # homepage Projects experience
    README.md             # editing workflow and browser checks
    catalog.js            # domains, specializations, definitions and project tags
    glossary.js           # matches active cards, builds links and filters results
    glossary.css          # responsive disclosure rows, dialog and section themes
    particle-atom.js      # Canvas motion, visibility and pause controls
  project-article.css      # layout, study controls, responsive tables, code, MathML and workflow diagrams
  project-article.js       # chapter highlighting and optional reading tools
  chest-xray-pipeline.css  # first article's figures and responsive results table
  chest-xray-pipeline.js   # Grad-CAM overlay opacity
  thoracic-progression.css # workflow diagrams, model scores and history tables
  thoracic-progression.js  # study comparison, visit visibility and contents
  thoracic-unified.css     # unified benchmark banner, study controls and comparison charts
  thoracic-unified.js      # matrix, trajectories, classification ranks and benchmark checks
  pneumonia-longitudinal.css # poster layout, charts and paired scans
  pneumonia-longitudinal.js  # training history, prediction examples and activation filtering
  heart-disease.css        # interactive examples and diagrams using the shared theme
  heart-disease.js         # model comparison, feature exploration and evaluation experiments
  icu-survival.css         # full poster, aggregate figures and trend controls
  icu-survival.js          # mortality comparisons, slope calculation and trajectory scoring
  icu-survival-12h.css     # project banner, article tables and figure viewer
  icu-survival-12h.js      # 12-hour heart rate examples, cluster outcomes and split audit
  heart-cluster.css        # overlap diagram, paired plots and responsive comparisons
  heart-cluster.js         # figure viewer, distances, profiles, small groups and prediction
  project4lonely.css       # study figures and timeline plots
  project4lonely.js        # sleep variation, participant splits and model comparisons
  ucla-temporal.css        # sequence plots, observation grids and feature editor
  ucla-temporal.js         # temporal examples and comparisons of reported regression results
  llm-time-series.css      # signal plots, windows, token bins and forecast comparisons
  llm-time-series.js       # numerical examples, benchmark views and attribution positions
  context-budget-guide.css # full poster, launch strip and interactive article controls
  context-budget-guide.js  # local estimator, playbook, readiness, quiz and comparison
  unhack.css               # TimeLess charts, controls and Dart labels
  unhack.js                # timer, session replay, reminders and weekly report examples
  nutriquest.css           # player dashboard, avatar, food cards and level meters
  nutriquest.js            # shared player, meal tracker, timed challenge and JSON snapshot
  talk-mail.css            # email, spoken instructions, transcript and meeting previews
  talk-mail.js             # audio cues, practice inbox, conversation state and reply review
assets/
  audio/             # two TimeLess reminders and four Talk Mail audio examples
  images/            # profile.png (hero), header-logo.png, footer-gif.gif, COVID-95.png
    pneumonia/       # Four saved Grad-CAM JPEGs from two filename-derived groups
    icu/             # 18 aggregate research figures from the ICU analysis
    icu-12h/         # seven original report figures from the 12-hour ICU study
    heart-cluster/   # K-Means overlap diagram and 13 pairs of PCA and t-SNE plots
  banner/            # 16 banner files including the archived TB banner and the 12-hour ICU placeholder
  logos/             # company/tech/social logos (amazon, exela, ijona, compass,
                       #   github, linkedin, email, resume icons)
  resume/            # Vignesh_Balaji_Resume.pdf (real file, not a placeholder)
README.md            # effectively empty
DOCUMENTATION.md      # Day 1 log and later About implementation notes
FULL_WEBSITE.md       # site overview and development log, including About controls
EDIT.md               # ACTIVE how-to guide — practical editing instructions for
                       #   hero, sections, colors, theming, animations, deployment
```

## Site sections (in `index.html`, in order)
`home` (hero) → `about` → `education` → `experience` → `projects` → `skills` → `achievements` → `community` → `resume` → `contact`

- **About** uses three illustrated flip cards for education and skills, work experience, and the coding journey. Each paragraph lives in `.about-card__back`. The grid stacks at `960px` and below.
- **Education**: Quinnipiac University, SCSVMV University (timeline cards).
- **Experience** summarizes 8+ years across seven roles, including the volunteer AI Research Assistant position at Quinnipiac University, Goaira, Amazon, both Ijona roles, Big Data Developer at Infogro Technologies, and Android Application Developer at Green Technologies. Each date range ends with a duration that counts both the first and last months. Quinnipiac uses a placeholder image with a `QU` fallback. Infogro and Green Technologies use `IG` and `GT` text badges. The Compass Group entry remains commented out.
- **Skills** groups technical strengths into Languages, Frameworks & Libraries, Web & Mobile Development, Databases & Data Engineering, Tools, and Concepts.
- **Achievements**: Professional awards, Academic/technical awards, Sports & leadership.
- **Community**: Public health support, Student support, Social impact.
- **Contact**: GitHub, LinkedIn, Email, Resume download.

## Projects
The [homepage Projects section](index.html#projects) has a Canvas atom, two independent disclosures and fifteen cards with banners linked to detail pages. **Research Domains & Specializations** groups projects into four domains and ten specializations. **Project Explorer** offers keyword search and three combinable filters. Single matches link to an article. Collections open in a shared dialog.

Use the [production editing guide](projects/glossary/README.md) and [implementation notes](DOCUMENTATION.md#projects-glossary-and-particle-atom). Update the card and the matching catalog slug together. The homepage reads the code in `projects/glossary/`. Files in `previews/` are historical design references.

1. Chest X-ray Disease Identification and Classification → [full article](projects/chest-xray-pipeline.html#article) with a [Grad-CAM comparison](projects/chest-xray-pipeline.html#figure-1)
2. Longitudinal Thoracic Disease Progression Analysis → [full article](projects/thoracic-progression.html#article) with [study scores](projects/thoracic-progression.html#time) and [intermediate visits](projects/thoracic-progression.html#trajectories)
3. [Unified Thoracic Disease Classification and Longitudinal Progression Benchmarking](projects/thoracic-unified.html#article) with [endpoint averaging](projects/thoracic-unified.html#endpoint-lab), [agreement ranks](projects/thoracic-unified.html#finding-lab) and a [verification simulator](projects/thoracic-unified.html#check-lab).
4. [When a Pneumonia Model’s Score Falls, Is the Patient Improving?](projects/pneumonia-longitudinal.html#article) with [test errors](projects/pneumonia-longitudinal.html#error-lab), a [trajectory calculator](projects/pneumonia-longitudinal.html#trajectory-lab) and [paired Grad-CAM scans](projects/pneumonia-longitudinal.html#scan-viewer).
5. Heart Disease Prediction System → [full article](projects/heart-disease.html#article) with [leakage comparison](projects/heart-disease.html#split-demo) and [interactive confusion matrix](projects/heart-disease.html#threshold).
6. [What Can the First 24 Hours in the ICU Tell Us About Patient Outcomes?](projects/icu-survival.html#article) with [mortality comparisons](projects/icu-survival.html#outcomes-lab), [interactive scoring](projects/icu-survival.html#score-lab) and [research figures](projects/icu-survival.html#combined-figures).
7. [Beyond Heart Disease Clustering — What 52,088 ICU Stays Taught Me About Machine Learning](projects/icu-survival-12h.html#article) with [illustrative heart rates](projects/icu-survival-12h.html#trend-lab), [group comparisons](projects/icu-survival-12h.html#compare-lab), a [validation audit](projects/icu-survival-12h.html#validation) and the [seven-page report](https://github.com/baloog/hear_cluster_mimic/blob/main/output/pdf/icu_vital_signs_and_clusters.pdf).
8. [Discovering Hidden Patient Groups in Heart Disease Using Machine Learning](projects/heart-cluster.html#article) explores 297 Cleveland records. Readers can [compare all 13 experiments](projects/heart-cluster.html#projection-viewer) and [test how cluster IDs affected prediction](projects/heart-cluster.html#classifier-lab).
9. Loneliness_Prediction → [full article](projects/project4lonely.html#article) with [interactive validation folds](projects/project4lonely.html#fold-lab), [model results](projects/project4lonely.html#model-lab) and [daily trends](projects/project4lonely.html#trend-lab).
10. [Temporal Prediction of UCLA Loneliness Scores Using Machine Learning and Behavioral Feature Engineering](projects/ucla-temporal.html#article) includes [editable ratings](projects/ucla-temporal.html#feature-lab), [regression results](projects/ucla-temporal.html#model-lab) and [participant-level errors](projects/ucla-temporal.html#individual-lab).
11. LLM Time Series Benchmark → [full article](projects/llm-time-series.html#article) with [interactive signals](projects/llm-time-series.html#wave-lab), [forecast comparisons](projects/llm-time-series.html#runs-lab) and [temporal explanations](projects/llm-time-series.html#lags-lab).
12. [How Much Context Are You Wasting When You Talk to AI?](projects/context-budget-guide.html#article) with the [live guide](https://context-calculator-webapp.vercel.app/), [calculator](https://context-calculator-webapp.vercel.app/#tools), [practice quiz](projects/context-budget-guide.html#quiz-lab) and [technical documentation](https://github.com/baloog/Context_Calculator_Webapp#readme).
13. TimeLess social media time monitor (Unhhackathon) → [full article](projects/unhack.html#article) with a [reminder preview](projects/unhack.html#coach) and [weekly chart](projects/unhack.html#weekly).
14. [NutriQuest](projects/nutriquest.html#article) explains the Python and Pygame nutrition game. Readers can [customize a character](projects/nutriquest.html#avatar-lab), log sample meals, play a [30-second challenge](projects/nutriquest.html#arcade) and inspect their temporary profile.
15. Mail_Hack / Talk Mail → [full article](projects/talk-mail.html#article) with a [playable conversation](projects/talk-mail.html#listen), [practice inbox](projects/talk-mail.html#practice-inbox) and [meeting preview](projects/talk-mail.html#meeting-preview).

The TB vs Normal Chest X-ray Classifier is archived. Its card and chatbot entry are commented out. The detail page (`tb-normal-classifier.html`) and banner remain in place.

**5 additional project pages exist in `projects/` but are NOT linked from the homepage yet** (no banner image, no card): `chest-xray.html`, `drone-emergency.html`, `face-recognition.html`, `library-booking.html`, `notice-board.html`. These look like in-progress/orphaned pages — worth checking with the user before assuming they should be wired up or removed.

## Design system (current, from `style.css` `:root`)
The default theme uses high-contrast purple and violet.
- `--bg: #000000`, `--surface: #060206`, `--text: #FFFFFF`, `--text-muted: #B9A7D8`
- `--accent-red: #3B0066`, `--accent-blue: #8A00FF` (naming is legacy; both are now violet-family)
- Border/shadow/glow all use `rgba(138, 0, 255, ...)`
- Also supports a **light mode** via a `body.light-mode` class (see EDIT.md "Light/Dark Mode Editing Guide")
- Gradient-based button system with primary/secondary/tertiary/outline/ghost variants defined as CSS custom properties

## JS behavior (`script.js`)
- Mobile nav toggle (hamburger, `aria-expanded`)
- The navbar button and the Dark mode switch below every project banner share the `theme` preference. [Implementation and browser checks](DOCUMENTATION.md#project-theme-switch) cover saved preferences and blocked storage.
- Smooth-scroll navigation for in-page anchor links
- Each `#about .about-card` tracks its visible side with `aria-expanded`. Mouse entry opens it, mouse exit closes it, native clicks toggle it, and Escape closes it. Keep the scroll reveal on the button and the 600 ms flip on `.about-card__inner`.
- `IntersectionObserver` for active-nav-link highlighting while scrolling
- `IntersectionObserver`-driven reveal animations for cards/timeline items, staggered by index, with special handling for timeline left/right slide and a contact-section glow effect
- Hero title fade-in + a typewriter effect on the hero copy
- Hero image load/error detection with console logging and graceful hide-on-failure

## Documentation files — which to trust
- **`EDIT.md`** is the live, maintained how-to guide (colors, sections, animations, theming, deployment). Trust this for "how do I change X" questions.
- For the first project, see the [article editing guide](EDIT.md#editing-the-chest-x-ray-article) and [source images and results](DOCUMENTATION.md#figure-1-and-reported-results).
- For the second project, see the [longitudinal article editing guide](EDIT.md#editing-the-longitudinal-thoracic-article) and [source and testing notes](DOCUMENTATION.md#longitudinal-thoracic-article).
- For the third project, see [Editing the unified thoracic benchmark](EDIT.md#editing-the-unified-thoracic-benchmark).
- For the fourth project, see [Editing the pneumonia progression project](EDIT.md#editing-the-pneumonia-progression-project).
- For the fifth project, see the [heart disease editing guide](EDIT.md#editing-the-heart-disease-article) and [results and testing notes](DOCUMENTATION.md#heart-disease-article).
- For the sixth project, see [Editing the ICU survival project](EDIT.md#editing-the-icu-survival-project).
- For the seventh project, see [Editing the 12-hour ICU study](EDIT.md#editing-the-12-hour-icu-study).
- For the eighth project, see [Editing the heart clustering project](EDIT.md#editing-the-heart-clustering-project).
- For the ninth project, see the [loneliness prediction editing guide](EDIT.md#editing-the-loneliness-prediction-article) and [example checks](DOCUMENTATION.md#loneliness-prediction-article).
- For the tenth project, see the [temporal prediction editing guide](EDIT.md#editing-the-temporal-prediction-article).
- For the eleventh project, see the [benchmark editing guide](EDIT.md#editing-the-llm-time-series-benchmark-article) and [example checks](DOCUMENTATION.md#llm-time-series-benchmark-article).
- For the twelfth project, see [Editing Context Budget Guide](EDIT.md#editing-context-budget-guide).
- For the thirteenth project, see the [TimeLess editing guide](EDIT.md#editing-the-timeless-article) and [example checks](DOCUMENTATION.md#timeless-article).
- For the fourteenth project, see [Editing NutriQuest](EDIT.md#editing-nutriquest).
- For the fifteenth project, see the [Talk Mail editing guide](EDIT.md#editing-the-talk-mail-article) and [example checks](DOCUMENTATION.md#talk-mail-article).
- For About, use the [editing guide](EDIT.md#2-how-to-edit-the-about-section), [interaction overview](FULL_WEBSITE.md#about-card-interaction), and [implementation notes](DOCUMENTATION.md#about-flip-cards). Older sections of the development logs still describe earlier palettes, file lists, and limitations.
- [README.md](README.md) links to the local homepage and maintenance guides.

## Known inconsistencies / open items
- 5 orphaned project pages not linked on the homepage (listed above).
- Legacy CSS variable names (`--accent-red`, `--accent-blue`) no longer match their actual violet/purple values — cosmetic naming debt, not a bug.
- The Day 1 notes in `DOCUMENTATION.md` describe the early prototype. Use the current section guides when changing production files.

## Git history (most recent first)
```
863b602 Projects fix: link
f0b8607 header_image,footervideo
6c4f56f new projects,fonts and bug fix
2c53ac8 ripple animation,exp add,new sections
7a1eba7 slide animation and calig logo
0148b4f dark palette-color update futuristic
7d26bd3 darkmode_edit
15ed9a7 final0site
56e1f16 website
ed9d578 first commit
```
Trajectory: started as a plain site → dark mode → the current futuristic/purple palette → animations (ripple, slide) and new sections/experience entries → new projects/fonts → header logo + footer video/gif → most recent commit fixed a project link.
