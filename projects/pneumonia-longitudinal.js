// All study results come from the article tables. Interactive examples run locally.
(function () {
  const article = document.querySelector('.pneumonia-story');
  if (!article) return;
  const get = selector => article.querySelector(selector);
  const byId = id => get('#' + id);
  const rows = id => Array.from(byId(id).tBodies[0].rows, row =>
    Array.from(row.cells, cell => cell.textContent.trim()));
  const num = s => Number(s.replace(/[,%]/g, ''));
  const count = n => n.toLocaleString('en-US');
  const percent = ratio => (ratio * 100).toFixed(2) + '%';
  const signed = value => (value < 0 ? '−' : value > 0 ? '+' : '') + Math.abs(value).toFixed(2);

  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text !== undefined) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function stats(id, entries) {
    byId(id).replaceChildren(...entries.map(([title, value]) => {
      const cell = node('div');
      cell.append(node('span', title), node('strong', value));
      return cell;
    }));
  }
  function bar(name, text, ratio, highlight) {
    const row = node('div', undefined, highlight ? 'bar-row picked' : 'bar-row');
    const track = node('span', undefined, 'bar-track');
    const fill = node('span');
    fill.style.width = percent(ratio);
    track.append(fill);
    row.append(node('span', name), node('strong', text), track);
    return row;
  }
  function options(id, render, initial = 0) {
    const buttons = Array.from(byId(id).children);
    function choose(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      if (index >= 0) render(index);
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
    choose(initial);
    return choose;
  }
  function readSlider(id, decimals = false) {
    const input = byId(id);
    const value = Number(input.value);
    const text = decimals ? (value / 100).toFixed(2) : input.value;
    get('output[for="' + id + '"]').value = text;
    input.setAttribute('aria-valuetext', text);
    return value;
  }

  // Keep the text readable on narrow screens by recalculating the SVG's coordinates.
  const charts = new Map();
  function plot(id, settings) {
    const host = byId(id);
    const { labels, series, ticks, format, selected, showScores, description } = settings;
    const width = Math.max(200, host.clientWidth);
    const height = width > 425 ? 254 : 192;
    const left = 45, right = width - 20;
    const x = i => left + i * (right - left) / (labels.length - 1);
    const y = value => height - 35 - (height - 58) * (value - ticks[0]) / (ticks.at(-1) - ticks[0]);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', description);
    function shape(tag, attrs, label) {
      const part = document.createElementNS(svg.namespaceURI, tag);
      for (const [name, value] of Object.entries(attrs)) part.setAttribute(name, value);
      if (label !== undefined) part.textContent = label;
      svg.append(part);
    }
    for (const tick of ticks) {
      shape('line', { x1: left, x2: right, y1: y(tick), y2: y(tick), stroke: 'var(--rule)' });
      shape('text', { x: left - 9, y: y(tick) + 4, 'text-anchor': 'end' }, format(tick));
    }
    labels.forEach((label, i) => {
      if (width >= 340 || labels.length < 6 || i % 2 === 0) {
        shape('text', { x: x(i), y: height - 10, 'text-anchor': 'middle' }, label);
      }
    });
    if (selected !== undefined) {
      shape('line', { x1: x(selected), x2: x(selected), y1: 21, y2: height - 28, stroke: 'var(--text-muted)', 'stroke-dasharray': '3 5' });
    }
    series.forEach((data, line) => {
      const color = line === 0 ? 'var(--accent)' : 'var(--signal)';
      const points = data.map((value, i) => x(i) + ',' + y(value)).join(' ');
      if (showScores) {
        shape('polygon', { points: left + ',' + y(0) + ' ' + points + ' ' + right + ',' + y(0), fill: color, opacity: 0.09 });
      }
      shape('polyline', { points, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-dasharray': line ? '6 3' : 'none' });
      data.forEach((v, i) => {
        if (i === selected) shape('circle', { cx: x(i), cy: y(v), r: 10, fill: color, opacity: 0.22 });
        const r = i === selected ? 5 : 3.5;
        if (line) shape('rect', { x: x(i) - r, y: y(v) - r, width: 2 * r, height: 2 * r, rx: 1, fill: color });
        else shape('circle', { cx: x(i), cy: y(v), r, stroke: color, 'stroke-width': 2, fill: 'var(--panel)' });
        if (showScores) shape('text', { x: x(i), y: y(v) - 15, 'text-anchor': 'middle', class: 'score-value' }, v.toFixed(2));
      });
    });
    host.replaceChildren(svg);
    charts.set(id, settings);
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(entries => {
      for (const { target } of entries) {
        if (charts.has(target.id)) plot(target.id, charts.get(target.id));
      }
    });
    article.querySelectorAll('.score-plot').forEach(element => observer.observe(element));
  }

  const exampleScores = [0.94, 0.72, 0.31];
  const probabilityScale = { ticks: [0, 0.25, 0.5, 0.75, 1], format: n => n.toFixed(2) };
  options('scan-choice', i => {
    const score = exampleScores[i];
    plot('scan-plot', { ...probabilityScale, labels: ['Scan 1', 'Scan 2', 'Scan 3'], series: [exampleScores],
      selected: i, showScores: true, description: 'Illustrative pneumonia probabilities fall from 0.94 to 0.72 to 0.31.' });
    stats('scan-stats', [['Pneumonia', score.toFixed(2)], ['Normal', (1 - score).toFixed(2)], ['Model label', score > 0.5 ? 'Pneumonia' : 'Normal']]);
    byId('scan-result').textContent = [
      'The first score sets the baseline. The filename gives no time interval between scans.',
      'The pneumonia score dropped by 0.22. The predicted class stayed the same.',
      'The score fell by 0.63 from the first scan and the model label changed. Confirming recovery would require independent follow-up evidence.'
    ][i];
  }, 1);

  options('mix-choice', index => {
    const data = index ? rows('binary-data') : rows('original-data').slice(0, -1);
    byId('mix-bars').replaceChildren(...data.map(([label, n, share], i) =>
      bar(label, n + ' · ' + share, num(share) / 100, i !== 0)));
    byId('mix-result').textContent = index
      ? 'Always predicting pneumonia would be correct for 4,273 of 5,856 images (72.97%) across the full dataset.'
      : 'Bacterial and viral pneumonia account for 2,780 and 1,493 images. The binary classifier combines them into one category.';
  });

  const prefixes = ['NORMAL', 'BACTERIA', 'VIRUS'];
  let prefix;
  function showFilename() {
    const order = readSlider('file-order');
    byId('sample-name').textContent = prefix + '-1042-' + String(order).padStart(4, '0') + '.jpeg';
    stats('file-stats', [['Group ID', '1042'], ['Scan order', order], ['Binary class', prefix === 'NORMAL' ? '0' : '1']]);
    byId('file-result').textContent = prefix === 'NORMAL' ? 'NORMAL maps to class 0.' :
      prefix + ' maps to class 1. Both pneumonia categories receive this label.';
  }
  options('file-choice', i => { prefix = prefixes[i]; showFilename(); }, 1);
  byId('file-order').addEventListener('input', showFilename);

  const history = rows('history-data');
  let metric;
  function drawHistory() {
    const epoch = readSlider('epoch');
    const index = history.findIndex(row => num(row[0]) === epoch);
    const training = metric ? 1 : 2;
    const validation = training + 2;
    const selected = history[index];
    const scores = [training, validation].map(col => history.map(row => num(row[col])));
    plot('history-plot', { labels: history.map(row => row[0]), series: scores,
      ticks: metric ? [0, 0.1, 0.2, 0.3] : [90, 92, 94, 96, 98, 100],
      format: n => metric ? n.toFixed(2) : n + '%', selected: index,
      description: (metric ? 'Loss' : 'Accuracy') + ' for training and validation, epochs 5 to 15. Exact values are in the training history table.' });
    const gap = Math.abs(scores[0][index] - scores[1][index]);
    stats('epoch-stats', [['Training', selected[training]], ['Validation', selected[validation]],
      ['Absolute gap', metric ? gap.toFixed(4) : gap.toFixed(2) + ' pp']]);
    byId('epoch-result').textContent = epoch === 10
      ? 'At epoch 10, validation loss rose to 0.2967 and accuracy fell to 91.98%. One epoch later, accuracy returned to 98.28%.'
      : epoch === 15 ? 'Validation accuracy peaked at 98.66%. Accuracy on the separate test partition was 88.94%, a difference of 9.72 percentage points.'
        : 'Epoch ' + epoch + ' had a validation loss of ' + selected[3] + ' and a validation accuracy of ' + selected[4] + '.';
  }
  options('history-choice', i => { metric = i; drawHistory(); });
  byId('epoch').addEventListener('input', drawHistory);

  const errors = rows('error-data');
  options('error-choice', index => {
    const selected = index === 0 ? [0, 1] : [index - 1];
    let right = 0, wrong = 0;
    for (const i of selected) {
      right += num(errors[i][i + 1]);
      wrong += num(errors[i][2 - i]);
    }
    const total = right + wrong;
    byId('error-grid').replaceChildren(...Array.from({ length: total }, (_, i) =>
      node('i', undefined, i < right ? 'correct' : 'incorrect')));
    stats('error-stats', [['Images', total], ['Correct', right], ['Incorrect', wrong]]);
    byId('error-result').textContent = [
      'Of the 69 errors, 68 were false positives. The remaining error was a missed pneumonia label.',
      'Of 234 normal images, 68 were labeled pneumonia. Specificity was ' + percent(right / total) + '.',
      'The model correctly identified 389 of 390 pneumonia images. Sensitivity was ' + percent(right / total) + '.'
    ][index];
  });

  // Work in integer hundredths so the ±0.15 boundaries classify exactly.
  const examples = rows('example-data');
  function showScores() {
    const first = readSlider('first-score', true);
    const last = readSlider('last-score', true);
    const single = byId('last-score').disabled;
    const change = last - first;
    const label = change <= -15 ? 'Improved' : change >= 15 ? 'Worsened' : 'Stable or uncertain';
    byId('delta-equation').textContent = single ? 'Single scan' :
      (last / 100).toFixed(2) + ' − ' + (first / 100).toFixed(2) + ' = ' + signed(change / 100);
    byId('trajectory-result').textContent = single
      ? 'There is no second score to compare with the first.'
      : 'Model label · ' + label + '. ' + (Math.abs(change) >= 15
        ? 'The change reaches the threshold. This label describes the score only.'
        : 'The change stays between −0.15 and +0.15.');
  }
  const setExample = options('trajectory-choice', i => {
    const single = i === examples.length;
    byId('last-score').disabled = single;
    byId('last-score').parentElement.hidden = single;
    if (!single) {
      byId('first-score').value = Math.round(num(examples[i][1]) * 100);
      byId('last-score').value = Math.round(num(examples[i][2]) * 100);
    }
    showScores();
  });
  for (const id of ['first-score', 'last-score']) {
    byId(id).addEventListener('input', () => {
      if (!byId('last-score').disabled) setExample(-1);
      showScores();
    });
  }

  const sequenceRows = rows('sequence-data').slice(0, -1);
  options('sequence-choice', index => {
    const selected = index ? [sequenceRows[0], sequenceRows.at(-1)] : sequenceRows;
    const series = [1, 2].map(col => selected.map(row => num(row[col])));
    const variation = data => data.slice(1).reduce((sum, score, i) => sum + Math.abs(score - data[i]), 0);
    plot('sequence-plot', { ...probabilityScale, labels: selected.map(row => row[0]), series,
      description: 'Both series start at 0.90 and end at 0.30.' + (index ? ' The lines overlap.' : ' Sequence B dips and rises between them.') });
    stats('sequence-stats', [['Net change', signed(series[0].at(-1) - series[0][0])],
      ['Total movement A', variation(series[0]).toFixed(2)], ['Total movement B', variation(series[1]).toFixed(2)]]);
    byId('sequence-result').textContent = index
      ? 'The lines overlap when only the endpoints are shown. Both sequences receive the same “Improved” label.'
      : 'Total movement adds the absolute changes between consecutive scans. Sequence B moves much more, yet both sequences finish 0.60 below their starting scores.';
  });

  const groups = rows('group-data');
  options('group-choice', index => {
    const values = groups.map(row => num(row[index + 1]));
    const changes = values[2] + values[3];
    byId('group-bars').replaceChildren(...groups.slice(1, 4).map(([name], i) =>
      bar(name, count(values[i + 1]) + ' · ' + percent(values[i + 1] / values[5]), values[i + 1] / values[5], i !== 0)));
    stats('group-stats', [['All groups', count(values[4])], ['Multiple scans', count(values[5])], ['Crossed ±0.15', changes]]);
    byId('group-result').textContent = count(values[0]) + ' single-scan groups are excluded from these percentages. ' +
      changes + ' of ' + count(values[5]) + ' groups with repeated scans crossed the threshold (' + percent(changes / values[5]) + ').';
  });

  // Deterministic demonstration grid, independent of the saved Grad-CAM exports below.
  const canvas = byId('activation-map');
  const context = canvas.getContext('2d');
  const width = 56, height = 36, scale = canvas.width / width;
  const peaks = [[14, 13, 7.5, 5, 1], [39, 22, 6, 5, 0.9], [25, 25, 3, 3, 0.85], [43, 6, 2, 2, 0.66]];
  const field = Array.from({ length: width * height }, (_, i) => {
    const x = i % width, y = Math.floor(i / width);
    return Math.max(...peaks.map(([cx, cy, sx, sy, strength]) =>
      strength * Math.exp(-0.5 * (((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2))));
  });
  // A four-neighbor flood fill tracks the bounding rectangle of each region.
  function components(mask) {
    const pending = mask.slice();
    const result = [];
    for (let start = 0; start < pending.length; start++) {
      if (!pending[start]) continue;
      const queue = [start];
      pending[start] = false;
      let left = width, right = 0, top = height, bottom = 0;
      for (const i of queue) {
        const x = i % width, y = Math.floor(i / width);
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
        for (const next of [x > 0 ? i - 1 : -1, x + 1 < width ? i + 1 : -1, i - width, i + width]) {
          if (pending[next]) {
            pending[next] = false;
            queue.push(next);
          }
        }
      }
      result.push({ left, right, top, bottom, area: queue.length });
    }
    return result;
  }
  let binary;
  function drawMap() {
    const cutoff = readSlider('cutoff', true) / 100;
    const minimum = readSlider('area');
    const mask = field.map(value => value >= cutoff);
    const all = components(mask);
    const retained = all.filter(region => region.area >= minimum);
    field.forEach((value, i) => {
      context.fillStyle = binary ? (mask[i] ? '#f9ebff' : '#101326') :
        'hsl(' + (255 - 234 * value) + ' 84% ' + (12 + 55 * value) + '%)';
      context.fillRect(i % width * scale, Math.floor(i / width) * scale, scale, scale);
    });
    context.save();
    context.lineWidth = 4;
    context.strokeStyle = '#47ff85';
    context.shadowColor = '#06121e';
    context.shadowBlur = 5;
    for (const box of retained) {
      context.strokeRect(box.left * scale, box.top * scale, (box.right - box.left + 1) * scale,
        (box.bottom - box.top + 1) * scale);
    }
    context.restore();
    stats('map-stats', [['Regions', all.length], ['Too small', all.length - retained.length], ['Boxes', retained.length]]);
    const result = byId('map-result');
    if (!retained.length) {
      result.textContent = 'No region meets both limits. Lower the minimum area or activation threshold to retain more pixels.';
      return;
    }
    const sizes = retained.map(({ area }) => area + (area === 1 ? ' pixel' : ' pixels'));
    const subject = sizes.length === 1 ? 'The highlighted region contains ' : 'The highlighted regions contain ';
    result.textContent = subject + new Intl.ListFormat('en').format(sizes) + '. Pixels connect along shared edges.';
  }
  const mapMode = options('map-choice', i => { binary = i === 1; drawMap(); });
  for (const id of ['cutoff', 'area']) byId(id).addEventListener('input', drawMap);
  byId('reset-map').addEventListener('click', () => {
    byId('cutoff').value = 50;
    byId('area').value = 50;
    mapMode(0);
  });

  const pairs = article.querySelectorAll('.scan-pair');
  options('viewer-choice', index => pairs.forEach((pair, i) => { pair.hidden = i !== index; }));
  byId('viewer-controls').hidden = false;
  article.querySelectorAll('.study-demo').forEach(panel => { panel.hidden = false; });
})();
