// The article tables hold the reported values. The demos below only use their aggregates.
(function () {
  const byId = id => document.getElementById(id);
  const rows = id => Array.from(byId(id + '-data').querySelectorAll('tbody tr'),
    row => Array.from(row.cells, cell => cell.textContent.trim()));

  function options(id, initial, change) {
    const buttons = Array.from(byId(id).querySelectorAll('button'));
    function mark(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      mark(i);
      change(i);
    }));
    mark(initial);
    return mark;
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

  function bars(id, values, maximum) {
    byId(id + '-bars').replaceChildren(...values.map(([title, label, value]) => {
      const row = document.createElement('div');
      row.className = 'bar-row';
      const caption = document.createElement('span');
      caption.textContent = title;
      const number = document.createElement('strong');
      number.textContent = label;
      const track = document.createElement('div');
      track.className = 'bar-track';
      track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      fill.style.width = value / maximum * 100 + '%';
      track.append(fill);
      row.append(caption, number, track);
      return row;
    }));
  }

  // Match each stored PCA/t-SNE pair to the results row linking to it.
  const viewer = byId('projection-viewer');
  const results = rows('experiments');
  const pairs = Array.from(viewer.querySelectorAll('.plot-pair'));
  const runData = new Map(Array.from(byId('experiments-data').querySelectorAll('tbody a'),
    (link, i) => [link.hash.slice(1), results[i]]));
  const methods = ['kmeans', 'gmm', 'agglo', 'dbscan'];
  let method = 0;
  let k = 3;

  const markMethod = options('plot-method', method, i => { method = i; displayRun(); });
  const markK = options('plot-k', k - 2, i => { k = i + 2; displayRun(); });
  function displayRun() {
    const noise = methods[method] === 'dbscan';
    const id = 'plots-' + methods[method] + '_k' + (noise ? -1 : k);
    const [name, count, silhouette, davies, calinski, gap] = runData.get(id);
    markMethod(method);
    markK(k - 2);
    viewer.querySelector('.k-selection').hidden = noise;
    pairs.forEach(pair => { pair.hidden = pair.id !== id; });
    stats('plot', noise
      ? [['Clusters', '0'], ['Noise', '297'], ['Noise share', '100%']]
      : [['Silhouette ↑', silhouette], ['Davies–Bouldin ↓', davies], ['Calinski–Harabasz ↑', calinski]]);
    let note = 'The gap compares the highest and lowest positive-label percentages after fitting.';
    if (method === 0 && k === 3) note = 'The groups contain 87, 77 and 133 records. Their labels were withheld during clustering.';
    if (method === 1 && k === 4) note = 'One component contains just six records. Five have positive labels.';
    byId('plot-result').textContent = noise
      ? 'DBSCAN assigned all 297 records to noise (−1). The single color represents that noise label. Cluster metrics are undefined.'
      : name + ' with K = ' + count + ' had a label gap of ' + gap.replace(' pp', ' percentage points') + '. ' + note;
    if (location.hash.startsWith('#plots-') && location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
  }

  // Table links and direct URLs restore the requested pair, even if it was hidden.
  function openRun() {
    const id = location.hash.slice(1);
    if (!runData.has(id)) return;
    const [algorithm, value] = id.slice(6).split('_k');
    method = methods.indexOf(algorithm);
    if (value !== '-1') k = Number(value);
    displayRun();
    viewer.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  byId('plot-controls').hidden = false;
  byId('plot-readout').hidden = false;
  if (runData.has(location.hash.slice(1))) openRun();
  else displayRun();
  window.addEventListener('hashchange', openRun);
  window.addEventListener('load', openRun, { once: true });

  // Without dialog support the links still open the original files.
  const dialog = byId('plot-dialog');
  if (dialog.showModal) {
    const image = dialog.querySelector('img');
    document.querySelectorAll('.plot-image').forEach(anchor => {
      anchor.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        const title = anchor.closest('.plot-pair')?.querySelector('h4').textContent;
        byId('plot-title').textContent = title
          ? anchor.querySelector('span').firstChild.textContent.trim() + ' · ' + title
          : 'K-Means · Shared records across K = 2 and K = 3';
        image.alt = anchor.querySelector('img').alt;
        image.src = anchor.href;
        byId('full-plot').href = anchor.href;
        byId('source-plot').href = anchor.dataset.source;
        dialog.showModal();
      });
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  }

  // A small teaching example using only A, B and C, never patient-level data.
  const records = rows('records').map(row => row.slice(1).map(Number));
  const variables = ['Age', 'Cholesterol', 'Maximum heart rate'];
  const deviations = variables.map((_, i) => {
    const mean = records.reduce((s, r) => s + r[i], 0) / records.length;
    return Math.sqrt(records.reduce((s, r) => s + (r[i] - mean) ** 2, 0) / records.length);
  });
  let pairIndex = 0;
  let scale = false;
  function distance() {
    const [a, b] = [[0, 1], [0, 2], [1, 2]][pairIndex];
    // Centering cancels when subtracting two standardized measurements.
    const squares = variables.map((_, i) => ((records[a][i] - records[b][i]) / (scale ? deviations[i] : 1)) ** 2);
    const sum = squares.reduce((a, b) => a + b);
    bars('distance', squares.map((v, i) => [variables[i], (v * 100 / sum).toFixed(2) + '%', v]), sum);
    const biggest = variables[squares.indexOf(Math.max(...squares))];
    byId('distance-result').textContent = 'Euclidean distance is ' + Math.sqrt(sum).toFixed(2) +
      '. Each bar shows the share of squared distance. ' + biggest + ' contributes the most.';
  }
  options('record-pair', 0, i => { pairIndex = i; distance(); });
  options('scale-mode', 0, i => { scale = i === 1; distance(); });
  distance();

  const profiles = rows('profiles');
  const measure = byId('profile-measure');
  function compareProfiles() {
    const column = Number(measure.value);
    const values = profiles[column].slice(1);
    const labels = column === 7;
    const entries = values.map((value, i) => {
      const counts = labels
        ? profiles[5][i + 1] + '/' + profiles[0][i + 1] + ' positive'
        : profiles[0][i + 1] + ' records';
      return ['Cluster ' + i + ' · ' + counts, value, parseFloat(value)];
    });
    bars('profile', entries, labels ? 100 : Math.max(...values.map(Number)));
    byId('profile-result').textContent = labels
      ? 'The highest and lowest positive rates differ by 47.6 percentage points. These are observed group proportions.'
      : 'The bars start at zero. All three groups were formed using the seven selected variables before the diagnoses were revealed.';
  }
  measure.addEventListener('change', compareProfiles);
  compareProfiles();

  function marks(id, count, filled) {
    byId(id).replaceChildren(...Array.from({ length: count }, (_, i) => {
      const dot = document.createElement('i');
      if (i < filled) dot.className = 'filled';
      return dot;
    }));
  }
  const positives = byId('positives');
  function smallGroup() {
    const value = Number(positives.value);
    const total = Number(positives.max);
    byId('positive-count').textContent = value + ' of ' + total;
    marks('small-grid', total, value);
    byId('small-result').textContent = (100 * value / total).toFixed(2) + '% positive. ' +
      (value === 5 ? 'This is the recorded result.' : 'This is a hypothetical count.') +
      ' One record accounts for 16.67 percentage points.';
  }
  positives.addEventListener('input', smallGroup);
  byId('restore-small').addEventListener('click', () => { positives.value = positives.defaultValue; smallGroup(); });
  smallGroup();

  const eps = byId('epsilon');
  let mismatches = 1;
  function neighborhood() {
    const radius = Number(eps.value);
    const minimum = Math.sqrt(2 * mismatches);
    byId('eps-value').textContent = radius.toFixed(1);
    bars('radius', [['Minimum distance', minimum.toFixed(3), minimum], ['Radius', radius.toFixed(1), radius]], 3);
    byId('radius-result').textContent = minimum > radius
      ? 'The categorical differences alone put these records outside the radius.'
      : 'The pair fits when numerical values match. Additional numerical differences can still put it outside the radius.';
  }
  options('mismatch', 1, i => { mismatches = i; neighborhood(); });
  eps.addEventListener('input', neighborhood);
  neighborhood();

  const classifiers = [rows('logistic'), rows('forest')];
  let model = 0;
  let run = 2;
  function prediction() {
    const baseline = classifiers[model][0];
    const [, count, accuracy, auc] = classifiers[model][run];
    const [correct, total] = count.split('/').map(Number);
    const delta = correct - parseInt(baseline[1], 10);
    const aucDelta = Number(auc) - Number(baseline[3]);
    marks('test-grid', total, correct);
    stats('classifier', [['Correct', count], ['Accuracy', accuracy], ['ROC-AUC', auc]]);
    const change = delta === 0 ? 'the same number of correct predictions' :
      Math.abs(delta) + (delta > 0 ? ' more' : ' fewer') + ' correct prediction';
    const setup = run === 1 ? 'Test features influenced the original clusters. ' : 'Only the training records determined the cluster centers. ';
    byId('classifier-result').textContent = run === 0
      ? 'The baseline used the 13 original predictors without a cluster ID.'
      : setup + 'Compared with baseline, this run had ' + change + '. ROC-AUC ' +
        (aucDelta < 0 ? 'fell' : 'rose') + ' by ' + Math.abs(aucDelta).toFixed(4) + '.';
  }
  options('classifier-type', 0, i => { model = i; prediction(); });
  options('classifier-run', 2, i => { run = i; prediction(); });
  prediction();
  document.querySelectorAll('.cluster-lab').forEach(panel => { panel.hidden = false; });
})();
