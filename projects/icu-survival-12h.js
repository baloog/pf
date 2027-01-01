// Figures and examples use the aggregate results and hypothetical readings in the article.
(function () {
  const get = id => document.getElementById(id);
  const records = name => Array.from(get(name + '-data').querySelectorAll('tbody tr'),
    row => Array.from(row.cells, cell => cell.textContent.trim()));
  const format = value => value.toLocaleString('en-US', { maximumFractionDigits: 1 });

  // The PNG links work on their own. The dialog adds browsing in report order.
  const reader = get('figure-dialog');
  if (reader.showModal) {
    const figures = Array.from(document.querySelectorAll('.research-figure'))
      .sort((a, b) => a.dataset.figure - b.dataset.figure);
    let active = 0;
    function display(index) {
      active = (index + figures.length) % figures.length;
      const figure = figures[active];
      const link = figure.querySelector('.figure-link');
      const image = reader.querySelector('img');
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      get('figure-title').textContent = (active + 1) + ' / ' + figures.length + ' · ' +
        figure.querySelector('figcaption').textContent;
      get('original-png').href = link.href;
      get('source-figure').href = link.dataset.source;
    }
    figures.forEach((figure, index) => {
      const link = figure.querySelector('.figure-link');
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
        event.preventDefault();
        display(index);
        reader.showModal();
      });
    });
    get('previous-figure').addEventListener('click', () => display(active - 1));
    get('next-figure').addEventListener('click', () => display(active + 1));
    reader.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') display(active - 1);
      if (event.key === 'ArrowRight') display(active + 1);
    });
    reader.addEventListener('click', event => {
      if (event.target !== reader) return;
      const box = reader.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) reader.close();
    });
  }

  function element(tag, text, className) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }

  function stats(name, entries) {
    get(name + '-stats').replaceChildren(...entries.map(([label, value]) => {
      const item = element('div');
      item.append(element('strong', value), element('span', label));
      return item;
    }));
  }

  function bars(name, entries, max) {
    get(name + '-bars').replaceChildren(...entries.map(([label, value, amount]) => {
      const bar = element('div', null, 'bar-row');
      const track = element('div', null, 'bar-track');
      track.setAttribute('aria-hidden', 'true');
      const fill = element('span');
      fill.style.width = amount / max * 100 + '%';
      track.append(fill);
      bar.append(element('span', label), element('strong', value), track);
      return bar;
    }));
  }

  function toggle(name, render) {
    const buttons = get(name + '-options').querySelectorAll('button');
    function select(index) {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
      render(index);
    }
    buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
    select(0);
    get(name + '-lab').hidden = false;
  }

  // Two straight, opposing trajectories centered on the same five-reading mean.
  const swing = get('swing');
  const chart = get('trend-chart');
  const mean = Number(records('example').at(-1)[1]);
  function trend() {
    const change = swing.valueAsNumber;
    get('swing-value').textContent = change + ' bpm';
    const slope = (change / 12).toFixed(2);
    const description = change
      ? 'A rises from ' + (mean - change / 2) + ' to ' + (mean + change / 2) + ' bpm. B follows the reverse path.'
      : 'The two lines coincide. Both patients stay at ' + mean + ' bpm.';
    chart.setAttribute('aria-label', 'Illustrative heart rates over 12 hours. ' + description);
    chart.querySelectorAll('polyline').forEach((line, i) => {
      const points = [0, 3, 6, 9, 12].map(hour => {
        const rate = mean + (i ? -1 : 1) * change * (hour - 6) / 12;
        return (46 + hour * 368 / 12) + ',' + (19 + (120 - rate) * 160 / 60);
      });
      line.setAttribute('points', points.join(' '));
    });
    stats('trend', [['Both means', mean + ' bpm'], ['A slope', change ? '+' + slope : slope],
      ['B slope', change ? '−' + slope : slope]]);
    get('trend-result').textContent = description + ' Slopes measure the change in bpm per hour.';
  }
  swing.addEventListener('input', trend);
  trend();
  get('trend-lab').hidden = false;

  const outcomes = records('outcomes');
  const profiles = records('profiles');
  const measures = [outcomes[2], outcomes[3], outcomes[4], ...profiles.slice(1)];
  const units = ['percentage points', 'hours', 'hours', 'bpm', 'breaths/min', 'mmHg'];
  toggle('compare', i => {
    const [metric, first, second] = measures[i];
    const a = parseFloat(first);
    const b = parseFloat(second);
    bars('compare', [['Cluster 0', first, a], ['Cluster 1', second, b]], i === 0 ? 100 : Math.max(a, b));
    get('compare-result').textContent = metric + ' differed by ' + format(Math.abs(a - b)) +
      ' ' + units[i] + ' between the two groups. ' + (i === 0
        ? 'The percentages use ' + outcomes[0][1] + ' and ' + outcomes[0][2] + ' stays respectively.'
        : i < 3 ? 'Duration includes the first 12 hours.' : 'These vital signs helped define the groups.');
  });

  const minutes = get('minutes');
  function interval() {
    const gap = minutes.valueAsNumber;
    const rate = 20 * 60 / gap;
    get('minute-value').textContent = gap;
    bars('interval', [['Chosen interval', format(rate) + ' bpm/h', rate],
      ['One hour apart', '20 bpm/h', 20]], 1200);
    get('interval-result').textContent = 'A 20 bpm rise over ' + gap + (gap === 1 ? ' minute' : ' minutes') +
      ' gives a slope of ' + format(rate) + ' bpm per hour. Two readings cannot tell us how long that change lasted.';
  }
  minutes.addEventListener('input', interval);
  interval();
  get('interval-lab').hidden = false;

  // The third audit question has a smaller denominator. These sets are not additive.
  const checks = [
    [3934, 10418, 'All test stays', 'These test stays belonged to patients with another stay in training. Split by patient before fitting models.'],
    [1063, 10418, 'All test stays', 'These stays shared a hospital admission with training data. They are included in the patient overlap count.'],
    [95, 1272, 'Positive test stays', 'These deaths had already been recorded by hour 12. Eligibility must be checked at the proposed prediction time.']
  ];
  toggle('audit', i => {
    const [count, total, group, message] = checks[i];
    const share = (count / total * 100).toFixed(1) + '%';
    stats('audit', [['Flagged stays', format(count)], [group, format(total)], ['Share', share]]);
    get('audit-lab').querySelector('.audit-track span').style.width = share;
    get('audit-result').textContent = format(count) + ' of ' + format(total) + ' (' + share + '). ' + message;
  });
})();
