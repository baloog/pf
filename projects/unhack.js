// Every example uses the article's illustrative data. No tracking, storage or API calls.
(() => {
  const article = document.querySelector('.timeless-story');
  const get = selector => article.querySelector(selector);
  const all = selector => Array.from(article.querySelectorAll(selector));
  const digits = value => String(value).padStart(2, '0');

  function duration(minutes) {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return (hours ? hours + 'h' : '') + (hours && rest ? ' ' : '') + (rest || !hours ? rest + 'm' : '');
  }

  function bindRange(input, render) {
    const refresh = () => render(input.valueAsNumber);
    input.addEventListener('input', refresh);
    refresh();
    return value => {
      input.value = value;
      refresh();
    };
  }

  function selectButton(buttons, active) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
  }

  // The same rules drive the preview and the three-second polling example.
  const dailyLimit = 30;
  const statusFor = minutes => minutes >= dailyLimit ? 'over' : minutes >= dailyLimit * 0.7 ? 'near' : 'within';
  const limit = get('#limit-enabled');
  const minutes = get('#minutes');
  const reminder = level => get('#' + level + '-message').textContent;
  const setTime = bindRange(minutes, value => {
    const status = limit.checked ? statusFor(value) : 'off';
    const percent = Math.round(100 * value / dailyLimit);
    const remaining = dailyLimit - value;
    get('output[for="minutes"]').textContent = value + ' min';
    minutes.setAttribute('aria-valuetext', value + ' minutes');
    get('#limit-percent').textContent = limit.checked ? percent + '%' : value + 'm';
    get('.time-dial span').textContent = limit.checked ? 'of daily limit' : 'tracked';
    get('.dial-used').setAttribute('stroke-dasharray', (limit.checked ? Math.min(100, percent) : 0) + ' 100');
    get('#coach').dataset.state = status;
    const titles = {
      off: 'No limit set',
      within: remaining + ' minutes left',
      near: 'Early reminder · ' + remaining + (remaining === 1 ? ' minute left' : ' minutes left'),
      over: remaining === 0 ? 'Daily limit reached' : -remaining + (remaining === -1 ? ' minute over' : ' minutes over')
    };
    get('.coach-message strong').textContent = titles[status];
    get('.coach-message span').textContent = status === 'off' ? 'Keep tracking without sending reminders.'
      : status === 'within' ? 'No reminder yet. The first one comes at 21 minutes.' : reminder(status);
  });
  limit.addEventListener('change', () => setTime(minutes.value));
  all('[data-minute]').forEach(button => button.addEventListener('click', () => setTime(button.dataset.minute)));
  get('#coach').hidden = false;

  // Replay the five sessions. The last instant of a session shows its closing total.
  const sessions = [];
  let elapsed = 0;
  for (const row of all('.history tbody tr')) {
    const name = row.cells[0].textContent;
    const length = parseInt(row.cells[3].textContent, 10);
    const segment = document.createElement('span');
    segment.style.flex = String(length);
    segment.dataset.app = name;
    get('.session-strip').append(segment);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name + ' · ' + length + 'm';
    button.setAttribute('aria-label', name + ' from ' + row.cells[1].textContent + ' to ' + row.cells[2].textContent);
    get('.session-buttons').append(button);
    sessions.push({ name, button, start: elapsed, end: elapsed + length, segment });
    elapsed += length;
  }
  const clock = get('#clock');
  clock.max = elapsed;
  const setClock = bindRange(clock, value => {
    const time = (9 + Math.floor(value / 60)) + ':' + digits(value % 60) + ' AM';
    const active = sessions.find(item => value <= item.end);
    let completed = 0;
    for (const session of sessions) {
      if (session.end <= active.start && session.name === active.name) completed += session.end - session.start;
      session.segment.classList.toggle('current', session === active);
      session.button.setAttribute('aria-pressed', String(session === active));
    }
    const live = value - active.start;
    get('output[for="clock"]').textContent = time;
    clock.setAttribute('aria-valuetext', time + ', ' + active.name);
    get('.playhead').style.left = value / elapsed * 100 + '%';
    get('.replay-stats strong').textContent = active.name + ' · session ' + (sessions.indexOf(active) + 1);
    const values = [completed, live, completed + live];
    all('.replay-stats dd').forEach((cell, i) => { cell.textContent = values[i] + ' min'; });
  });
  sessions.forEach(session => session.button.addEventListener('click', () => setClock(session.end)));
  get('#replay').hidden = false;

  // Stepping back replays the history from scratch, so alerts never accumulate across retries.
  const checks = [1257, 1260, 1263, 1797, 1800, 1803];
  const back = get('[data-step="-1"]');
  const forward = get('[data-step="1"]');
  let position = 0;
  const markers = checks.map(() => get('.checkpoints').appendChild(document.createElement('span')));
  function showCheck(index) {
    position = index;
    const seconds = checks[index];
    const stage = statusFor(seconds / 60);
    const sent = new Set(checks.slice(0, index).map(s => statusFor(s / 60)));
    sent.delete('within');
    const newAlert = stage !== 'within' && !sent.has(stage);
    if (newAlert) sent.add(stage);
    get('.event-result time').textContent = Math.floor(seconds / 60) + ':' + digits(seconds % 60);
    get('.event-result strong').textContent = newAlert ? (stage === 'near' ? 'Send early reminder' : 'Send limit reminder')
      : stage === 'within' ? 'Still below 70%' : 'Already reminded';
    get('.event-result span').textContent = (newAlert ? 'New threshold reached. ' : 'No notification. ') +
      sent.size + (sent.size === 1 ? ' reminder sent.' : ' reminders sent.');
    markers.forEach((mark, i) => mark.classList.toggle('checked', i <= index));
    back.disabled = !index;
    forward.textContent = index === checks.length - 1 ? 'Restart' : index === 2 ? 'Jump to 29:57' : 'Next check';
  }
  back.addEventListener('click', () => showCheck(position - 1));
  forward.addEventListener('click', () => showCheck((position + 1) % checks.length));
  showCheck(0);
  get('#alert-demo').hidden = false;

  // Reuse the weekly table for the bar chart, ring and time-saving calculation.
  const apps = all('.week-data tbody tr').map((row, i) => {
    const name = row.cells[0].textContent;
    const [hours, minutes] = row.cells[1].textContent.match(/\d+/g).map(Number);
    const button = document.createElement('button');
    button.type = 'button';
    button.style.setProperty('--series', 'var(--app-' + i + ')');
    const app = document.createElement('span');
    app.textContent = name;
    const bar = document.createElement('i');
    const amount = document.createElement('b');
    button.append(app, bar, amount);
    get('.week-bars').append(button);
    button.addEventListener('click', () => showWeek(i));
    return { name, button, amount, minutes: hours * 60 + minutes };
  });
  const total = apps.reduce((sum, app) => sum + app.minutes, 0);
  const longest = Math.max(...apps.map(app => app.minutes));
  const views = all('.view-choices button');
  let selected = 0;
  let shares = false;
  function showWeek(index) {
    selected = index;
    selectButton(views, views[Number(shares)]);
    get('.week-chart').classList.toggle('shares', shares);
    let start = 0;
    const arcs = apps.map(({ name, button, amount, minutes }, i) => {
      const percent = 100 * minutes / total;
      const fraction = percent.toFixed(1) + '%';
      amount.textContent = shares ? fraction : duration(minutes);
      button.setAttribute('aria-pressed', String(i === index));
      button.style.setProperty('--length', (100 * minutes / longest) + '%');
      if (i === index) {
        get('.week-readout').textContent = name + ' accounted for ' + duration(minutes) + ' of ' + duration(total) + ' (' + fraction + ').';
      }
      const arc = 'var(--app-' + i + ') ' + start + '% ' + (start + percent) + '%';
      start += percent;
      return arc;
    });
    get('.week-ring strong').textContent = duration(total);
    get('.week-ring').style.background = 'conic-gradient(' + arcs.join(',') + ')';
  }
  views.forEach((button, i) => button.addEventListener('click', () => { shares = i === 1; showWeek(selected); }));
  showWeek(0);
  get('#weekly').hidden = false;

  const setVisits = bindRange(get('#visits'), count => {
    get('output[for="visits"]').textContent = count;
    const average = Math.round(120 * 60 / count);
    const remainder = average % 60;
    const averageText = Math.floor(average / 60) + ' min' + (remainder ? ' ' + remainder + ' sec' : '');
    get('.visit-marks').replaceChildren(...Array.from({ length: count }, () => document.createElement('i')));
    get('.visit-summary').textContent = count + ' visits averaging ' + averageText + ' each. The total stays at 120 minutes.';
  });
  all('[data-visits]').forEach(button => button.addEventListener('click', () => setVisits(button.dataset.visits)));
  get('#visit-demo').hidden = false;

  const instagram = apps.find(app => app.name === 'Instagram');
  bindRange(get('#saved-minutes'), daily => {
    const saved = daily * 7;
    get('output[for="saved-minutes"]').textContent = daily + ' min';
    get('.time-balance span').style.width = (100 * saved / instagram.minutes) + '%';
    get('.savings-stats dd').textContent = duration(instagram.minutes - saved);
    get('.savings-stats div:last-child dd').textContent = duration(saved);
  });
  get('#savings').hidden = false;
  get('.experiment-links').hidden = false;

  // Keep the two on-demand audio examples from talking over each other.
  const clips = all('.voice-preview audio');
  clips.forEach(clip => clip.addEventListener('play', () => {
    clips.forEach(other => {
      if (other !== clip) other.pause();
    });
  }));
})();
