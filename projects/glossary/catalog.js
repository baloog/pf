// One entry per published article. Slugs match the banner links in index.html.
// Keep the domain order independent of the order of the homepage cards.
const projectCatalog = (() => {
  const deep = 'Deep Learning', supervised = 'Supervised Learning', unsupervised = 'Unsupervised Learning',
    explain = 'Explainable AI', series = 'Time-Series Analysis', gen = 'Generative AI',
    voice = 'Speech Processing', prompts = 'Prompt Engineering', game = 'Gamification';
  const study = 'Research Study', bench = 'Experimental Benchmark', web = 'Web Application',
    mobile = 'Mobile Application', hack = 'Hackathon Prototype';
  const project = (slug, title, methods, types, terms) => ({ slug, title, methods, types, terms });
  const area = (name, definition, projects) => ({ name, definition, projects });
  const domains = [
    {
      name: 'Medical Imaging & Computer Vision',
      areas: [
        area('Image Classification & Explainability', 'A model assigns a label to a scan. A heatmap shows which regions influenced that choice.', [
          project('chest-xray-pipeline', 'Explainable Chest X-Ray Classification', [deep,supervised,explain], [study], 'chest x-ray disease identification segmentation lung masking grad-cam resnet pytorch python opencv')
        ]),
        area('Longitudinal Imaging', 'Comparing scans taken at different visits helps researchers study how findings change over time.', [
          project('thoracic-progression', 'Tracking Thoracic Disease Across Visits', [deep,supervised,explain], [study], 'chest x-rays progression eight findings reports nlp mimic-cxr resnet pytorch python grad-cam'),
          project('pneumonia-longitudinal', 'Pneumonia Progression on Repeat X-Rays', [deep,supervised,explain], [study], 'chest x-ray grad-cam pneumonia progression probability resnet 5856 5,856 pytorch python')
        ]),
        area('Comparative Model Evaluation', 'A shared benchmark compares how well models detect disease and track changes across exams.', [
          project('thoracic-unified', 'Unified Thoracic Disease Benchmark', [deep,supervised], [bench], 'chest x-ray classification longitudinal progression mimic-cxr python pytorch resnet radiology reports 18,547')
        ])
      ]
    },
    {
      name: 'Clinical Data Science',
      areas: [
        area('Clinical Prediction', 'Models learn from records with known diagnoses and are evaluated on separate patient records.', [
          project('heart-disease', 'Heart Disease Prediction System', [supervised], [study,web], 'cleveland uci python flask scikit-learn random forest xgboost data leakage classification')
        ]),
        area('Patient Phenotyping', 'Patients are grouped by shared clinical traits. The study then compares diagnoses across those groups.', [
          project('heart-cluster', 'Heart Disease Clustering Without Diagnosis Labels', [unsupervised,supervised], [study], 'hidden patient groups cleveland heart disease clustering python k-means dbscan pca t-sne gaussian mixture hierarchical 297 random forest logistic regression')
        ]),
        area('Critical Care & Patient Outcomes', 'These studies compare patterns in early vital signs with observed mortality across groups of ICU stays.', [
          project('icu-survival-12h', 'ICU Patient Clustering · First 12 Hours', [unsupervised,supervised,series], [study], 'early vital signs clustering icu patients survival patterns three vital signs mimic-iii k-means 52,088 52088 python 12h logistic regression random forest'),
          project('icu-survival', 'ICU Vital Sign Trends · First 24 Hours', [unsupervised,series], [study], 'predicting patient survival seven vital signs heart mimic-iii k-means 61,532 61532 python 24h deterioration trajectories')
        ])
      ]
    },
    {
      name: 'Behavioral Analytics & Forecasting',
      areas: [
        area('Digital Phenotyping & Mental Health', 'Smartphone activity, wearable measurements and daily ratings offer different ways to study loneliness.', [
          project('project4lonely', 'Loneliness Classification From Phones & Wearables', [supervised,explain], [study], 'loneliness prediction ucla oura ring sleep smartphone python xgboost shap multimodal'),
          project('ucla-temporal', 'Predicting UCLA Loneliness Scores From Daily Ratings', [supervised,series], [study], 'temporal prediction behavioral feature engineering self reports ema xgboost regression python')
        ]),
        area('Time-Series Modeling & Forecasting', 'A time series records observations in order. Models can classify a sequence or estimate what comes next.', [
          project('llm-time-series', 'LLM Time Series Benchmark', [deep,supervised,series,explain], [bench], 'python pytorch lstm transformer language model inspired electricity forecasting weather shap attention')
        ])
      ]
    },
    {
      name: 'Applied AI & Software Engineering',
      areas: [
        area('Human–AI Interaction', 'These tools help people work with AI through written prompts and spoken instructions.', [
          project('context-budget-guide', 'Context Budget Guide · Token Calculator', [prompts], [web], 'ai context window optimization platform html css javascript vercel chatgpt claude'),
          project('talk-mail', 'Talk Mail · Voice Email Assistant', [voice,gen,prompts], [web,hack], 'mail hack node.js javascript web speech api openai email meetings express full stack')
        ]),
        area('Behavior Change & Gamification', 'Feedback, reminders and game rewards help people reflect on habits or practice new skills.', [
          project('unhack', 'TimeLess · Screen-Time Coach', [gen,voice], [mobile,hack], 'social media time monitor android flutter kotlin supabase gemini elevenlabs voice reminders'),
          project('nutriquest', 'NutriQuest · Nutrition Game & Meal Tracker', [game], ['Game'], 'python pygame gamified nutrition education meal tracking software development')
        ])
      ]
    }
  ];

  return {
    domains,
    methods: [deep, supervised, unsupervised, explain, series, gen, voice, prompts, game],
    types: [study, bench, web, mobile, 'Game', hack]
  };
})();
