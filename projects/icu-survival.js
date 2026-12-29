// Read the study's published numbers from the tables so the charts share one source.
(function () {
  const byId = id => document.getElementById(id);
  const rows = id => Array.from(byId(id + '-data').querySelectorAll('tbody tr'),
    row => Array.from(row.cells, cell => cell.textContent.trim()));
  const signed = n => n > 0 ? '+' + n : String(n).replace('-', '−');
  const percent = n => n.toFixed(2) + '%';

  function choices(group, render) {
    const buttons = Array.from(group.querySelectorAll('button'));
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      render(index);
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
    select(0);
    group.hidden = false;
  }

  function stats(id, entries) {
    byId(id + '-stats').replaceChildren(...entries.map(([title, value]) => {
      const item = document.createElement('div');
      const number = document.createElement('strong');
      const label = document.createElement('span');
      number.textContent = value;
      label.textContent = title;
      item.append(number, label);
      return item;
    }));
  }

  // A common zero lets the reader compare coefficients of either sign.
  function bars(id, entries, maximum, diverging = false) {
    const area = byId(id + '-bars');
    const peak = Math.max(...entries.map(entry => entry[2]));
    area.classList.toggle('diverging', diverging);
    area.replaceChildren(...entries.map(([name, label, value]) => {
      const row = document.createElement('div');
      row.className = value === peak ? 'bar-row peak' : 'bar-row';
      const caption = document.createElement('span');
      caption.textContent = name;
      const number = document.createElement('strong');
      number.textContent = label;
      const track = document.createElement('div');
      track.className = 'bar-track';
      track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      const width = Math.abs(value) / maximum * (diverging ? 50 : 100);
      fill.style.width = width + '%';
      if (diverging) fill.style.left = (value < 0 ? 50 - width : 50) + '%';
      if (value < 0) fill.className = 'negative';
      track.append(fill);
      row.append(caption, number, track);
      return row;
    }));
  }

  document.querySelectorAll('.figure-set').forEach(figure => {
    const plots = figure.querySelectorAll('.figure-link');
    choices(figure.querySelector('.study-options'), active => {
      plots.forEach((plot, i) => { plot.hidden = i !== active; });
    });
  });

  const clusters = rows('cluster');
  const trajectories = rows('trajectory');
  function mortalityBars(id, data) {
    bars(id, data.map(([name, count, rate]) => [name + ' · ' + count + ' stays', rate, parseFloat(rate)]), 15);
  }
  choices(byId('compare-by'), i => {
    const data = i === 0 ? trajectories : clusters;
    mortalityBars('outcome', data);
    const [high, , low] = [...data].sort((a, b) => parseFloat(b[2]) - parseFloat(a[2]));
    const gap = parseFloat(high[2]) - parseFloat(low[2]);
    byId('outcome-result').textContent = i === 0
      ? 'Hospital mortality was ' + gap.toFixed(2) + ' percentage points higher in the group labeled “improved” than in the group labeled “deteriorated.” The labels describe day one. The outcome covers the entire hospital admission.'
      : high[0] + ' had the highest rate, ' + gap.toFixed(2) + ' percentage points above ' + low[0] +
        '. I compared mortality after K-Means grouped the stays by physiological features.';
  });

  // Fit a line only when the selected readings have at least two distinct times.
  const readings = rows('trend').slice(0, -1).map(([hour, a, b]) => [Number(hour.split(' ')[1]), Number(a), Number(b)]);
  function summarize(points, column) {
    let t = 0, y = 0, tt = 0, ty = 0;
    for (const point of points) {
      t += point[0];
      y += point[column];
      tt += point[0] ** 2;
      ty += point[0] * point[column];
    }
    const n = points.length;
    const denominator = n * tt - t * t;
    return { mean: y / n, slope: denominator ? (n * ty - t * y) / denominator : null };
  }

  const hour = byId('trend-hour');
  function drawTrends() {
    const cutoff = Number(hour.value);
    const points = readings.filter(([time]) => time <= cutoff);
    const a = summarize(points, 1);
    const b = summarize(points, 2);
    const x = time => 42 + 14 * time;
    const y = rate => 160 - 3.4 * (rate - 80);
    const svg = byId('trend-lines');
    svg.replaceChildren();
    function draw(tag, attributes, text = '') {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
      el.textContent = text;
      svg.append(el);
    }
    for (const rate of [80, 90, 100, 110, 120]) {
      draw('line', { x1: x(0), x2: x(24), y1: y(rate), y2: y(rate) });
      draw('text', { x: 32, y: y(rate) + 4, 'text-anchor': 'end' }, rate);
    }
    for (const [time] of readings) draw('text', { x: x(time), y: 187, 'text-anchor': 'middle' }, time + 'h');
    draw('line', { x1: x(cutoff), x2: x(cutoff), y1: 14, y2: 168, class: 'cutoff' });
    for (const col of [1, 2]) {
      const name = col === 1 ? 'stay-a' : 'stay-b';
      draw('polyline', { points: points.map(row => x(row[0]) + ',' + y(row[col])).join(' '), class: name });
      for (const row of points) {
        if (col === 1) draw('circle', { cx: x(row[0]), cy: y(row[col]), r: 5, class: name });
        else draw('rect', { x: x(row[0]) - 3.5, y: y(row[col]) - 3.5, width: 7, height: 7, class: name });
      }
    }
    byId('time-readout').textContent = cutoff + ' h';
    stats('trend', [['Observations per stay', points.length], ['Mean A · bpm', a.mean], ['Mean B · bpm', b.mean]]);
    byId('trend-result').textContent = a.slope === null
      ? 'One reading gives a starting value. A slope requires readings at two different times.'
      : 'Hourly change in beats per minute is ' + signed(a.slope.toFixed(2)) + ' for A and ' +
        signed(b.slope.toFixed(2)) + ' for B.' + (cutoff === 24 ? ' The average of 100 bpm hides both directions.' : '');
  }
  hour.addEventListener('input', drawTrends);
  drawTrends();

  choices(byId('cluster-pair'), i => {
    const [first, second] = [[2, 1], [2, 0], [0, 1]][i].map(index => clusters[index]);
    const base = parseFloat(second[2]);
    const gap = parseFloat(first[2]) - base;
    mortalityBars('cluster', [first, second]);
    stats('cluster', [['Percentage points', gap.toFixed(2)], ['Relative difference', percent(gap / base * 100)], ['Reference group', second[0]]]);
    byId('cluster-result').textContent = i === 0
      ? 'Subtract the rates for the point difference. Divide that difference by the rate in Cluster 1 for the relative change.'
      : 'Cluster 0 contains only 92 stays. One additional mortality flag would change its rate by about 1.09 percentage points.';
  });

  // Compare the published and proposed categories at the same score. Missing trends contribute zero.
  const labels = rows('symmetric');
  const directions = rows('directions').map(row => row[1] === 'Increasing' ? 1 : -1);
  const fields = Array.from(document.querySelectorAll('.score-fields select'));
  const ticks = document.querySelectorAll('.score-axis span');
  function calculateScore() {
    let total = 0;
    let available = 0;
    fields.forEach((field, i) => {
      const contribution = Number(field.value) * directions[i];
      field.nextElementSibling.textContent = signed(contribution);
      total += contribution;
      if (field.value !== '') available++;
    });
    ticks.forEach((tick, i) => tick.classList.toggle('current', i === total + 4));
    const [score, observed, proposed] = labels[total + 4];
    stats('score', [['Score', score], ['Original rule', observed], ['Symmetric rule', proposed]]);
    let note = 'The two rules agree for this example.';
    if (!available) note = 'All four trends are missing. A zero score here gives no evidence of physiological stability.';
    else if (total === 2) note = 'Only +2 changes category in the proposed experiment. The original rule requires +3 for improvement.';
    else if (total === -2) note = 'The original rule puts −2 in the deteriorated group, while +2 stays in the stable group.';
    else if (available < 3) note = 'With fewer than three recorded trends, the original rule cannot assign the improved label.';
    byId('score-result').textContent = available + ' of 4 trends available. Score ' + score + '. ' + note;
  }
  const presets = byId('score-presets');
  const patterns = [[-1, -1, '', ''], [1, 1, '', ''], [-1, -1, 1, 0], ['', '', '', '']];
  choices(presets, i => {
    fields.forEach((field, j) => { field.value = patterns[i][j]; });
    calculateScore();
  });
  fields.forEach(field => field.addEventListener('change', () => {
    presets.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', 'false'));
    calculateScore();
  }));

  choices(byId('driver-mode'), i => {
    if (i === 0) {
      bars('driver', rows('gaps').map(([, name, gap]) => [name, gap.replace('percentage points', 'pp'), parseFloat(gap)]), 60);
      byId('driver-result').textContent = 'Respiratory rate has the largest frequency gap. Each bar shows the difference in percentage points (pp) between stays labeled deteriorated and all other stays.';
    } else {
      bars('driver', rows('weights').map(([name, label]) =>
        [name.replace(' trend', ''), label, Number(label.replace('−', '-'))]), 5, true);
      byId('driver-result').textContent = 'Negative coefficients extend left of zero. The mean blood pressure trend has the largest absolute coefficient. The respiratory rate coefficient is close to zero after accounting for the other trends.';
    }
  });
  document.querySelectorAll('.icu-lab').forEach(figure => { figure.hidden = false; });
})();
