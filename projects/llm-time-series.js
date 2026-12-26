// Illustrations and table views for the benchmark. No model or external service runs here.
(() => {
  const article = document.querySelector('.series-story');
  if (!article) return;

  const get = (selector, root = article) => root.querySelector(selector);
  const all = (selector, root = article) => Array.from(root.querySelectorAll(selector));
  const rows = id => all('#' + id + ' tbody tr').map(row =>
    Array.from(row.cells, cell => cell.textContent.trim()));
  const numbers = math => all('mn', math).map(number => Number(number.textContent));
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // Each button group makes one selection. Preserve the other controls on redraw.
  function demo(id, render) {
    const root = get('#' + id + '-lab');
    const groups = all('.study-options:not(.lag-choices)', root);
    const slider = get('input[type="range"]', root);
    const choices = groups.map(() => 0);
    function update() {
      const value = slider ? Number(slider.value) : null;
      get('.study-result', root).textContent = render(root, choices, value);
      if (slider) slider.setAttribute('aria-valuetext', get('output', root).textContent);
    }
    groups.forEach((group, index) => {
      const buttons = all('button', group);
      buttons.forEach((button, selected) => button.addEventListener('click', () => {
        choices[index] = selected;
        buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === selected)));
        update();
      }));
    });
    if (slider) slider.addEventListener('input', update);
    update();
    root.hidden = false;
  }

  function stats(root, entries) {
    get('.study-stats', root).replaceChildren(...entries.map(([label, value]) => {
      const cell = node('div');
      cell.append(node('span', '', label), node('strong', '', value));
      return cell;
    }));
  }

  // The SVG holds only strokes. HTML labels keep their size on narrow screens.
  function plot(root, series, ticks, count, steps) {
    const area = get('.signal-plot', root);
    const x = i => 100 * i / (count - 1);
    const y = v => 100 * (ticks.at(-1) - v) / (ticks.at(-1) - ticks[0]);
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    area.replaceChildren(svg);
    for (const tick of ticks) {
      const label = node('span', 'signal-scale', tick);
      label.style.top = y(tick) + '%';
      area.append(label);
    }
    for (const step of steps) {
      const label = node('span', 'signal-index', step);
      label.style.left = x(step - 1) + '%';
      area.append(label);
    }
    series.forEach(({ values, offset = 0 }, lineIndex) => {
      const line = document.createElementNS(namespace, 'polyline');
      line.setAttribute('points', values.map((v, i) => x(i + offset) + ',' + y(v)).join(' '));
      svg.append(line);
      if (count > 10) return;
      values.forEach((v, i) => {
        if (lineIndex && !i) return;
        const point = node('i', lineIndex ? 'projected' : '');
        point.style.left = x(i + offset) + '%';
        point.style.top = y(v) + '%';
        area.append(point);
      });
    });
  }

  const sequences = all('#idea .story-equation').map(numbers);
  demo('next', (root, [index, rule]) => {
    const values = sequences[index];
    const last = values.at(-1);
    const delta = last - values.at(-2);
    const prediction = rule ? last + delta : last;
    const count = values.length + 1;
    plot(root, [{ values }, { values: [last, prediction], offset: count - 2 }],
      index ? [0, 0.2, 0.4, 0.6, 0.8] : [0, 3, 6, 9, 12], count,
      Array.from({ length: count }, (_, i) => i + 1));
    const fmt = value => value.toFixed(index ? 2 : 0);
    return 'Step ' + count + ' projects to ' + fmt(prediction) + '. ' + (rule
      ? 'The last two observations differ by ' + fmt(Math.abs(delta)) + '. Apply that ' +
        (delta > 0 ? 'increase' : 'decrease') + ' once more.'
      : 'This rule repeats the last measurement and ignores the earlier observations.');
  });

  // Keep the disturbance fixed so the waveform and amplitude can be compared.
  const disturbances = Array.from({ length: 50 }, (_, i) => {
    const sample = Math.sin((i + 1) * 93.71) * 12531.17;
    return 2 * (sample - Math.floor(sample)) - 1;
  });
  const waves = [
    phase => Math.sin(phase),
    phase => Math.sin(phase) >= 0 ? 1 : -1,
    phase => 2 * Math.asin(Math.sin(phase)) / Math.PI
  ];
  const families = rows('waveforms');
  demo('wave', (root, [family], amplitude) => {
    const values = disturbances.map((_, i) => waves[family]((i + 0.5) * Math.PI / 10));
    const noisy = values.map((value, i) => value + disturbances[i] * amplitude / 100);
    plot(root, [{ values }, { values: noisy }], [-2, -1, 0, 1, 2], 50, [1, 10, 20, 30, 40, 50]);
    get('output', root).textContent = amplitude + '%';
    return 'Class ' + families[family][0] + ' · ' + families[family][1] + '. ' +
      families[family][2] + '. ' + (amplitude ? 'Noise can shift a point by up to ' + (amplitude / 100).toFixed(2) +
        ' units.' : 'With no noise, the two traces coincide.');
  });

  const observations = numbers(get('#windows .story-equation'));
  const windows = rows('windows-data');
  demo('window', (root, _, example) => {
    const first = example - 1;
    const target = first + observations.length - windows.length;
    get('.window-values', root).replaceChildren(...observations.map((value, i) => {
      const state = i === target ? 'target' : i >= first && i < target ? 'history' : '';
      return node('span', state, value);
    }));
    get('output', root).textContent = example + ' of ' + windows.length;
    return 'Use ' + windows[first][0] + ' to predict ' + windows[first][1] +
      '. The target is outside the input window.';
  });

  // Work in hundredths to preserve the exact boundaries shown in the article.
  const bins = rows('intervals').map(([range, letter]) => ({
    range, letter, upper: Math.round(100 * Number(range.split('–')[1]))
  }));
  const original = numbers(get('#tokens .story-equation')).map(x => Math.round(x * 100));
  demo('token', (root, _, last) => {
    const values = [...original.slice(0, -1), last];
    const tokens = values.map(v => bins.find(bin => v <= bin.upper));
    get('.token-values', root).replaceChildren(...values.map((value, i) => {
      const item = node('div');
      item.append(node('span', '', (value / 100).toFixed(2)), node('strong', '', tokens[i].letter));
      return item;
    }));
    const active = tokens.at(-1);
    get('.token-bins', root).replaceChildren(...bins.map(bin =>
      node('span', bin === active ? 'current' : '', bin.letter)));
    get('output', root).textContent = (last / 100).toFixed(2);
    return 'The final value falls in ' + active.range + ', so the sequence becomes ' +
      tokens.map(token => token.letter).join(' ') + '. ' +
      (active.letter === 'E' ? 'Both 0.81 and 0.99 map to E.' : 'Moving within the same interval leaves the token unchanged.');
  });

  function track(value, max) {
    const bar = node('div', 'bar-track');
    bar.setAttribute('aria-hidden', 'true');
    const fill = node('span');
    fill.style.width = 100 * parseFloat(value) / max + '%';
    bar.append(fill);
    return bar;
  }

  function comparison(root, tableId, column, max, smaller) {
    const entries = rows(tableId).map(row => [row[0], row[column]]);
    const scores = entries.map(row => parseFloat(row[1]));
    const best = smaller ? Math.min(...scores) : Math.max(...scores);
    const leaders = entries.filter((_, i) => scores[i] === best);
    get('.study-bars', root).replaceChildren(...entries.map(([label, value], i) => {
      const leads = scores[i] === best;
      const row = node('div', leads ? 'bar-row leader' : 'bar-row');
      row.append(node('span', '', label), node('strong', '', value), track(value, max));
      return row;
    }));
    return leaders.map(([label]) => label).join(' and ') +
      (leaders.length > 1 ? ' tie at ' : ' leads at ') + leaders[0][1] + '. ';
  }

  demo('runs', (root, [run, metric]) => {
    const id = ['individual', 'aggregate', 'demand-errors'][run];
    const leader = comparison(root, id, metric + 1, metric ? 0.16 : 0.12, true);
    return leader + [
      'These are the individual synthetic forecasting experiments.',
      'This is a separate aggregate run. The LSTM score changed between runs.',
      'This run uses weather and electricity measurements. Prompt Design is an offline numerical heuristic.'
    ][run];
  });

  const originalRules = rows('original-rules');
  const revisedRules = rows('revised-rules');
  demo('prompt', (root, [metric]) => {
    const max = metric ? 100 : 0.6;
    get('.paired-bars', root).replaceChildren(...originalRules.map((row, i) => {
      const pair = node('div', 'rule-pair');
      pair.append(node('strong', '', row[0]));
      const values = [row[metric ? 3 : 1], revisedRules[i][metric + 1]];
      values.forEach((value, k) => {
        const line = node('div');
        line.append(node('span', '', k ? 'Revised' : 'Original'), track(value, max), node('span', '', value));
        pair.append(line);
      });
      return pair;
    }));
    return metric
      ? 'Higher accuracy is better. Every revised strategy lost accuracy. Two fell below the 33.33% uniform random reference.'
      : 'Lower MAE is better. All three revisions increased error. The original multi-step rules scored 0.1448.';
  });

  demo('architecture', (root, [metric]) => {
    const leader = comparison(root, 'architecture-data', metric + 1, [100, 1, 0.25, 0.25][metric], metric >= 2);
    return leader + (metric < 2
      ? 'Higher scores indicate better waveform classification.'
      : 'Lower error indicates better forecasting of the next observation.');
  });

  demo('classes', (root, [task, metric]) => {
    const leader = comparison(root, task ? 'demand-classes' : 'synthetic-classes', metric + 1, metric ? 1 : 100, false);
    return leader + (task
      ? 'The classes are low, medium and high electricity consumption.'
      : 'The classes are sinusoidal, square and triangular waveforms.');
  });

  // Only show reported positions. The rest of the 50-step strip has no score.
  const shap = rows('shap-data');
  const peaks = rows('peaks');
  demo('lags', (root, [attention]) => {
    const data = attention ? peaks : shap;
    const positions = data.map(row => attention ? Number(row[1]) : 51 - Number(row[1].split('−')[1]));
    const strip = get('.lag-strip', root);
    const labels = get('.lag-labels', root);
    const controls = get('.lag-choices', root);
    const marks = Array.from({ length: 50 }, (_, i) =>
      node('span', positions.includes(i + 1) ? 'reported' : ''));
    strip.replaceChildren(...marks);
    labels.replaceChildren(...(attention ? ['Position 1', 'Position 50'] : ['t−50', 't−1'])
      .map(label => node('span', '', label)));
    function select(index) {
      const [name, position, value] = data[index];
      all('button', controls).forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      marks.forEach((mark, i) => mark.classList.toggle('current', i + 1 === positions[index]));
      stats(root, attention
        ? [['Waveform', name.split(' — ')[1]], ['Position', position], ['Weight', value]]
        : [['SHAP rank', name], ['Time step', position], ['Mean |SHAP|', value]]);
      return attention
        ? name + ' peaks at position ' + position + ' with weight ' + value + '. An attention peak alone cannot explain a prediction.'
        : 'Rank ' + name + ' is ' + position + ' with mean absolute SHAP value ' + value + '. Distance from the target alone does not establish a cycle.';
    }
    controls.replaceChildren(...data.map((row, i) => {
      const button = node('button', '', attention ? row[0].split(' — ')[1] : row[1]);
      button.type = 'button';
      button.addEventListener('click', () => {
        get('.study-result', root).textContent = select(i);
      });
      return button;
    }));
    return select(0);
  });

  const folds = rows('folds');
  demo('walk', (root, _, fold) => {
    const [, train, test] = folds[fold - 1];
    const end = range => Number(range.split('–')[1]);
    const count = end(folds.at(-1)[2]);
    const cutoff = end(train);
    const track = get('.walk-track', root);
    track.style.setProperty('--cutoff', 100 * cutoff / count + '%');
    track.style.setProperty('--end', 100 * end(test) / count + '%');
    get('output', root).textContent = fold + ' of ' + folds.length;
    stats(root, [['Training', train], ['Testing', test], ['Future points', count - end(test)]]);
    return 'Train on observations ' + train + ' and test on ' + test + '. ' +
      (fold < folds.length ? 'The next fold adds this test period to the training history.' : 'This fold tests the final 100 observations.');
  });

  get('.study-links').hidden = false;
})();
