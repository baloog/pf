// Interactive illustrations read the article's own tables. No personal data is collected.
(() => {
  const story = document.querySelector('.lonely-story');
  if (!story) return;
  const get = (selector, root = story) => root.querySelector(selector);
  const all = (selector, root = story) => [...root.querySelectorAll(selector)];
  const rows = id => all('#' + id + '-data tbody tr').map(row =>
    Array.from(row.cells, cell => cell.textContent.trim()));
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function options(id, render) {
    const root = get('#' + id + '-lab');
    const buttons = all('button', root);
    const choose = index => {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      get('.study-result', root).textContent = render(index, root);
    };
    buttons.forEach((button, index) => button.addEventListener('click', () => choose(index)));
    choose(0);
    root.hidden = false;
  }

  function slider(id, render) {
    const root = get('#' + id + '-lab');
    const range = get('input', root);
    function update() {
      const [label, description] = render(Number(range.value), root);
      get('output', root).textContent = label;
      range.setAttribute('aria-valuetext', label);
      get('.study-result', root).textContent = description;
    }
    range.addEventListener('input', update);
    update();
    root.hidden = false;
  }

  function stats(root, entries) {
    get('.study-stats', root).replaceChildren(...entries.map(([name, value]) => {
      const entry = element('div');
      entry.append(element('span', '', name), element('strong', '', value));
      return entry;
    }));
  }

  options('split', (grouped, root) => {
    const grid = get('.split-matrix', root);
    grid.replaceChildren(element('span'));
    for (let day = 1; day <= 5; day++) grid.append(element('span', '', 'D' + day));
    let overlaps = 0;
    for (let person = 0; person < 3; person++) {
      grid.append(element('strong', '', ['A', 'B', 'C'][person]));
      let heldOut = 0;
      for (let day = 0; day < 5; day++) {
        const validation = grouped ? person === 2 : day === person || (person < 2 && day === person + 3);
        grid.append(element('span', validation ? 'held-out' : 'training', validation ? 'V' : 'T'));
        if (validation) heldOut++;
      }
      if (heldOut && heldOut < 5) overlaps++;
    }
    return overlaps
      ? 'All ' + overlaps + ' people appear in both sets. The model could recognize someone it has already seen.'
      : 'No one appears in both sets. A and B supply the training days. All five of C’s days stay in validation.';
  });

  // A fixed numerical coordinate system keeps the scale unchanged as days are revealed.
  function plot(root, labels, series, ticks) {
    const area = get('.line-plot', root);
    const x = i => i * 100 / (labels.length - 1);
    const y = value => 100 * (ticks.at(-1) - value) / (ticks.at(-1) - ticks[0]);
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    area.replaceChildren(svg);
    ticks.forEach(value => {
      const tick = element('span', 'plot-tick', value);
      tick.style.top = y(value) + '%';
      area.append(tick);
    });
    labels.forEach((label, i) => {
      const tick = element('span', 'plot-day', label);
      tick.style.left = x(i) + '%';
      area.append(tick);
    });
    series.forEach((values, index) => {
      const line = document.createElementNS(svgNS, 'polyline');
      line.setAttribute('points', values.map((value, i) => x(i) + ',' + y(value)).join(' '));
      svg.append(line);
      values.forEach((value, i) => {
        const dot = element('i', index === 0 ? 'plot-a' : 'plot-b');
        dot.style.left = x(i) + '%';
        dot.style.top = y(value) + '%';
        area.append(dot);
      });
    });
  }

  const mean = values => values.reduce((total, value) => total + value, 0) / values.length;
  function deviation(values) {
    const average = mean(values);
    return Math.sqrt(values.reduce((sum, value) => sum + (value - average) ** 2, 0) / (values.length - 1));
  }

  const sleep = rows('sleep').slice(0, -1);
  slider('sleep', (percent, root) => {
    const a = sleep.map(row => Number(row[1]));
    const b = sleep.map((row, i) => a[i] + (Number(row[2]) - a[i]) * percent / 100);
    const average = mean(b).toFixed(2);
    const spread = deviation(b).toFixed(2);
    const low = Math.min(...b).toFixed(1);
    const high = Math.max(...b).toFixed(1);
    plot(root, sleep.map(row => row[0].slice(0, 3)), [a, b], [5, 6, 7, 8, 9]);
    stats(root, [['B · Mean', average + ' h'], ['B · Sample SD', spread + ' h'], ['B · Range', low + '–' + high + ' h']]);
    const distance = Math.max(...b.map((value, i) => Math.abs(value - a[i]))).toFixed(1);
    const detail = percent === 0
      ? 'Both people sleep seven hours every night. Both standard deviations are zero.'
      : 'Both means stay at ' + average + ' hours. B’s nights range from ' + low + ' to ' + high +
        ' hours. The sample standard deviation is ' + spread + ' hours for B and zero for A.';
    return [distance + ' h', detail];
  });

  const sources = rows('source');
  const total = Number(sources[2][1]);
  const retained = Number(rows('selection')[1][1]);
  options('feature', (selected, root) => {
    const first = selected ? retained : Number(sources[0][1]);
    const field = get('.feature-field', root);
    field.classList.toggle('selected', Boolean(selected));
    field.replaceChildren(...Array.from({ length: total }, (_, i) => element('i', i < first ? 'first' : 'second')));
    const key = all('.study-key span', root);
    key[0].textContent = selected ? first + ' retained' : first + ' AWARE';
    key[1].textContent = (total - first) + (selected ? ' removed' : ' Oura Ring');
    return selected
      ? 'The selector keeps ' + first + ' of ' + total + ' predictors per training fold, removing ' +
        (100 * (total - first) / total).toFixed(2) + '% of the columns.'
      : 'Oura supplied ' + sources[1][2] + ' of all predictors. That gives wearable measurements more chances to appear in a ranking.';
  });

  const folds = rows('fold');
  options('fold', (active, root) => {
    const [, training, validation] = folds[active];
    const impact = (100 / Number(validation)).toFixed(2) + ' pp';
    get('.fold-map', root).replaceChildren(...folds.map((row, i) => {
      const group = element('div', active === i ? 'held-out' : 'training');
      for (let j = 0; j < Number(row[2]); j++) group.append(element('i'));
      group.append(element('span', '', 'F' + (i + 1)));
      return group;
    }));
    stats(root, [['Training', training], ['Validation', validation], ['One error', impact]]);
    return 'Fold ' + (active + 1) + ' holds out ' + validation + ' people and fits the pipeline on the other ' +
      training + '. One changed prediction shifts this fold’s accuracy by ' + impact.replace(' pp', ' percentage points') + '.';
  });

  const trends = rows('trend');
  slider('trend', (days, root) => {
    const a = trends.slice(0, days).map(row => Number(row[1]));
    const b = trends.slice(0, days).map(row => Number(row[2]));
    plot(root, trends.map((row, i) => 'D' + (i + 1)), [a, b], [3, 5, 7, 9]);
    const today = 'A reports ' + a.at(-1) + ' and B reports ' + b.at(-1) + '. ';
    stats(root, [['A · Today', a.at(-1)], ['B · Today', b.at(-1)], ['Gap', Math.abs(a.at(-1) - b.at(-1))]]);
    const detail = days === trends.length
      ? 'Both weeks average ' + mean(a) + ' with a sample standard deviation of ' + deviation(a).toFixed(2) +
        '. The ratings moved in opposite directions.'
      : days === 1 ? 'A single day cannot show which way the ratings will move.'
      : 'So far, A averages ' + mean(a).toFixed(1) + ' and B averages ' + mean(b).toFixed(1) + '.';
    return ['Day ' + days + ' of ' + trends.length, today + detail];
  });

  // Use a midpoint for signed values and a zero baseline for all other scores.
  function bars(root, data, maximum, signed = false) {
    const holder = get('.study-bars', root);
    holder.classList.toggle('signed', signed);
    holder.replaceChildren(...data.map(([label, displayed]) => {
      const row = element('div', 'bar-row');
      const track = element('div', 'bar-track');
      const value = parseFloat(displayed);
      const fill = element('span', value < 0 ? 'negative' : 'positive');
      fill.style.width = Math.abs(value) / maximum * (signed ? 50 : 100) + '%';
      track.append(fill);
      row.append(element('span', '', label), element('strong', '', displayed), track);
      return row;
    }));
  }

  const classifiers = rows('model');
  const messages = [
    'XGBoost leads Random Forest by 6.19 percentage points in mean accuracy.',
    'XGBoost has the highest precision. The difference from Logistic Regression is eight percentage points.',
    'Logistic Regression, SVM and XGBoost tie at 75% recall.',
    'XGBoost leads both linear models by five percentage points in F1-score.',
    'XGBoost ranks first at 0.8556, followed by Random Forest at 0.7917.'
  ];
  options('model', (index, root) => {
    bars(root, classifiers.map(row => [row[0], row[index + 1]]), index === 4 ? 1 : 100);
    return messages[index];
  });

  const features = rows('ranking');
  options('ranking', (index, root) => {
    const data = features.map(row => [row[0], row[index ? 1 : 2]]);
    data.sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    bars(root, data, index ? 20 : 1, !index);
    return index
      ? 'Minimum REM sleep score has the highest F-score among these six features. The F-score measures separation between groups.'
      : 'The largest absolute coefficient is −0.9042 for variation in previous-night readiness. Left of zero is negative. The sign describes a fitted association.';
  });

  const experiments = rows('regression');
  options('regression', (index, root) => {
    bars(root, experiments.map(row => [row[0], row[index + 1]]), index ? 0.3 : 6, Boolean(index));
    const change = 100 * (1 - experiments[2][1] / experiments[0][1]);
    return index
      ? 'Higher R² is better. The engineered features reach 0.0809, so the model still explains little of the variation in UCLA scores.'
      : 'Lower error is better. The engineered features reduce mean absolute error by ' + change.toFixed(1) +
        '% compared with the raw sequence.';
  });

  get('.study-links').hidden = false;
})();
