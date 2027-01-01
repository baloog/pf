# FULL_WEBSITE.md

## 1. Project overview

This repository contains a full personal portfolio website for Vignesh Balaji Ravichandran.
The design is cinematic, modern, and built using only HTML, CSS, and vanilla JavaScript.
The site is optimized for dark visual branding, premium motion, and clean readability.

## 2. Website purpose

The website serves as a professional portfolio for an AI and software engineering profile.
It highlights education, experience, projects, technical skills, achievements, community work,
and provides a resume download point with contact links.

## 3. Content source explanation

The portfolio draws on the author's resume and project write-ups.
It includes real experiences, academic history, project descriptions, skills, and volunteer contributions.
No external or fabricated resume data was added beyond the provided specification.

## 4. Full section breakdown

- Hero: Cinematic landing section with a portrait background, headline, intro, and CTA buttons.
- **About** presents three flip cards under **Professional summary**. Visitors can explore **Education & skills**, **Work experience**, and **My coding journey** in any order. Each card opens independently.
- Education: Academic timeline entries for Quinnipiac University and SCSVMV University.
- **Experience** opens with the volunteer AI Research Assistant role at Quinnipiac University (August 2024 – June 2026). The entry covers work with faculty on chest X-ray analysis, disease progression, and heart disease severity prediction. Roles at Goaira, Amazon, and Ijona follow. The Big Data Developer role at Infogro Technologies in Chennai (March 2018 – April 2020) covers SQL optimization, ETL pipelines, data warehousing, and distributed processing with Spark and Hadoop. The final entry, Android Application Developer at Green Technologies in Chennai (December 2016 – January 2018), covers Java development, production debugging, automated and device testing, APK releases, and documentation maintenance.
- [Projects](index.html#projects) opens with a rotating particle atom and two independently collapsible panels. **Research Domains & Specializations** groups 15 projects into four domains and ten specializations. **Project Explorer** supports keyword search and combined filters for research domain, technical method and project type.
- The original project cards follow in portfolio order. Their banners open dedicated pages in `projects/`. Glossary links take readers directly to the article text. See the [editing guide](projects/glossary/README.md).
- The first project opens [the explainable chest X-ray article](projects/chest-xray-pipeline.html#article). Its contents list links to the data, methods, validation results, Grad-CAM comparison, pipeline diagram and reflections.
- The second project opens [What Changed Between Two X-Rays?](projects/thoracic-progression.html#article). Readers can compare model scores from five studies and see how intermediate visits change the interpretation of a patient's history.
- The third project opens [the unified thoracic benchmark](projects/thoracic-unified.html#article). Inspect classification errors, compare progression rules and investigate how uncertain labels affect transition counts. The [article notes](DOCUMENTATION.md#unified-thoracic-benchmark) cover all eight interactive examples.
- The fourth project opens [When a Pneumonia Model’s Score Falls, Is the Patient Improving?](projects/pneumonia-longitudinal.html#article). Explore test errors, compare hypothetical score sequences and inspect four saved Grad-CAM images. The [article notes](DOCUMENTATION.md#longitudinal-pneumonia-progression) explain the data and limitations.
- The fifth project opens [Can Machine Learning Predict Heart Disease?](projects/heart-disease.html#article). Compare baseline models, change a decision threshold and explore why refitting on the full dataset affects the recorded score.
- The sixth project opens [What Can the First 24 Hours in the ICU Tell Us About Patient Outcomes?](projects/icu-survival.html#article). Explore the first-day [heart rate examples](projects/icu-survival.html#trend-lab), [trajectory rule](projects/icu-survival.html#score-lab) and [mortality comparisons](projects/icu-survival.html#outcomes-lab). The [article notes](DOCUMENTATION.md#icu-survival-project) cover the research figures and limitations.
- The seventh project opens [Beyond Heart Disease Clustering — What 52,088 ICU Stays Taught Me About Machine Learning](projects/icu-survival-12h.html#article). The article connects the earlier heart clustering experiment to 52,088 ICU stays. It includes seven original figures, four interactive examples and a [validation audit](projects/icu-survival-12h.html#validation). See the [editing guide](EDIT.md#editing-the-12-hour-icu-study).
- The eighth project opens [Can Machine Learning Discover Heart Disease Patterns Without Knowing Who Has Heart Disease?](projects/heart-cluster.html#article) Readers can [compare all 13 experiments](projects/heart-cluster.html#projection-viewer), enlarge the original figures and explore how a training-only split affects prediction. See the [editing guide](EDIT.md#editing-the-heart-clustering-project).
- The ninth project opens [Can Machine Learning Understand Loneliness Through Our Everyday Behavior?](projects/project4lonely.html#article). Compare four models, explore validation folds and trace daily ratings. The [article notes](DOCUMENTATION.md#loneliness-prediction-article) distinguish the original classification study from its follow-up experiments.
- The tenth project opens [Does the Way We Experience Loneliness Matter as Much as How Often We Feel It?](projects/ucla-temporal.html#article). Reorder fictional ratings, inspect all 17 predictors and compare three regression models. The [study notes](DOCUMENTATION.md#temporal-prediction-article) cover example data and interpretation.
- The eleventh project opens [LLM Time Series Benchmark](projects/llm-time-series.html#article). Change a waveform, move a training window, compare recorded experiments and inspect temporal explanations. The [article notes](DOCUMENTATION.md#llm-time-series-benchmark-article) cover the benchmark scope and scores.
- The twelfth project opens [Context Budget Guide](projects/context-budget-guide.html#article). Use **Launch Live Website** to [open the guide](https://context-calculator-webapp.vercel.app/) or jump to the [live calculator](https://context-calculator-webapp.vercel.app/#tools). The [article notes](DOCUMENTATION.md#context-budget-guide) cover the interactive examples.
- The thirteenth project opens [TimeLess](projects/unhack.html#article). Try the 30-minute limit, replay an hour of app usage and explore a 26-hour week. [Editing and testing notes](DOCUMENTATION.md#timeless-article) cover the local voice preview and the prototype’s limits.
- The fourteenth project opens [NutriQuest](projects/nutriquest.html#article), a Python and Pygame article with a [playable example](projects/nutriquest.html#play). A single temporary player connects character customization, meal tracking, a timed challenge and a JSON snapshot. See the [feature notes](DOCUMENTATION.md#nutriquest) and [editing guide](EDIT.md#editing-nutriquest).
- The fifteenth project opens [Talk Mail](projects/talk-mail.html#article). Listen to a sample conversation, edit a reply in the practice inbox and compare two meeting records. The [article notes](DOCUMENTATION.md#talk-mail-article) describe the offline audio and local examples.
- Each project has a **Dark mode** switch below the banner on the right. It shares the homepage preference. See [theme behavior](DOCUMENTATION.md#project-theme-switch).
- **Skills** covers languages, frameworks, web and mobile development, databases and data engineering, tools, and concepts.
- Certifications & Workshops: Included as part of achievement and community-related mentions.
- Leadership & Achievements: Awards, sports leadership, and recognition are presented in organized cards.
- Community Work & Volunteering: Meaningful outreach, coding support, and public assistance initiatives.
- Resume Section: Download resume call-to-action with a placeholder PDF path.
- Contact Section: GitHub, LinkedIn, and email links for professional outreach.

## 5. Folder structure

```
assets/
  images/
    profile.png
    COVID-95.png
    pneumonia/        # Paired Grad-CAM JPEGs for two groups
    icu/              # 18 aggregate charts from the MIMIC-III analysis
    icu-12h/          # seven aggregate figures from hear_cluster_mimic
    heart-cluster/    # 26 PCA and t-SNE plots and the K-Means overlap diagram
  resume/
    (placeholder path for Vignesh_Balaji_Resume.pdf)
  audio/
    timeless-near.wav
    timeless-over.wav
    talk-mail-inbox.wav
    talk-mail-instruction.wav
    talk-mail-draft.wav
    talk-mail-conversation.wav
  banner/
    chest-xray-pipeline.png
    tb-normal-classifier.png
    thoracic-progression.png
    thoracic-unified.png
    pneumonia-longitudinal.png
    heart-disease.png
    icu-survival.png
    icu-survival-12h.png  # shared card and article banner placeholder
    heart-cluster.png  # unused placeholder
    project4lonely.png
    ucla-temporal.png
    llm-time-series.png
    context-budget-guide.png
    unhack.png
    nutriquest.png
    talk-mail.png
projects/
  glossary/
    README.md           # editing guide and regression checks
    catalog.js          # research areas, project slugs and tags
    glossary.js         # tables, article links, search and filters
    glossary.css        # Projects section and dialog themes
    particle-atom.js    # Canvas animation and motion controls
  project-article.css
  project-article.js
  chest-xray-pipeline.html
  chest-xray-pipeline.css
  chest-xray-pipeline.js
  tb-normal-classifier.html
  thoracic-progression.html
  thoracic-progression.css
  thoracic-progression.js
  thoracic-unified.html
  thoracic-unified.css
  thoracic-unified.js
  pneumonia-longitudinal.html
  pneumonia-longitudinal.css
  pneumonia-longitudinal.js
  heart-disease.html
  heart-disease.css
  heart-disease.js
  icu-survival.html
  icu-survival.css
  icu-survival.js
  icu-survival-12h.html
  icu-survival-12h.css
  icu-survival-12h.js
  heart-cluster.html
  heart-cluster.css
  heart-cluster.js
  project4lonely.html
  project4lonely.css
  project4lonely.js
  ucla-temporal.html
  ucla-temporal.css
  ucla-temporal.js
  llm-time-series.html
  llm-time-series.css
  llm-time-series.js
  context-budget-guide.html
  context-budget-guide.css
  context-budget-guide.js
  unhack.html
  unhack.css
  unhack.js
  nutriquest.html
  nutriquest.css
  nutriquest.js
  talk-mail.html
  talk-mail.css
  talk-mail.js
index.html
style.css
script.js
FULL_WEBSITE.md
EDIT.md
```

## 6. HTML architecture

The page uses semantic structure for accessibility and maintainability:
- `<header>` and `<nav>` for the main navigation bar.
- `<main>` to contain all portfolio sections.
- `<section>` tags identify discrete content regions.
- `<article>` elements organize project and experience cards.
- Anchor links provide smooth internal navigation. Each About card uses a native `<button type="button">` with an illustrated front and a text back.

Each section is labeled with an `id` matching the navbar links.
This allows smooth scrolling and active navigation highlighting.

## 7. CSS architecture

The stylesheet uses a design system of CSS variables for colors, spacing, shadows,
and transitions.
Key layout tools include:
- Flexbox for hero alignment and button layout.
- CSS Grid for responsive section cards and timeline layouts.
- Utility classes for surface styling and reveal animation.
- Media queries to ensure responsive behavior on tablets and phones.

The homepage loads [glossary.css](projects/glossary/glossary.css) after the shared rules. It scopes the Projects section, disclosure rows and native dialog to the existing dark and light themes.

## 8. JavaScript architecture

The JavaScript is intentionally lightweight and beginner-friendly.
It handles:
- mobile navigation toggling
- smooth scrolling for internal anchors
- active navbar highlighting using IntersectionObserver
- reveal animations when sections enter the viewport
- mouse previews, click and tap toggles, and keyboard controls for the About cards
- hero image load error detection with console debugging
- a project catalog matched against active cards, with shareable collection links and a searchable dialog
- a Canvas atom with pause, visibility and reduced-motion controls

This architecture keeps the site interactive without relying on external dependencies.

## 9. Hero image system

The hero uses a real `<img>` element inside an absolutely positioned image layer.
This approach allows responsive control with `object-fit` and better handling of portrait photos.
The hero image is combined with:
- a dark overlay for readability
- a gradient overlay for cinematic depth
- centered content and CTA actions

If the hero image fails to load, the image is hidden gracefully.

## 10. Resume download system

The download buttons in the hero and resume sections point to:
`assets/resume/Vignesh_Balaji_Resume.pdf`.
This path is a placeholder and can be replaced with the actual PDF file.
If the file is missing, the button still appears, but the download will need a real file.

## 11. Color palette explanation

The shared dark palette uses black, white and muted lavender (`#B9A7D8`). Light mode uses warm ivory (`#FBF7F0`) and slate (`#2D3748`). Projects adds plum surfaces and lavender accents in dark mode, with mint and lavender gradients in light mode.

## 12. Responsive design explanation

The site is responsive across desktop, tablet, and mobile viewports.
The About cards share one row above `960px` and stack in one column at `960px` and below.
Other sections use breakpoints at 1100px, 900px, 680px, and 520px.
The project cards stack at 1100px. At 760px the glossary uses stacked groups. At 680px the atom sits below the section title.
Cards stack vertically on smaller screens, navigation becomes mobile-friendly,
and hero image behavior changes to preserve the subject.

## 13. Animation explanation

Animations are designed to be smooth and premium:
- fade-in reveal for each section
- floating scroll indicator animation
- button hover lift and highlight
- mobile menu transition

Reveal animations are triggered only once per section for a polished experience.

### Projects motion and navigation

The Projects section fades into place with a fixed anchor below the sticky header. Its cards retain their staggered entrance. The [atom](projects/glossary/particle-atom.js) draws three particle paths, moving electrons and a nucleus in a 9.6-second cycle. It pauses outside the viewport, in hidden tabs and while the project dialog is open.

### About card interaction

Hovering over a card reveals its paragraph with a 600 ms flip. Moving the mouse away restores the illustration. A click or tap toggles the visible side. Both faces reserve space in the same grid cell, so revealing a longer paragraph keeps the surrounding layout steady.

The outer button handles the initial scroll reveal. An inner layer rotates each time the visitor flips the card. The [implementation notes](DOCUMENTATION.md#about-flip-cards) explain how these animations work together.

## 14. Accessibility notes

Accessibility features include:
- semantic HTML structure
- visible skip link for keyboard navigation
- focus-visible hover outlines via browser default support
- aria labels for navigation and scroll cues
- smooth scrolling with anchor links

In About, Tab moves focus between the cards. A visible outline and a keyboard hint identify the focused card. Enter or Space flips it, and Escape brings back the front. Visitors who prefer reduced motion see the change immediately.

In Projects, Enter or Space activates the atom and the disclosure headings. Reduced motion starts the atom paused. The native dialog contains focus, announces the result count and closes with Escape.

## 15. GitHub workflow

To deploy using GitHub:
1. Push the repository to a GitHub repo.
2. In repo settings, enable GitHub Pages.
3. Select the branch and root directory.
4. GitHub Pages will publish the site at the provided URL.

Commit changes to `main` or a dedicated branch and push regularly.

## 16. Vercel deployment workflow

To deploy on Vercel:
1. Connect the GitHub repository to Vercel.
2. Choose the project and set the root folder.
3. Vercel auto-deploys on each push.
4. The site is available at the Vercel preview and production URLs.

Static HTML/CSS/JS sites require no build command.

## 17. Current website limitations

- The resume PDF is a placeholder path, not an actual file.
- Contact email is placeholder text and should be updated.
- There is no backend form or server-side processing.
- Search and filtering cover the featured project catalog. They run locally in the browser.

## 18. Future upgrade ideas

- Add an interactive contact form.
- Include performance optimizations and lazy-loaded assets.
- Convert to a component-based React app later.

## 19. Learning notes for beginners

This project demonstrates:
- how to build a polished portfolio with no frameworks
- how to use CSS Grid and Flexbox for layout
- how to keep animations subtle and responsive
- how to use IntersectionObserver for scroll-based behavior
- how to structure documentation and editable guides

## 20. Development log

- Built a cinematic hero section with a responsive portrait image.
- Added semantic sections for about, education, experience, projects, skills, achievements, community, resume, and contact.
- Implemented smooth navigation and section reveal animations.
- Created two documentation files to support future edits.
- Preserved a focused visual design with strong dark tones and subtle accents.
- Converted the three About paragraphs into [editable flip cards](EDIT.md#2-how-to-edit-the-about-section), preserving the original wording and support for both themes.
- Added the [chest X-ray blog and image comparison](EDIT.md#editing-the-chest-x-ray-article) and the shared project switch. [Implementation and testing notes](DOCUMENTATION.md#explainable-chest-x-ray-article) include the sources for both images.
- Added the [longitudinal research article](EDIT.md#editing-the-longitudinal-thoracic-article), two interactive study comparisons and six workflow diagrams. Both articles share reading styles and section navigation. The chatbot now reports separate classification and resolution metrics for this project.
- Added the [heart disease case study](EDIT.md#editing-the-heart-disease-article) with eight interactive examples. The homepage and chatbot use the manuscript’s binary classification results and explain the evaluation leakage.
- Added the [Talk Mail article](EDIT.md#editing-the-talk-mail-article) with a synchronized transcript, ten workflow diagrams and interactive examples. The project card and chatbot describe the simulated inbox.
- Added the [loneliness prediction article](EDIT.md#editing-the-loneliness-prediction-article), eight interactive examples, seven diagrams and links to the paper, feature rankings and comparison report.
- Added the [LLM time series benchmark article](EDIT.md#editing-the-llm-time-series-benchmark-article) with ten interactive examples, the technical report and links to the recorded outputs.
