# Project glossary handoff

**Integrated into the [homepage Projects section](../index.html#projects).** This folder preserves the standalone design references. For future changes, use the [production editing guide](../projects/glossary/README.md) and the active files in `projects/glossary/`.

| Preview title | Subtitle |
| --- | --- |
| **Research Domains & Specializations** | Explore 15 projects across 4 research domains and 10 academic specializations. |
| **Project Explorer** | Discover projects by research domain, technical method, and project type using interactive filters. |

Open the [interactive preview](project-glossary.html) to try both sections or see the [collapsed view](project-glossary.png). With Live Server running on port 5500, use [the local preview](http://127.0.0.1:5500/previews/project-glossary.html). The `#all` link opens the full project list directly.

## Design and behavior to preserve

- Use a professional, academic tone. Keep the two tables, the black and purple theme, warm light mode, rounded panels, and mobile layout.
- Both sections start collapsed to save space. Each heading independently toggles its contents in place. The existing right-hand chevrons turn upward when expanded. The request for different arrow icons was withdrawn.
- The first section shows linked counts, numbered research domains, and academic specializations. **View all projects** opens the full list.
- The second section offers three combinable filters for research domain, technical method, and project type. **Open filters** opens the search and filter dialog.
- A single match opens the project article directly. Multiple matches open a list of relevant projects. Keep search, filter reset, optional definitions, keyboard navigation, and shareable links.

## Current project map

The preview groups **15 projects across 4 research domains and 10 specializations**. Short labels below identify the projects in each group.

| Research domain | Specialization | Projects |
| --- | --- | --- |
| Medical Imaging & Computer Vision | Image Classification & Explainability | Explainable Chest X-Ray Classification |
| Medical Imaging & Computer Vision | Longitudinal Imaging | Tracking Thoracic Disease Across Visits, Pneumonia Progression on Repeat X-Rays |
| Medical Imaging & Computer Vision | Comparative Model Evaluation | Unified Thoracic Disease Benchmark |
| Clinical Data Science | Clinical Prediction | Heart Disease Prediction System |
| Clinical Data Science | Patient Phenotyping | Heart Disease Clustering Without Diagnosis Labels |
| Clinical Data Science | Critical Care & Patient Outcomes | ICU Patient Clustering · First 12 Hours, ICU Vital Sign Trends · First 24 Hours |
| Behavioral Analytics & Forecasting | Digital Phenotyping & Mental Health | Loneliness Classification From Phones & Wearables, Predicting UCLA Loneliness Scores From Daily Ratings |
| Behavioral Analytics & Forecasting | Time-Series Modeling & Forecasting | LLM Time Series Benchmark |
| Applied AI & Software Engineering | Human–AI Interaction | Context Budget Guide, Talk Mail |
| Applied AI & Software Engineering | Behavior Change & Gamification | TimeLess, NutriQuest |

## Production reference

The homepage uses the [atom design](particle-atom.html) with text-only disclosure headings, right-side chevrons and the site theme switch. The [dark GIF](projects-section-atom-dark.gif) and [light GIF](projects-section-atom-light.gif) show the approved motion. The production canvas draws it in JavaScript.

The standalone preview uses its own snapshot of the data. Make catalog changes in [catalog.js](../projects/glossary/catalog.js) and check them against the published cards. Production resolves article paths from the homepage banner links.
