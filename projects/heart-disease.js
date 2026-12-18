// The case study runs locally. The experiments illustrate concepts without collecting patient data.
(() => {
  const article = document.querySelector('.heart-story');
  const get = selector => article.querySelector(selector);
  const all = selector => Array.from(article.querySelectorAll(selector));
  const number = value => value.toLocaleString('en-US');

  function choices(group, onChange) {
    const buttons = Array.from(group.querySelectorAll('button'));
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        onChange(index);
      });
    });
    group.hidden = false;
    onChange(buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true'));
  }

  // Derive aggregate counts from the two reported baseline accuracies.
  const models = all('#boosting tbody tr');
  const sampleSize = 61;
  const dots = Array.from({ length: sampleSize }, () => document.createElement('i'));
  get('.record-grid').append(...dots);
  choices(get('[data-group="models"]'), index => {
    const [name, accuracy, auc] = Array.from(models[index].cells, cell => cell.textContent);
    const correct = Math.round(parseFloat(accuracy) * sampleSize / 100);
    get('.model-score strong').textContent = accuracy;
    get('.model-score small').textContent = name + ' · ROC-AUC ' + auc;
    get('.record-legend span:first-child').textContent = correct + ' correct';
    get('.record-legend span:last-child').textContent = (sampleSize - correct) + ' incorrect';
    dots.forEach((dot, i) => dot.classList.toggle('miss', i >= correct));
  });

  const features = all('.feature-table tbody tr');
  choices(get('[data-group="features"]'), index => {
    const type = ['', 'Numerical', 'Categorical'][index];
    features.forEach(row => { row.hidden = !!type && row.cells[2].textContent !== type; });
  });

  const category = get('#category');
  const vectors = all('.encoding-table tbody tr');
  function showVector() {
    vectors.forEach((row, i) => row.classList.toggle('selected', i === category.selectedIndex));
    const values = Array.from(vectors[category.selectedIndex].cells).slice(1);
    get('#vector').replaceChildren(...values.map(cell => {
      const bit = document.createElement('b');
      bit.textContent = cell.textContent;
      if (cell.textContent === '1') bit.className = 'active';
      return bit;
    }));
  }
  category.addEventListener('change', showVector);
  get('.encoding').hidden = false;
  showVector();

  const trees = all('.tree-input input');
  function averageTrees() {
    let total = 0;
    trees.forEach(input => {
      total += input.valueAsNumber;
      input.previousElementSibling.textContent = input.value + '%';
      input.setAttribute('aria-valuetext', input.value + '%');
    });
    get('.tree-result').textContent = (total / trees.length) + '%';
  }
  all('#ensemble [hidden]').forEach(el => { el.hidden = false; });
  trees.forEach(input => input.addEventListener('input', averageTrees));
  get('#ensemble button').addEventListener('click', () => {
    trees.forEach(input => { input.value = input.defaultValue; });
    averageTrees();
  });
  averageTrees();

  const configs = get('#configs');
  const schedule = all('.fold-table tbody tr');
  function countFits() {
    get('output[for="configs"]').textContent = number(configs.valueAsNumber);
    get('.fit-total strong').textContent = number(configs.valueAsNumber * schedule.length);
  }
  configs.addEventListener('input', countFits);
  all('.presets button').forEach(button => {
    button.addEventListener('click', () => {
      configs.value = button.dataset.value;
      countFits();
    });
  });
  let fold = 0;
  function showFold(index) {
    fold = (index + schedule.length) % schedule.length;
    get('#fold-title').textContent = 'Iteration ' + (fold + 1) + ' of ' + schedule.length;
    schedule.forEach((row, i) => row.classList.toggle('selected', i === fold));
    get('.fold-strip').replaceChildren(...schedule.map((row, i) => {
      const item = document.createElement('div');
      item.textContent = 'Fold ' + (i + 1);
      const role = document.createElement('b');
      role.textContent = schedule[fold].cells[i + 1].textContent;
      item.append(role);
      if (i === fold) item.className = 'validate';
      return item;
    }));
  }
  all('.fold-actions button').forEach((button, i) => {
    button.addEventListener('click', () => showFold(fold + (i === 0 ? -1 : 1)));
  });
  get('#folds').hidden = false;
  showFold(0);
  countFits();

  const split = get('.split-display');
  const originalCaption = get('.split-caption').textContent;
  choices(get('[data-group="split"]'), index => {
    const heldOut = index === 1;
    split.classList.toggle('held-out', heldOut);
    get('.split-row span').textContent = heldOut ? 'Refit (242)' : 'Refit (303)';
    get('.split-row i').textContent = heldOut ? 'Held out' : '61';
    get('.split-display strong').textContent = heldOut ? '0 of 61' : '61 of 61';
    get('.split-caption').textContent = heldOut
      ? 'Reserve 61 records first. Fit preprocessing, search and refit on the other 242. A new evaluation would be needed to report an independent score.'
      : originalCaption;
  });
  get('#split-demo').hidden = false;

  // Fixed synthetic examples [score in hundredths, observed label].
  const examples = [
    [3, 0], [8, 0], [12, 0], [17, 0], [22, 1], [27, 0], [31, 0], [36, 1], [41, 0], [47, 0],
    [52, 1], [57, 0], [62, 1], [67, 1], [72, 0], [77, 1], [82, 1], [87, 1], [92, 1], [97, 1]
  ];
  const cutoff = get('#cutoff');
  const cells = all('.matrix button');
  const metrics = all('.metric-row dd');
  const explanations = [
    'Correctly predicted absence.',
    'Predicted presence when the actual label was absent.',
    'Predicted absence when the actual label was present.',
    'Correctly predicted presence.'
  ];
  const markers = examples.map(([score, actual]) => {
    const dot = document.createElement('i');
    dot.style.left = score + '%';
    dot.className = actual ? 'positive' : 'negative';
    get('.score-strip').append(dot);
    return dot;
  });
  let selectedCell;
  function percentage(value, total) {
    return total ? +(100 * value / total).toFixed(1) + '%' : '—';
  }
  function showThreshold() {
    const threshold = cutoff.valueAsNumber;
    const counts = [0, 0, 0, 0]; // TN, FP, FN, TP
    examples.forEach(([score, actual], i) => {
      const cell = 2 * actual + Number(score >= threshold);
      counts[cell]++;
      markers[i].classList.toggle('highlight', cell === selectedCell);
    });
    const [tn, fp, fn, tp] = counts;
    const values = [
      percentage(tn + tp, examples.length),
      percentage(tp, tp + fp),
      percentage(tp, tp + fn),
      percentage(2 * tp, 2 * tp + fp + fn)
    ];
    get('output[for="cutoff"]').textContent = (threshold / 100).toFixed(2);
    cutoff.setAttribute('aria-valuetext', (threshold / 100).toFixed(2));
    get('.score-strip').style.setProperty('--cut', threshold + '%');
    cells.forEach((cell, i) => { cell.querySelector('strong').textContent = counts[i]; });
    metrics.forEach((metric, i) => { metric.textContent = values[i]; });
    get('.cell-detail').textContent = explanations[selectedCell] + ' ' + counts[selectedCell] + ' of 20 examples.';
  }
  choices(get('.matrix'), index => {
    selectedCell = index;
    showThreshold();
  });
  cutoff.addEventListener('input', showThreshold);
  get('#threshold .lab-reset button').addEventListener('click', () => {
    cutoff.value = cutoff.defaultValue;
    cells[1].click();
  });
  get('#threshold').hidden = false;

  const score = get('#score');
  const observed = get('#observed');
  function showCalibration() {
    const probability = (score.valueAsNumber / 100).toFixed(2);
    const gap = score.valueAsNumber - observed.valueAsNumber;
    get('output[for="score"]').textContent = probability;
    score.setAttribute('aria-valuetext', probability);
    get('output[for="observed"]').textContent = observed.value + ' / 100';
    get('.gauge-visual strong').textContent = probability;
    get('.gauge-score').setAttribute('stroke-dasharray', score.value + ' 100');
    get('.gauge-needle').setAttribute('transform', 'rotate(' + observed.valueAsNumber * 1.8 + ' 110 108)');
    get('.gauge-verdict').textContent = gap === 0
      ? 'The score matches the observed rate in this group. Other score ranges still need to be checked.'
      : 'The score is ' + Math.abs(gap) + ' percentage point' + (Math.abs(gap) === 1 ? '' : 's') +
        (gap > 0 ? ' above' : ' below') + ' the observed rate of ' + observed.value + '%.';
  }
  [score, observed].forEach(input => input.addEventListener('input', showCalibration));
  get('#gauge button').addEventListener('click', () => {
    observed.value = score.value;
    showCalibration();
  });
  get('#gauge').hidden = false;
  showCalibration();

  if (navigator.clipboard?.writeText) {
    all('.story-code').forEach(block => {
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.textContent = 'Copy code';
      let timer;
      copy.addEventListener('click', async () => {
        const code = block.querySelector('code');
        try {
          await navigator.clipboard.writeText(code.textContent);
          copy.textContent = 'Copied';
        } catch {
          window.getSelection().selectAllChildren(code);
          copy.textContent = 'Code selected';
        }
        clearTimeout(timer);
        timer = setTimeout(() => { copy.textContent = 'Copy code'; }, 2200);
      });
      block.append(copy);
    });
  }

  get('.experiment-links').hidden = false;
  const contents = get('.story-nav details');
  const compact = window.matchMedia('(max-width: 920px)');
  const chapterLabel = get('.chapter-label');
  const nav = get('.story-nav');
  nav.classList.add('interactive');
  function sizeContents() { contents.open = !compact.matches; }
  contents.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) contents.open = false;
  });
  contents.addEventListener('keydown', event => {
    if (event.key === 'Escape' && contents.open) {
      contents.open = false;
      contents.querySelector('summary').focus();
    }
  });
  compact.addEventListener('change', sizeContents);
  sizeContents();

  const progress = get('.reading-track div');
  function updateProgress() {
    const current = nav.querySelector('a[aria-current]');
    if (current && chapterLabel.textContent !== current.textContent) {
      chapterLabel.textContent = current.textContent;
    }
    const rect = article.getBoundingClientRect();
    const fraction = -rect.top / Math.max(1, rect.height - window.innerHeight);
    progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
})();
