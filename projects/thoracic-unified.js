// Reported counts and metrics are read from the manuscript tables.
(function () {
  const article = document.querySelector('.unified-story');
  if (!article) return;
  const get = selector => article.querySelector(selector);
  const byId = id => get('#' + id);
  const rows = id => Array.from(byId(id).tBodies[0].rows, row =>
    Array.from(row.cells, cell => cell.textContent.trim()));
  const num = value => Number(value.replace(/,/g, ''));
  const count = value => value.toLocaleString('en-US');
  const percent = fraction => (fraction * 100).toFixed(2) + '%';
  const sum = numbers => numbers.reduce((a, b) => a + b, 0);
  function el(tag, content, className) {
    const element = document.createElement(tag);
    if (content !== undefined) element.textContent = content;
    if (className) element.className = className;
    return element;
  }
  function button(label) {
    const control = el('button', label);
    control.type = 'button';
    return control;
  }
  function choices(id, render, labels, initial = 0) {
    const panel = byId(id);
    if (labels) panel.replaceChildren(...labels.map(button));
    const controls = Array.from(panel.children);
    function choose(index) {
      controls.forEach((control, i) => control.setAttribute('aria-pressed', String(index === i)));
      if (index >= 0) render(index);
    }
    controls.forEach((control, i) => control.addEventListener('click', () => choose(i)));
    choose(initial);
    return choose;
  }
  function stats(id, values) {
    byId(id).replaceChildren(...values.map(([key, value]) => {
      const cell = el('div');
      cell.append(el('span', key), el('strong', value));
      return cell;
    }));
  }
  function bar(label, value, fraction, selected, line = el('div')) {
    line.className = selected ? 'bar-row highlight' : 'bar-row';
    const track = el('span', undefined, 'bar-track');
    const fill = el('span');
    fill.style.width = percent(fraction);
    track.append(fill);
    line.append(el('span', label), el('strong', value), track);
    return line;
  }

  const a = rows('project-a-data');
  const b = rows('project-b-data');
  const c = rows('project-c-data');
  const records = [num(a[0][1]), num(b[0][1]), num(c[5][1])];
  const projects = [
    ['A', 'Reconstructed validation', a[3][1] + ' accuracy',
      'The four-class model made ' + a[1][1] + ' correct predictions on ' + a[0][1] + ' validation images.'],
    ['B', 'Pneumonia detection', b[3][1] + ' test AUROC',
      'Only ' + b[1][1] + ' of the ' + b[0][1] + ' prediction records belong to the test set used for this metric.'],
    ['C', 'Eight thoracic findings', rows('auroc-data').at(-1)[2] + ' macro AUROC',
      'The ' + c[5][1] + ' test records support separate evaluations for classification and progression.']
  ];
  choices('project-choice', index => {
    const [letter, title, score, text] = projects[index];
    get('.record-strip').replaceChildren(...records.map((n, i) => {
      const segment = el('span', projects[i][0], index === i ? 'selected' : '');
      segment.style.flexGrow = n;
      return segment;
    }));
    get('.record-counts').replaceChildren(...records.map((n, i) =>
      el('span', projects[i][0] + ' · ' + count(n), index === i ? 'selected' : '')));
    get('.project-readout').replaceChildren(el('span', title), el('strong', score), el('p', text));
    const link = byId('open-project');
    link.href = '#project-' + letter.toLowerCase();
    link.textContent = 'Read Project ' + letter;
  });

  const matrix = rows('matrix-data');
  const categories = matrix.map(row => row[0]);
  const misses = matrix.map((row, i) => sum(row.slice(1).map(num)) - num(row[i + 1]));
  choices('actual-choice', index => {
    const values = matrix[index].slice(1).map(num);
    const total = sum(values);
    byId('class-bars').replaceChildren(...values.map((value, i) =>
      bar(categories[i], count(value) + ' · ' + percent(value / total), value / total, i === index)));
    stats('class-stats', [['Images', count(total)], ['Correct', count(values[index])], ['Errors', misses[index]]]);
    const wrong = values.map((v, i) => i === index ? 0 : v);
    const most = Math.max(...wrong);
    byId('class-result').textContent = categories[index] + ' accounts for ' + percent(misses[index] / sum(misses)) +
      ' of all ' + sum(misses) + ' errors. The most frequent wrong prediction was ' +
      categories[wrong.indexOf(most)] + ' (' + most + ' images).';
  }, categories, 2);

  // Sliders store hundredths. Use half-hundredths for endpoint averages and exact threshold tests.
  function probability(id) {
    const value = Number(byId(id).value);
    const label = (value / 100).toFixed(2);
    get('output[for="' + id + '"]').value = label;
    byId(id).setAttribute('aria-valuetext', label);
    return value;
  }
  function changeText(value) {
    const places = value % 2 ? 3 : 2;
    return (value > 0 ? '+' : value < 0 ? '−' : '') + (Math.abs(value) / 200).toFixed(places);
  }
  function labelFor(value, stable = 'Stable') {
    if (value <= -30) return 'Improved';
    if (value >= 30) return 'Worsened';
    return stable;
  }
  function scale(id, changes) {
    const root = byId(id);
    const track = el('div', undefined, 'change-track');
    for (const value of changes) {
      const marker = el('i');
      marker.style.left = (50 + value / 4) + '%';
      track.append(marker);
    }
    const ticks = el('div', undefined, 'change-ticks');
    for (const [position, label] of [[0, '−1'], [42.5, '−0.15'], [57.5, '+0.15'], [100, '+1']]) {
      const tick = el('span', label);
      tick.style.left = position + '%';
      ticks.append(tick);
    }
    root.replaceChildren(track, ticks);
  }
  function renderScans() {
    const first = probability('scan-first');
    const last = probability('scan-last');
    const single = byId('scan-last').disabled;
    const change = (last - first) * 2;
    byId('direct-scale').hidden = single;
    if (!single) scale('direct-scale', [change]);
    byId('trajectory-result').textContent = single
      ? 'Single scan. A second scan is required to calculate a probability change.'
      : 'Direct change ' + changeText(change) + ' · ' + labelFor(change, 'Stable or uncertain') +
        '. The rule includes changes exactly at −0.15 and +0.15.';
  }
  choices('scan-choice', index => {
    byId('scan-last').disabled = index === 1;
    byId('scan-last').parentElement.hidden = index === 1;
    renderScans();
  });
  for (const id of ['scan-first', 'scan-last']) byId(id).addEventListener('input', renderScans);

  const trajectories = rows('trajectory-data').slice(0, -1);
  choices('patient-choice', index => {
    const subset = trajectories.slice(index);
    const total = sum(subset.map(row => num(row[1])));
    const crossed = sum(trajectories.slice(2).map(row => num(row[1])));
    byId('patient-bars').replaceChildren(...subset.map(([name, amount], i) =>
      bar(name, amount + ' · ' + percent(num(amount) / total), num(amount) / total, i + index >= 2)));
    byId('patient-result').textContent = index
      ? crossed + ' of ' + count(total) + ' patients with multiple scans crossed the threshold (' + percent(crossed / total) + ').'
      : 'Of ' + count(total) + ' patients, ' + trajectories[0][1] + ' had only one scan. A change could be measured for the remaining ' +
        count(total - num(trajectories[0][1])) + '.';
  });

  function renderEndpoint() {
    const first = probability('first-study');
    const last = probability('last-study');
    const two = byId('middle-study').disabled;
    const previous = two ? first : probability('middle-study');
    const direct = (last - first) * 2;
    const average = previous + last - 2 * first;
    const p = n => (n / 100).toFixed(2);
    get('.endpoint-expression').textContent = '(' + p(previous) + ' + ' + p(last) + ') ÷ 2 − ' + p(first) + ' = ' + changeText(average);
    scale('averaged-scale', [direct, average]);
    stats('endpoint-stats', [['Direct change', changeText(direct)], ['Averaged change', changeText(average)], ['Model label', labelFor(average)]]);
    byId('endpoint-result').textContent = 'The direct rule gives “' + labelFor(direct) + '”. ' +
      (two ? 'Including the first study in the endpoint halves the change. A direct change of at least 0.30 in either direction reaches the threshold.'
        : 'The middle and final studies form the endpoint. Changing the middle study leaves the direct change unchanged.');
  }
  const examples = rows('endpoint-data');
  function setStudies(index) {
    byId('middle-study').parentElement.hidden = index === 0;
    byId('middle-study').disabled = index === 0;
    renderEndpoint();
  }
  const chooseStudies = choices('study-count', setStudies);
  const resetExample = choices('endpoint-preset', index => {
    const [first, last] = examples[index];
    byId('first-study').value = Math.round(num(first) * 100);
    byId('middle-study').value = Math.round(num(last) * 100);
    byId('last-study').value = Math.round(num(last) * 100);
    chooseStudies(0);
  }, examples.map(row => row[0] + ' → ' + row[1]));
  byId('study-count').addEventListener('click', () => resetExample(-1));
  for (const id of ['first-study', 'middle-study', 'last-study']) {
    byId(id).addEventListener('input', () => { resetExample(-1); renderEndpoint(); });
  }

  // A finding can have a different rank on the other task. Keep the selected finding on sort.
  const findings = rows('agreement-data').slice(0, -1);
  const ranking = column => [...findings].sort((a, b) => num(b[column]) - num(a[column]));
  const orders = [ranking(1), ranking(2)];
  let currentFinding = findings.find(row => row[0] === 'Atelectasis') || findings[0];
  function selectFinding(row) {
    currentFinding = row;
    for (const control of byId('finding-bars').children) {
      control.setAttribute('aria-pressed', String(control.dataset.name === row[0]));
    }
    const rank = orders.map(order => order.indexOf(row) + 1);
    byId('finding-result').textContent = row[0] + ' ranks ' + rank[0] + ' of 8 for image classification (AUROC ' +
      row[1] + ') and ' + rank[1] + ' of 8 for resolution agreement (F1 ' + row[2] + ').';
  }
  choices('finding-choice', index => {
    byId('finding-bars').replaceChildren(...orders[index].map((row, i) => {
      const [name] = row;
      const score = row[index + 1];
      const control = button();
      control.dataset.name = name;
      bar((i + 1) + '. ' + name, score, num(score), false, control);
      control.addEventListener('click', () => selectFinding(row));
      return control;
    }));
    selectFinding(currentFinding);
  });

  const comparison = rows('reproduction-data');
  choices('uncertainty-choice', index => {
    const steps = ['Positive · 1', index ? 'Uncertain → 0' : 'Uncertain → missing',
      index ? 'Apparent resolution' : 'Only one valid observation'];
    get('.label-track').replaceChildren(...steps.map(text => el('span', text)));
    byId('policy-result').textContent = index
      ? 'The zero supplies a negative follow-up label. The algorithm now counts a transition from positive to negative.'
      : 'The uncertain observation is excluded. One valid observation cannot establish a transition.';
    byId('resolution-bars').replaceChildren(...comparison.slice(0, 2).map(([name, value], i) =>
      bar(name, value, num(value) / num(comparison[1][1]), i === index)));
  });

  // Integer units keep an exact count or the fourth decimal place of a benchmark.
  const targets = rows('target-data');
  const select = byId('check-target');
  targets.forEach(([label], i) => select.add(new Option(label, i)));
  function trial() {
    let offset = 0;
    const [, reference, tolerance] = targets[select.selectedIndex];
    const exact = tolerance === 'Exact';
    const units = exact ? 1 : 10000;
    const baseline = Math.round(num(reference) * units);
    const limit = exact ? 0 : Math.round(num(tolerance.replace('±', '')) * units);
    const format = n => exact ? count(n) : (n / units).toFixed(4);
    const choice = byId('trial-choice').children;
    choice[1].hidden = exact;
    choice[2].textContent = exact ? 'One extra record' : 'Outside limit';
    const steps = [0, limit, limit + 1];
    function show(value) {
      offset = Math.max(-baseline, exact ? value : Math.min(units - baseline, value));
      const pass = Math.abs(offset) <= limit;
      stats('check-stats', [['Reference', reference], ['Tolerance', tolerance], ['Difference', format(Math.abs(offset))]]);
      byId('trial-value').textContent = format(baseline + offset);
      byId('trial-minus').disabled = baseline + offset === 0;
      byId('trial-plus').disabled = !exact && baseline + offset === units;
      const condition = exact ? 'Only the reference count passes.' :
        'The accepted range is ' + format(baseline - limit) + ' to ' + format(baseline + limit) + ', inclusive.';
      const result = byId('check-result');
      result.textContent = (pass ? 'PASS' : 'FAIL') + ' · ' + condition;
      result.classList.toggle('failed', !pass);
      steps.forEach((step, i) => choice[i].setAttribute('aria-pressed', String(step === offset && !choice[i].hidden)));
    }
    byId('trial-minus').onclick = () => show(offset - 1);
    byId('trial-plus').onclick = () => show(offset + 1);
    steps.forEach((step, i) => { choice[i].onclick = () => show(step); });
    show(0);
  }
  select.addEventListener('change', trial);
  trial();

  article.querySelectorAll('.study-demo').forEach(figure => { figure.hidden = false; });
})();
