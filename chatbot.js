/*
  chatbot.js
  Static, API-less FAQ chatbot. All content lives in the FAQ array below —
  no network requests, no keys, no server. Keyword-matched against typed
  input, or answered directly when a suggested-question chip is clicked.

  `verified: false` marks answers with placeholder metrics/claims that were
  drafted ahead of the real project write-ups and must be swapped for real
  numbers before this is treated as accurate. Flagged loudly in the console
  on load so it can't ship silently.
*/

(function () {
  // Shared terms score equally so the time window or study details decide the match.
  var icuKeywords = ['icu', 'icu project', 'icu survival', 'icu admission', 'patient survival', 'icu outcomes', 'icu mortality', 'mimic-iii icu', 'mimic-iii', 'mimic iii', 'k-means', 'k means', 'kmeans', 'mortality'];
  var FAQ = [
    {
      id: 'about',
      label: 'Who is Vignesh?',
      keywords: ['who', 'about', 'yourself', 'background', 'introduce'],
      answer:
        "I'm originally from India and studied computer science at Quinnipiac University (4.0 GPA). I have 8+ years of combined experience building mobile and web apps, developing data pipelines, analyzing voice data, and researching AI for medical imaging. <a href=\"#about\">Read the full summary &rarr;</a>",
      related: ['education', 'experience'],
      verified: true
    },
    {
      id: 'education',
      label: "What's your education?",
      keywords: ['education', 'degree', 'university', 'school', 'study', 'gpa'],
      answer:
        "M.S. in Computer Science at Quinnipiac University (Aug 2024 – May 2026, 4.0/4.0 GPA) and a B.E. in Computer Science from SCSVMV University (Aug 2016 – May 2020, 8.6/9.0 GPA). <a href=\"#education\">See the education timeline &rarr;</a>",
      related: ['experience', 'skills'],
      verified: true
    },
    {
      id: 'experience',
      label: 'Tell me about your experience',
      keywords: ['experience', 'work', 'job', 'career', 'roles', 'company', 'how many years', 'how long', 'internship', 'research assistant', 'ai research', 'goaira', 'amazon', 'ijona', 'wordpress developer', 'wordpress intern', 'infogro', 'big data', 'etl', 'apache spark', 'pyspark', 'hadoop', 'hiveql', 'airflow', 'sqoop', 'green technologies', 'android developer', 'android application developer'],
      answer:
        "I have 8 years and 10 months of combined experience across seven roles. I started as an Android Application Developer at Green Technologies. As a Big Data Developer at Infogro Technologies, I optimized SQL queries and built ETL pipelines with Spark and Hive. At Ijona, I went from WordPress intern to developer. I then analyzed voice data at Amazon, built full-stack applications at Goaira, and volunteered as an AI Research Assistant at Quinnipiac University. <a href=\"#experience\">See dates and durations for each role &rarr;</a>",
      related: ['projects', 'skills'],
      verified: true
    },

    /* ---------------- individual projects (checked before the general
       'projects' entry below, so specific questions win keyword ties) ---------------- */
    {
      id: 'proj-chestxray',
      label: 'Chest X-ray classifier — how, and what accuracy?',
      keywords: ['chest x-ray', 'chest xray', 'covid classifier', 'lung opacity', 'x-ray pipeline'],
      answer:
        "The chest X-ray pipeline fine-tunes a ResNet18 on 4 classes — COVID-19, Normal, Lung Opacity, Viral Pneumonia — after multiplying each image by its lung segmentation mask, so the model can't cheat off scanner artifacts or background instead of the lungs. Trained 15 epochs (Adam, 1e-4, batch 16). On a held-out 20% split (4,234 images) it hit <strong>94% overall accuracy</strong>; Lung Opacity was the hardest class since it visually overlaps COVID and pneumonia. Grad-CAM overlays show what the model is actually attending to. <a href=\"projects/chest-xray-pipeline.html\">Full project page &rarr;</a>",
      related: ['proj-thoracic', 'proj-heart'],
      verified: true
    },
    /* Archived with the TB classifier card in index.html.
    {
      id: 'proj-tb',
      label: 'TB classifier — how, and what accuracy?',
      keywords: ['tuberculosis', 'tb classifier', 'tb vs normal', 'tb detection'],
      answer:
        "A binary ResNet-based classifier separating tuberculosis from normal chest X-rays, with the same lung-masking and Grad-CAM approach as the 4-class pipeline so the prediction stays auditable rather than a black box. An early full-image pass overfit to non-lung regions in the scan; re-running it with masked inputs brought validation accuracy to roughly 95%. <a href=\"projects/tb-normal-classifier.html\">Full project page &rarr;</a>",
      related: ['proj-chestxray', 'proj-thoracic'],
      verified: false
    },
    */
    {
      id: 'proj-thoracic',
      label: 'How well did the model track changes between X-rays?',
      keywords: ['thoracic progression', 'longitudinal', 'disease progression', 'mimic-cxr', 'mimic cxr', 'changes between x-rays', 'what changed between two x-rays'],
      answer:
        "I trained ResNet-18 to identify eight findings in chest X-rays. It achieved a <strong>test macro AUROC of 0.7944</strong>. Tracking changes was harder. Across 2,201 test patients, the best F1-score for detecting when a finding resolved was <strong>0.404 for pleural effusion</strong>, using report labels as the reference. <a href=\"projects/thoracic-progression.html#article\">Read the project article &rarr;</a>",
      related: ['proj-thoracic-unified', 'proj-chestxray', 'proj-heart'],
      verified: true
    },
    {
      id: 'proj-thoracic-unified',
      label: 'What does the unified thoracic benchmark evaluate?',
      keywords: ['thorasic unified', 'thorasic_unified', 'unified thoracic', 'thoracic unified project', 'unified thoracic disease', 'resolution agreement', 'endpoint averaging', 'can a chest x-ray model detect disease', 'unified thoracic disease classification', 'thorassic_unified', 'thorassic unified', 'thoracic unified', 'thoracic benchmark', 'unified benchmark', 'progression benchmarking', 'beyond disease detection', 'unified deep learning framework', 'radiology report agreement', '55 benchmark checks', '18,547 prediction records'],
      answer:
        "I compared three chest X-ray projects using 18,547 prediction records. The eight-finding model achieved a macro AUROC of 0.7944 for detection. When I checked whether changes agreed with report-derived improvement, mean resolution F1 was 0.2263. <a href=\"projects/thoracic-unified.html#article\">Read the article &rarr;</a>, <a href=\"projects/thoracic-unified.html#endpoint-lab\">try the progression rule &rarr;</a> or <a href=\"https://github.com/baloog/Thorassic_Unified#readme\">open the README &rarr;</a>",
      related: ['proj-thoracic', 'proj-pneumonia', 'proj-chestxray'],
      verified: true
    },
    {
      id: 'proj-pneumonia',
      label: 'How did you track pneumonia progression?',
      keywords: ['pneumonia', 'pneumonia model', 'pneumonia score', 'pneumonia analysis', 'pneumonia grad-cam', 'pneumonia x-ray', 'longitudinanl pneumonia', '88.94%', 'pneumonia progression', 'longitudinal pneumonia', 'pneumonia-longitudinal-xray-analysis', 'pneumonia project', 'pneumonia classifier', 'pneumonia tracking', 'beyond single-scan diagnosis', '98.66%'],
      answer:
        "I used ResNet-18 to score 5,856 chest X-rays. Accuracy peaked at 98.66% on validation and reached 88.94% on the separate test set. I grouped scans by filename and compared first and last scores. The dataset lacked verified follow-up labels to confirm recovery. <a href=\"projects/pneumonia-longitudinal.html#article\">Read the article &rarr;</a> or <a href=\"projects/pneumonia-longitudinal.html#scan-viewer\">compare the Grad-CAM images &rarr;</a>",
      related: ['proj-thoracic', 'proj-thoracic-unified'],
      verified: true
    },
    {
      id: 'proj-heart',
      label: 'How did the heart disease models compare?',
      keywords: ['heart disease', 'cardiac', 'heart prediction', 'cleveland dataset', 'heart classifier'],
      answer:
        "I compared two binary classifiers on the Cleveland heart disease dataset and built a local Flask app. Random Forest reached <strong>88.52% accuracy</strong> and XGBoost reached <strong>86.89%</strong> on 61 test records. That’s one correct prediction apart. The tuned model’s 98.36% score included records used during fitting, so it can’t tell us how well the model generalizes. <a href=\"projects/heart-disease.html#article\">Explore the interactive case study &rarr;</a>",
      related: ['proj-icu-survival', 'proj-lonely', 'skills'],
      verified: true
    },
    {
      id: 'proj-icu-survival',
      label: 'How did you study survival in the first 24 hours of ICU admission?',
      keywords: icuKeywords.concat(['24 hour', '24-hour', '24h', 'first 24 hours', 'first 24h', '24-hour icu', '61,532', '61532', 'seven vital signs', 'predicting patient survival', 'icu trajectories', 'heart vital signs', 'cardiac vital signs', 'cardiac deterioration', 'cardiac icu', 'patient phenotypes', 'mimic_heart_disease_24hour_analysis']),
      answer:
        "I studied the first 24 hours of 61,532 MIMIC-III ICU stays. I used K-Means to group similar stays and a separate rule to label changes in four vital signs. Hospital mortality was 13.65% in the group labeled “improved” and 9.95% in the group labeled “deteriorated.” These labels describe early trends and cannot predict individual survival. <a href=\"projects/icu-survival.html#article\">Read the analysis &rarr;</a> or <a href=\"projects/icu-survival.html#score-lab\">try the scoring rule &rarr;</a>. See the <a href=\"https://github.com/baloog/Mimic_heart_disease_24hour_analysis#readme\">technical documentation</a>.",
      related: ['proj-icu-survival-12h', 'proj-heart-cluster', 'proj-heart', 'proj-pneumonia'],
      verified: true
    },
    {
      id: 'proj-icu-survival-12h',
      label: 'What did three vital signs reveal in the first 12 hours in the ICU?',
      keywords: icuKeywords.concat(['12 hour', '12-hour', '12h', 'first 12 hours', 'first 12h', '12-hour icu', 'clustering icu patients', 'icu patient clustering', 'early vital signs', 'survival patterns', 'three vital signs', '3 vital signs', 'two different survival stories', 'beyond heart disease clustering', '12-hour clustering', 'icu validation audit', 'patient overlap', '52,088', '52088', 'mean blood pressure', '19.2%', '8.6%', 'hear_cluster_mimic']),
      answer:
        "I tracked heart rate, respiratory rate and mean blood pressure over the first 12 hours of 52,088 ICU stays. K-Means found three clusters. One contained just two stays. In the two large clusters, observed hospital mortality was <strong>19.2% and 8.6%</strong>. Patients appeared in both training and test sets, so I couldn’t establish whether cluster membership improved prediction. <a href=\"projects/icu-survival-12h.html#article\">Read the study &rarr;</a> or <a href=\"projects/icu-survival-12h.html#validation\">explore the validation audit &rarr;</a>.",
      related: ['proj-icu-survival', 'proj-heart-cluster'],
      verified: true
    },
    {
      id: 'proj-heart-cluster',
      label: 'What did heart disease clustering reveal when you hid the diagnosis?',
      keywords: ['heart_cluster', 'discovering hidden', 'heart clustering', 'clustering plots', 'heart disease patterns', 'pca', 't-sne', 'tsne', 'ward clustering', 'heart cluster', 'heart disease cluster', 'heart disease groups', 'patient clustering', 'patient groups', 'hidden patient groups', 'hidden patterns in heart disease', 'hide the diagnosis', 'hid the diagnosis', 'heart disease prevalence', '13 clustering experiments', '297 patient', '47.6 percentage points', 'gaussian mixture', 'hierarchical clustering', 'dbscan'],
      answer:
        "I grouped 297 Cleveland records without using their diagnoses. When I revealed the labels, the three K-Means groups had positive rates of 72.4%, 53.2% and 24.8%. Fitting clusters on training data alone gave each classifier one more correct prediction out of 60, while ROC-AUC fell slightly. <a href=\"projects/heart-cluster.html#article\">Read the study &rarr;</a> or <a href=\"projects/heart-cluster.html#projection-viewer\">compare the original PCA and t-SNE plots &rarr;</a>. See the <a href=\"https://github.com/baloog/heart_cluster#readme\">technical documentation</a>.",
      related: ['proj-heart', 'proj-icu-survival'],
      verified: true
    },
    {
      id: 'proj-lonely',
      label: 'Loneliness prediction — how, and what accuracy?',
      keywords: ['loneliness', 'loneliness project', 'loneliness prediction', 'loneliness_prediction', 'loneliness model', 'project4lonely', 'ucla loneliness', 'oura ring'],
      answer:
        "Vignesh combined AWARE smartphone events and Oura Ring measurements from 33 participants to classify self-reported UCLA loneliness scores below 54 or at least 54. That cutoff was specific to the experiment. XGBoost led four models with <strong>79.52% mean accuracy and 0.8556 ROC-AUC</strong> in stratified five-fold cross-validation. <a href=\"projects/project4lonely.html#article\">Read the article &rarr;</a> or <a href=\"projects/project4lonely.html#model-lab\">compare all four models &rarr;</a>",
      related: ['proj-ucla-temporal', 'proj-heart'],
      verified: true
    },
    {
      id: 'proj-ucla-temporal',
      label: 'Can daily loneliness patterns predict UCLA scores?',
      keywords: ['temporal loneliness project', 'temporal prediction of ucla', 'temporal ucla', 'daily experiences of loneliness', 'daily loneliness', 'daily loneliness prediction', 'long-term loneliness', 'loneliness_ucla_temporal', 'ucla temporal', 'temporal loneliness', 'temporal prediction', 'temporal regression', 'loneliness regression', 'ucla score', 'ucla loneliness score', 'ucla loneliness scores', 'daily ema', 'ema observations', 'ema ratings', 'behavioral feature engineering', 'missingness mask', '18.48%'],
      answer:
        "I compared three XGBoost models using 856 daily observations from 38 participants. With 17 behavioral features, mean absolute error fell from 5.06 to 4.12 UCLA points. Errors were smaller for 25 of 38 participants, though the model explained only 8.09% of the variation in scores. <a href=\"projects/ucla-temporal.html#article\">Read the study &rarr;</a> or <a href=\"projects/ucla-temporal.html#model-lab\">compare the models &rarr;</a>",
      related: ['proj-lonely'],
      verified: true
    },
    {
      id: 'proj-llm-ts',
      label: 'LLM time-series benchmark — how, and what accuracy?',
      keywords: ['llm', 'llm time series', 'llm time-series', 'llm_timeseries', 'time series benchmark', 'time-series benchmark', 'time-series forecast', 'time series forecast', 'electricity demand', 'numerical tokenization'],
      answer:
        "Vignesh compared LSTM, a Transformer and three offline strategies inspired by language models. The benchmark did not test pretrained LLMs. LSTM and Tokenization both reached <strong>100% accuracy</strong> on the synthetic waveform test. On electricity data, LSTM led classification at <strong>60.29%</strong> and the Prompt Design heuristic had the lowest forecasting MAE at <strong>0.0599</strong>. <a href=\"projects/llm-time-series.html#article\">Read the benchmark &rarr;</a> or <a href=\"projects/llm-time-series.html#runs-lab\">compare forecasting runs &rarr;</a>",
      related: ['proj-context-budget', 'proj-chestxray', 'skills'],
      verified: false
    },
    {
      id: 'proj-context-budget',
      label: 'How does Context Budget Guide work?',
      keywords: ['context budget', 'context budget guide', 'context calculator', 'context_calculator_webapp', 'context window', 'context-window', 'token calculator', 'token estimator', 'token estimation', 'prompt optimization', 'prompt engineering', 'chatgpt and claude'],
      answer:
        "I built Context Budget Guide to help you decide what to keep in a prompt. <a href=\"https://context-calculator-webapp.vercel.app/\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>Launch the live website ↗</strong></a> or <a href=\"https://context-calculator-webapp.vercel.app/#tools\" target=\"_blank\" rel=\"noopener noreferrer\">try the token calculator ↗</a>. It estimates the size of the text you paste using word and punctuation counts. You can also <a href=\"projects/context-budget-guide.html#article\">read how I built it</a> or <a href=\"https://github.com/baloog/Context_Calculator_Webapp#readme\">see the technical documentation</a>.",
      related: ['proj-llm-ts', 'proj-talkmail'],
      verified: true
    },
    {
      id: 'proj-unhack',
      label: 'How does TimeLess help with screen time?',
      keywords: ['unhack', 'timeless', 'time monitor', 'time app', 'screen time app', 'screen-time coach', 'voice reminders'],
      answer:
        "I built TimeLess at a hackathon using Flutter and Kotlin. It checks the foreground app every three seconds while tracking is active. Users set their own limits and get reminders at <strong>70% and 100%</strong>. ElevenLabs voices the reminders, and Gemini interprets weekly reports. Completed sessions can be saved manually to Supabase. Reliable background tracking is still future work. <a href=\"projects/unhack.html#article\">Explore TimeLess &rarr;</a>",
      related: ['proj-talkmail', 'proj-nutriquest'],
      verified: true
    },
    {
      id: 'proj-nutriquest',
      label: 'How does NutriQuest teach nutrition?',
      keywords: ['nutriquest', 'nutri quest', 'nutriquest project', 'nutri quest project', 'npq', 'pygame', 'nutrition', 'meal tracking', 'meal tracker', 'game development'],
      answer:
        "I built NutriQuest in Python and Pygame. Players customize an avatar, log sample meals and earn XP through a 30-second challenge. Seven screens share one profile, and the desktop game saves progress in JSON. The scores are game mechanics. <a href=\"projects/nutriquest.html#article\">Read the story &rarr;</a> or <a href=\"projects/nutriquest.html#play\">try the interactive demo &rarr;</a>",
      related: ['proj-unhack', 'proj-talkmail'],
      verified: true
    },
    {
      id: 'proj-talkmail',
      label: 'Talk Mail — how does it work?',
      keywords: ['talk mail', 'talkmail', 'mail hack', 'mail_hack', 'voice email', 'voice-first email'],
      answer:
        "Talk Mail is Vignesh’s hackathon prototype for a voice-first inbox. The Web Speech API reads messages aloud and captures instructions. A Node.js and Express backend uses the OpenAI API to draft replies and extract meeting details. The prototype simulates incoming mail and saves messages and meetings in localStorage. <a href=\"projects/talk-mail.html#article\">Read the article &rarr;</a> or <a href=\"projects/talk-mail.html#practice-inbox\">try the practice inbox &rarr;</a>",
      related: ['proj-unhack', 'proj-nutriquest'],
      verified: true
    },
    {
      id: 'projects',
      label: 'What projects have you built?',
      keywords: ['project', 'projects', 'built', 'portfolio', 'work'],
      answer:
        "I’ve built fifteen featured projects. Ten focus on healthcare ML, covering chest X-ray classification, thoracic disease progression, unified thoracic benchmarking, pneumonia progression, heart disease prediction, separate 24-hour and 12-hour ICU survival studies, heart disease clustering, loneliness classification, and UCLA score prediction from daily ratings. The others include an LLM time-series benchmark, Context Budget Guide for estimating tokens and optimizing prompts, a screen-time coaching app, NutriQuest for nutrition education and meal tracking, and a voice-driven email tool. Ask me about any one by name or <a href=\"#projects\">browse them all &rarr;</a>",
      related: ['proj-chestxray', 'proj-lonely', 'skills'],
      verified: true
    },

    {
      id: 'skills',
      label: 'What are your technical skills?',
      keywords: ['skill', 'skills', 'stack', 'languages', 'tools', 'frameworks'],
      answer:
        "I use Python, PyTorch, and OpenCV for machine learning and medical imaging. My data engineering work includes SQL, Spark, Hive, and Airflow. I’ve also built Android apps in Java and web applications with WordPress, Flask, and REST APIs. <a href=\"#skills\">See the full skills breakdown &rarr;</a>",
      related: ['projects', 'experience'],
      verified: true
    },
    {
      id: 'contact',
      label: 'How can I reach you?',
      keywords: ['contact', 'email', 'reach', 'hire', 'linkedin', 'github', 'resume'],
      answer:
        "GitHub: <a href=\"https://github.com/baloog\" target=\"_blank\" rel=\"noopener\">github.com/baloog</a> &middot; LinkedIn: <a href=\"https://www.linkedin.com/in/vignesh-balaji-95830516b\" target=\"_blank\" rel=\"noopener\">linkedin.com/in/vignesh-balaji-95830516b</a> &middot; Email: <a href=\"mailto:vignesh1998balaji@gmail.com\">vignesh1998balaji@gmail.com</a> &middot; <a href=\"assets/resume/Vignesh_Balaji_Resume.pdf\" target=\"_blank\" rel=\"noopener\">Download the résumé</a>. <a href=\"#contact\">Open the contact section &rarr;</a>",
      related: ['about'],
      verified: true
    },
    {
      id: 'salary',
      label: 'What are your salary expectations?',
      keywords: ['salary', 'compensation', 'pay', 'rate', 'expected salary'],
      answer:
        "That's best discussed directly rather than guessed at here — email me at <a href=\"mailto:vignesh1998balaji@gmail.com\">vignesh1998balaji@gmail.com</a> and I'm happy to talk specifics.",
      related: ['contact'],
      verified: true
    },
    {
      id: 'visa',
      label: 'What is your visa / work authorization status?',
      keywords: ['visa', 'sponsorship', 'opt', 'cpt', 'sponsor', 'work authorization'],
      answer:
        "For exact work-authorization details, please email me directly at <a href=\"mailto:vignesh1998balaji@gmail.com\">vignesh1998balaji@gmail.com</a> — happy to answer there.",
      related: ['contact'],
      verified: true
    }
  ];

  var byId = {};
  FAQ.forEach(function (item) { byId[item.id] = item; });
  var STARTER = ['about', 'projects', 'experience', 'contact'];
  var GUIDED_QUESTIONS = ['projects', 'skills', 'experience', 'contact'];

  var unverified = FAQ.filter(function (item) { return item.verified === false; });
  if (unverified.length) {
    console.warn(
      '[chatbot] ' + unverified.length + ' FAQ answer(s) contain placeholder metrics/claims not yet verified against real project data: ' +
      unverified.map(function (i) { return i.id; }).join(', ') +
      '. Replace before treating this content as accurate.'
    );
  }

  function greetingReply(text) {
    // Treat "How's it going?" and "how’s it going" alike.
    var words = text.replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    if (/\b(?:how (?:are|r) (?:you|u)|hows it going|whats up|how do you do)\b/.test(words)) {
      return "I'm doing well, thanks! What would you like to know about Vignesh?";
    }
    if (/^(?:hi+|hello+|hey+|hiya|howdy|greetings|yo|good (?:morning|afternoon|evening))\b/.test(words) || text.startsWith('👋')) {
      return "Hi! Pick a question below or ask about a specific project, like “How does Talk Mail work?”";
    }
    return null;
  }

  function findAnswer(text) {
    // Score by matched-keyword length, not match count, so a specific phrase
    // like "chest x-ray" outweighs an incidental generic word like "about"
    // picked up from ordinary phrasing ("tell me about the chest x-ray project").
    var q = text.toLowerCase().replace(/\s+/g, ' ').trim();
    var best = null, bestScore = 0;
    FAQ.forEach(function (item) {
      var score = 0;
      item.keywords.forEach(function (kw) { if (q.indexOf(kw) !== -1) score += kw.length; });
      if (score > bestScore) { bestScore = score; best = item; }
    });
    // A greeting can introduce a specific question, e.g. "Hi, what are your skills?"
    if (best) return best;
    var reply = greetingReply(q);
    return reply ? { answer: reply, related: GUIDED_QUESTIONS } : null;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var launcher = document.createElement('button');
    launcher.className = 'faqbot-launcher';
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Open chat assistant');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
      '<span class="faqbot-launcher__dot"></span>';

    var panel = document.createElement('div');
    panel.className = 'faqbot-panel';
    panel.hidden = true;
    panel.innerHTML =
      '<div class="faqbot-head">' +
        '<strong class="faqbot-head__title">Ask about Vignesh</strong>' +
        '<button type="button" class="faqbot-close" aria-label="Close chat">&times;</button>' +
      '</div>' +
      '<div class="faqbot-thread" id="faqbotThread"></div>' +
      '<div class="faqbot-chips" id="faqbotChips"></div>' +
      '<form class="faqbot-composer" id="faqbotComposer">' +
        '<input type="text" id="faqbotInput" placeholder="Ask a question&hellip;" autocomplete="off" aria-label="Type a question" />' +
        '<button type="submit" aria-label="Send">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>' +
        '</button>' +
      '</form>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    var closeBtn = panel.querySelector('.faqbot-close');
    var thread = panel.querySelector('#faqbotThread');
    var chipsEl = panel.querySelector('#faqbotChips');
    var composer = panel.querySelector('#faqbotComposer');
    var input = panel.querySelector('#faqbotInput');
    var opened = false;

    function addBubble(content, from) {
      var b = document.createElement('div');
      b.className = 'faqbot-bubble faqbot-bubble--' + from;
      if (from === 'user') b.textContent = content;
      else b.innerHTML = content;
      thread.appendChild(b);
      thread.scrollTop = thread.scrollHeight;
    }

    function showChips(ids) {
      chipsEl.innerHTML = '';
      ids.forEach(function (id) {
        var item = byId[id];
        if (!item) return;
        var c = document.createElement('button');
        c.type = 'button';
        c.className = 'faqbot-chip';
        c.textContent = item.label;
        c.addEventListener('click', function () { ask(item.label, item); });
        chipsEl.appendChild(c);
      });
    }

    function ask(labelText, item) {
      addBubble(labelText, 'user');
      window.setTimeout(function () {
        if (item) {
          addBubble(item.answer, 'bot');
          showChips(item.related && item.related.length ? item.related : STARTER);
        } else {
          addBubble("I can help with Vignesh's projects, skills, work experience, or contact details. Try one of the questions below.", 'bot');
          showChips(GUIDED_QUESTIONS);
        }
      }, 280);
    }

    function openPanel() {
      if (opened) return;
      opened = true;
      panel.hidden = false;
      launcher.setAttribute('aria-expanded', 'true');
      if (thread.children.length === 0) {
        window.setTimeout(function () {
          addBubble("Hi! I'm Vignesh's portfolio assistant. What would you like to know about him?", 'bot');
          showChips(STARTER);
        }, 120);
      }
      input.focus();
    }
    function closePanel() {
      opened = false;
      panel.hidden = true;
      launcher.setAttribute('aria-expanded', 'false');
    }

    launcher.addEventListener('click', function () { opened ? closePanel() : openPanel(); });
    closeBtn.addEventListener('click', closePanel);

    composer.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = input.value.trim();
      if (!val) return;
      input.value = '';
      ask(val, findAnswer(val));
    });
  });
})();
