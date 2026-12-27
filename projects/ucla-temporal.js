// The two sequence examples use invented ratings. Reported results come from the article tables.
(function () {
  const article = document.querySelector('.temporal-study');
  if (!article) return;
  const get = selector => article.querySelector(selector);
  const rows = id => Array.from(get('#' + id).tBodies[0].rows);
  const values = row => Array.from(row.cells, cell => cell.textContent);
  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function stats(id, entries) {
    get('#' + id).replaceChildren(...entries.map(([label, value]) => {
      const cell = node('div');
      cell.append(node('span', label), node('strong', value));
      return cell;
    }));
  }
  function choice(id, render) {
    const buttons = Array.from(get('#' + id).children);
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      if (index >= 0) render(index);
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
    select(0);
    return select;
  }
  function range(id, render) {
    const slider = get('#' + id);
    const output = get('output[for="' + id + '"]');
    slider.addEventListener('input', () => {
      output.value = slider.value;
      render(Number(slider.value));
    });
    render(Number(slider.value));
  }
  const mean = data => data.reduce((sum, n) => sum + n, 0) / data.length;
  function deviation(data) {
    const avg = mean(data);
    return Math.sqrt(mean(data.map(value => (value - avg) ** 2)));
  }
  const format = value => Number(value.toFixed(2)).toString().replace('-', '−');
  const patterns = [
    [5, 5, 5, 5, 8, 8, 8, 8, 2, 2, 2, 2],
    [8, 2, 5, 8, 2, 5, 8, 2, 5, 8, 2, 5],
    [2, 2, 2, 2, 5, 5, 5, 5, 8, 8, 8, 8],
    Array(12).fill(5)
  ];
  // Streaks and changes refer to adjacent recorded observations, including across calendar gaps.
  function features(data) {
    const n = data.length;
    const sorted = [...data].sort((a, b) => a - b);
    const changes = data.slice(1).map((value, i) => value - data[i]);
    const early = mean(data.slice(0, 4));
    const late = mean(data.slice(8));
    const centered = data.map((_, i) => i - (n - 1) / 2);
    const slope = mean(centered.map((x, i) => x * data[i])) / mean(centered.map(x => x * x));
    let runs = 0, longest = 0, current = 0, high = 0;
    for (const value of data) {
      if (value > 5) {
        high++;
        if (!current) runs++;
        longest = Math.max(longest, ++current);
      } else current = 0;
    }
    return {
      mean_loneliness: mean(data),
      median_loneliness: mean(sorted.slice(n / 2 - 1, n / 2 + 1)),
      std_loneliness: deviation(data),
      min_loneliness: sorted[0],
      max_loneliness: sorted[n - 1],
      range_loneliness: sorted[n - 1] - sorted[0],
      early_mean: early,
      middle_mean: mean(data.slice(4, 8)),
      late_mean: late,
      late_minus_early: late - early,
      trend_slope: slope,
      high_loneliness_ratio: high / n,
      longest_high_streak: longest,
      number_of_high_streaks: runs,
      mean_daily_change: mean(changes.map(Math.abs)),
      std_daily_change: deviation(changes),
      days_recorded: n
    };
  }

  function plot(data) {
    const host = get('#pattern-plot');
    const width = Math.max(210, host.clientWidth);
    const height = width > 400 ? 230 : 184;
    const x = i => 24 + (width - 36) * i / (data.length - 1);
    const y = rating => 12 + (height - 46) * (10 - rating) / 10;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    function draw(tag, attrs, label) {
      const shape = document.createElementNS(svg.namespaceURI, tag);
      for (const [key, value] of Object.entries(attrs)) shape.setAttribute(key, value);
      if (label !== undefined) shape.textContent = label;
      svg.append(shape);
    }
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Twelve ratings. Steady at 5. Variable sequence ' + data.join(', '));
    for (const rating of [0, 2, 5, 8, 10]) {
      draw('line', { x1: x(0), x2: x(11), y1: y(rating), y2: y(rating), stroke: 'var(--rule)' });
      draw('text', { x: 15, y: y(rating) + 4, 'text-anchor': 'end' }, rating);
    }
    draw('line', { x1: x(0), x2: x(11), y1: y(5), y2: y(5), stroke: 'var(--accent)', 'stroke-width': 2, 'stroke-dasharray': '6 4' });
    draw('polyline', { points: data.map((v, i) => x(i) + ',' + y(v)).join(' '),
      stroke: 'var(--signal)', 'stroke-width': 2.5, 'stroke-linejoin': 'round', fill: 'none' });
    data.forEach((v, i) => {
      draw('circle', { cx: x(i), cy: y(5), r: 5, fill: 'var(--panel)', stroke: 'var(--accent)', 'stroke-width': 2 });
      draw('rect', { x: x(i) - 3.5, y: y(v) - 3.5, width: 7, height: 7, rx: 1, fill: 'var(--signal)' });
      draw('text', { x: x(i), y: height - 11, 'text-anchor': 'middle' }, i + 1);
    });
    host.replaceChildren(svg);
  }
  let sequence;
  choice('pattern-choice', i => {
    sequence = patterns[i];
    plot(sequence);
    const f = features(sequence);
    stats('pattern-stats', [['Above 5', '4 of 12'], ['Separate runs', f.number_of_high_streaks],
      ['Longest run', f.longest_high_streak]]);
    get('#pattern-result').textContent = [
      'All four elevated ratings occur together, followed by four low ratings. Both people still average 5.',
      'There are still four ratings above 5. Separating them turns one long run into four short ones.',
      'This time all four high ratings come last. The final four average 8 and the first four average 2.'
    ][i];
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => plot(sequence)).observe(get('#pattern-plot'));
  }

  const participants = rows('recorded-days').map(values);
  for (const [id] of participants) {
    const button = node('button', id);
    button.type = 'button';
    get('#coverage-choice').append(button);
  }
  choice('coverage-choice', i => {
    const [name, count] = participants[i];
    get('.position-grid').replaceChildren(...Array.from({ length: 35 }, (_, k) =>
      node('span', k + 1, k < count ? 'recorded' : 'empty')));
    get('#coverage-result').textContent = name + ' contributed ' + count + ' recorded days. ' +
      (35 - count) + ' of 35 positions are empty. The row is associated with one UCLA score.';
  });

  // A shuffled five-fold split of 38 rows yields three groups of eight and two of seven.
  const sizes = [8, 8, 8, 7, 7];
  choice('fold-choice', index => {
    get('.fold-grid').replaceChildren(...sizes.map((count, i) => {
      const group = node('div', undefined, i === index ? 'validation' : 'training');
      group.append(node('strong', 'F' + (i + 1)));
      for (let j = 0; j < count; j++) group.append(node('i'));
      return group;
    }));
    const held = sizes[index];
    stats('fold-stats', [['Training', 38 - held], ['Validation', held], ['Total', 38]]);
    get('#fold-result').textContent = 'Fold ' + (index + 1) + ' contributes ' + held +
      ' held-out predictions. Across the five folds, every participant appears in validation once.';
  });

  const sample = [3, 6, 4, 8, 4, 5, 7, 3];
  range('recorded-count', count => {
    const avg = mean(sample.slice(0, count));
    const matrix = get('#mask-rows');
    matrix.replaceChildren();
    for (const [label, missing] of [['Original ratings', '—'], ['After imputation', format(avg)], ['Observation mask', 0]]) {
      const row = node('div');
      const mask = missing === 0;
      sample.forEach((v, i) => row.append(node('span', i < count ? (mask ? 1 : v) : missing,
        i < count ? 'observed' : mask || missing === '—' ? 'blank' : 'imputed')));
      matrix.append(node('strong', label), row);
    }
    get('#mask-result').textContent = count === sample.length
      ? 'All eight ratings were recorded. The mask is all ones and no values need to be filled.'
      : 'The recorded ratings average ' + format(avg) +
        '. Each empty position takes this value and keeps a mask of 0.';
  });

  // Add an illustrative column to the author's feature dictionary only when scripting is available.
  const exampleHeading = node('th', 'Example');
  exampleHeading.scope = 'col';
  get('#feature-data thead tr').append(exampleHeading);
  const exampleCells = rows('feature-data').map(row => {
    const cell = row.insertCell();
    cell.dataset.heading = 'Example';
    return [row.cells[1].textContent, cell];
  });
  let edited, selected = 0;
  function selectRating(index) {
    selected = (index + edited.length) % edited.length;
    showFeatures();
  }
  const bars = patterns[0].map((_, i) => {
    const button = node('button');
    button.type = 'button';
    button.addEventListener('click', () => selectRating(i));
    button.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      selectRating(i + (event.key === 'ArrowLeft' ? -1 : 1));
      bars[selected].focus();
    });
    get('#rating-bars').append(button);
    return button;
  });
  function showFeatures() {
    const f = features(edited);
    bars.forEach((button, i) => {
      button.style.setProperty('--height', edited[i] * 10 + '%');
      button.textContent = edited[i];
      button.setAttribute('aria-label', 'Observation ' + (i + 1) + ', rating ' + edited[i]);
      button.setAttribute('aria-pressed', String(i === selected));
    });
    get('#rating').value = edited[selected];
    get('output[for="rating"]').value = edited[selected];
    get('#rating-label').textContent = 'Rating for observation ' + (selected + 1);
    stats('feature-stats', [['Early mean', format(f.early_mean)], ['Middle mean', format(f.middle_mean)], ['Late mean', format(f.late_mean)]]);
    const runs = f.number_of_high_streaks;
    const description = runs ? 'Ratings above 5 form ' + runs + (runs === 1 ? ' run.' : ' runs.') +
      ' The longest spans ' + f.longest_high_streak + (f.longest_high_streak === 1 ? ' observation.' : ' observations.')
      : 'No rating exceeds 5, so there are no elevated runs.';
    get('#feature-result').textContent = 'The sequence averages ' + format(f.mean_loneliness) + '. ' + description;
    for (const [key, cell] of exampleCells) cell.textContent = format(f[key]);
  }
  const setPattern = choice('feature-choice', index => {
    edited = [...patterns[index]];
    selected = 0;
    showFeatures();
  });
  get('#pattern-lab a[href="#feature-lab"]').addEventListener('click', () => {
    setPattern(patterns.indexOf(sequence));
  });
  get('#step-rating button:first-child').addEventListener('click', () => selectRating(selected - 1));
  get('#step-rating button:last-child').addEventListener('click', () => selectRating(selected + 1));
  get('#rating').addEventListener('input', event => {
    edited[selected] = Number(event.target.value);
    setPattern(-1);
    showFeatures();
  });

  // Draw comparisons from the published numbers, preserving the negative R².
  const models = rows('model-data').map(values);
  const inputs = values(rows('config-data')[0]).slice(1);
  const number = value => Number(value.replace('−', '-'));
  const metrics = [
    ['Mean absolute error in UCLA points. Lower is better.', 'The behavioral model reduced MAE by 0.9341 points (18.48%) from the raw sequence baseline.'],
    ['Root mean squared error in UCLA points. Larger errors count more.', 'RMSE fell by 15.69% from the raw sequence baseline. The largest single error still exceeded ten points.'],
    ['R² uses zero as the reference. Negative values extend to the left.', 'The raw model fell below zero. The behavioral model explained 8.09% of the observed variation in UCLA scores.'],
    ['Number of predictors supplied to XGBoost.', 'The masked input contains 35 ratings and 35 indicators. The behavioral model uses 17 predictors. Model settings also changed.']
  ];
  choice('metric-choice', metric => {
    const labels = metric === 3 ? inputs : models.map(row => row[metric + 1]);
    const numbers = labels.map(number);
    const max = Math.max(...numbers.map(Math.abs));
    const signed = metric === 2;
    get('#metric-note').textContent = metrics[metric][0];
    get('#model-bars').replaceChildren(...numbers.map((value, i) => {
      const line = node('div', undefined, 'bar-row');
      const track = node('div', undefined, 'bar-track' + (signed ? ' signed' : ''));
      const bar = node('span');
      const width = Math.abs(value) / max * (signed ? 50 : 100);
      bar.style.width = width + '%';
      bar.style.left = (signed ? 50 : 0) - (value < 0 ? width : 0) + '%';
      track.append(bar);
      line.append(node('span', models[i][0]), node('strong', labels[i]), track);
      return line;
    }));
    get('#model-result').textContent = metrics[metric][1];
  });

  const comparisons = rows('benefit-data').map(values);
  const largest = rows('max-errors').map(row => row.cells[1].textContent);
  choice('reference-choice', index => {
    const [, counts, share] = comparisons[index];
    const [better, total] = counts.split(' of ').map(Number);
    get('#participant-dots').replaceChildren(...Array.from({ length: total }, (_, i) =>
      node('i', undefined, i < better ? 'improved' : 'remaining')));
    stats('benefit-stats', [['Lower error', counts], ['Share', share], ['No reduction', total - better]]);
    get('#benefit-result').textContent = 'The largest absolute error was ' + largest[2] +
      ' UCLA points for the behavioral model and ' + largest[index] + ' for the ' +
      (index ? 'masked' : 'raw') + ' model. A lower average can still leave large individual errors.';
  });
  article.querySelectorAll('.study-demo').forEach(figure => { figure.hidden = false; });
})();
