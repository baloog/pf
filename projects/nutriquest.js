// NutriQuest article demo. All profile data stays in this page's memory.
(() => {
  const article = document.querySelector('.nutriquest-story');
  if (!article) return;
  const get = (selector, root = article) => root.querySelector(selector);
  const all = (selector, root = article) => Array.from(root.querySelectorAll(selector));
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // The palette follows AVATAR_OPTIONS. All SVG fragments are fixed artwork.
  const tones = {
    Fair: '#ffdcb2', Light: '#eac086', Medium: '#c68642', Dark: '#8d5524', Deep: '#53350a'
  };
  const hair = {
    Buzz: 'M42 80 Q41 24 90 24 Q139 24 138 80 L128 57 Q90 47 52 57Z',
    Pixie: 'M42 85 Q28 53 49 37 L39 33 Q60 16 85 20 Q117 10 133 42 L144 40 Q153 53 136 84 Q129 55 113 45 Q87 69 48 64Z',
    Crew: 'M42 85 Q32 59 44 42 L38 27 L63 29 L60 17 L89 21 L107 12 L120 22 Q150 25 137 85 L123 53 Q91 61 56 52Z',
    Bob: 'M41 106 Q10 46 60 25 Q110 -3 142 50 Q150 86 138 106 L124 57 L117 70 L109 52 L103 68 L57 67 L54 52Z',
    Layered: 'M43 105 Q17 63 39 42 L29 42 Q54 14 87 18 Q151 9 144 82 L133 106 Q136 70 116 45 Q102 63 75 67 L82 55 Q68 67 45 72Z',
    Wavy: 'M43 93 Q14 83 31 62 Q12 34 49 31 Q59 3 94 19 Q122 4 138 37 Q164 49 143 70 Q150 87 134 97 Q145 59 111 48 Q96 70 69 57 Q61 77 42 76Z',
    Straight: 'M41 112 Q22 27 77 19 Q142 4 145 78 L138 118 L127 82 Q122 57 91 42 Q52 50 50 82Z',
    Curly: 'M40 97 Q17 94 26 75 Q4 51 31 39 Q28 11 55 21 Q75 -1 93 17 Q116 0 132 23 Q156 22 151 46 Q176 64 146 79 Q156 97 135 101 L130 76 Q104 76 111 58 Q93 72 80 58 Q60 75 54 60 L46 75Z',
    Braided: 'M41 98 Q13 34 69 22 Q91 10 113 23 Q151 33 138 91 L123 65 Q107 62 89 40 Q71 65 53 65Z'
  };
  const clothes = {
    'T-shirt and jeans': ['#57cfc2', '<path fill="#fff7ca" d="M79 173L90 164L101 173L90 184Z"/>'],
    Hoodie: ['#9b7be8', '<path d="M55 156 Q36 131 68 135 L90 155 L112 135 Q144 131 125 156 L90 167Z" fill="#c7a6ff"/><path d="M77 162V181M103 162V181" stroke="#fff" stroke-width="3"/>'],
    Sweater: ['#ed9864', '<path d="M45 173H135M42 181H138" stroke="#fff5cf" stroke-width="4"/>'],
    Tracksuit: ['#4874b9', '<path d="M45 150L32 184M135 150L148 184M90 158V190" stroke="#bcfff5" stroke-width="5"/>'],
    Jersey: ['#f6c854', '<path fill="#533f9d" d="M78 163H101V169L91 188H83L94 170H78Z"/><path d="M55 144L39 185M125 144L141 185" stroke="#fff" stroke-width="6"/>'],
    'Athletic wear': ['#389788', '<path d="M54 143L89 173L126 143" fill="none" stroke="#c3f7be" stroke-width="6"/>']
  };
  function portrait(player) {
    const skin = tones[player.tone];
    const [fabric, trim] = clothes[player.outfit];
    const style = player.hair;
    const long = ['Straight', 'Wavy', 'Layered', 'Curly', 'Bob'].includes(style);
    const braids = [34, 146].map(x => [95,110,125,140].map(y =>
      `<ellipse cx="${x}" cy="${y}" rx="10" ry="11" fill="#37243d"/>`).join('')).join('');
    return `<svg viewBox="0 0 180 190" aria-hidden="true" fill="none" stroke="#251831" stroke-width="3.5" stroke-linejoin="round">
      <circle cx="90" cy="99" r="78" fill="var(--accent)" fill-opacity=".14" stroke="none"/>
      <path fill="var(--signal)" stroke="none" d="M24 20l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM150 109l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
      ${long ? '<rect x="30" y="49" width="120" height="'+(style==='Bob'?78:116)+'" rx="34" fill="#37243d"/>' : ''}
      ${style === 'Braided' ? braids : ''}
      <path d="M21 188Q23 139 89 136Q154 139 159 188Z" fill="${fabric}"/>
      <path d="M73 123V143Q90 166 107 143V123Z" fill="${skin}"/>
      ${trim}
      <g fill="${skin}">
        <circle cx="43" cy="93" r="12"/><circle cx="137" cy="93" r="12"/>
        <path d="M41 78Q41 29 90 29Q139 29 139 78V96Q139 136 90 137Q41 136 41 96Z"/>
      </g>
      <path d="${hair[style]}" fill="#37243d"/>
      <path d="M56 41Q66 30 83 30" stroke="#725373" stroke-width="5" stroke-linecap="round"/>
      <g fill="#23192d" stroke="none">
        <ellipse cx="68" cy="89" rx="5.6" ry="7.5"/><ellipse cx="112" cy="89" rx="5.6" ry="7.5"/>
        <g fill="white"><circle cx="69.5" cy="87" r="2"/><circle cx="113.5" cy="87" r="2"/></g>
        <g fill="#ff807c" opacity=".5"><ellipse cx="58" cy="103" rx="8" ry="4"/><ellipse cx="122" cy="103" rx="8" ry="4"/></g>
      </g>
      <path d="M61 76Q67 72 74 76M106 76Q113 72 119 76M79 108Q90 119 101 108" stroke-linecap="round"/>
    </svg>`;
  }

  const icons = {
    Apple: '<path fill="#fa6269" d="M32 20C6 5 1 35 15 52Q23 61 32 55Q46 63 54 44C64 15 45 11 32 20Z"/><path d="M32 21Q35 11 28 6"/><path fill="#82d78e" d="M33 16Q37 1 51 6Q47 18 33 16Z"/><path d="M15 32Q14 25 21 24" stroke="#ffe4cc" stroke-width="4"/>',
    Banana: '<path fill="#ffdb5a" d="M9 40Q40 45 43 10L51 12Q61 42 31 55Q17 61 6 45Z"/><path fill="#ffe899" d="M10 40Q47 38 42 11L49 12Q54 43 21 49Z"/><path d="M42 11L41 5L49 5L50 12Z" fill="#95bd51"/>',
    Broccoli: '<path fill="#a7df72" d="M20 55L25 37L11 25L18 19L33 31L49 19L54 24L39 39L41 58Z"/><path fill="#4db573" d="M16 36C-2 35 4 13 19 16C20 2 43 1 46 16C65 12 63 39 47 35Q40 43 31 35Q23 42 16 36Z"/><path d="M24 16Q30 9 37 14" stroke="#adeb94"/>',
    Nuts: '<path fill="#eeb26e" d="M18 30C-3 17 23 1 31 15Q32 24 42 25C64 32 46 58 32 44Q26 33 18 30Z"/><path fill="#dc884b" d="M10 53Q7 31 28 34Q33 53 10 53ZM43 19Q41 7 56 7Q60 21 43 19Z"/><path d="M17 45L22 40M21 20L27 24M35 32L42 38M34 39L38 42"/>',
    Yogurt: '<path d="M32 23L46 6Q55 3 52 12L39 27" fill="#b3dadd"/><path d="M11 19H53L47 55Q32 61 17 55Z" fill="#fff4ed"/><path fill="#9e83e7" d="M11 17H53Q61 20 53 25H11Q3 20 11 17ZM14 33H50L48 47H16Z"/><circle fill="#ff8fb4" cx="32" cy="40" r="7"/>',
    Salmon: '<path fill="#fc946e" d="M5 42C10 11 41 6 55 26L60 41Q35 36 13 53Z"/><path stroke="#ffe2bb" stroke-width="4" d="M17 29L23 42M27 21L34 38M39 20L46 35"/><path fill="#659c9e" d="M10 48Q33 30 60 38L60 45Q35 39 13 55Z"/>',
    Pizza: '<path fill="#ffda62" d="M10 13L55 24L22 58Z"/><path fill="#dc8948" d="M8 21Q3 12 11 9Q40 3 58 25Q61 34 50 32Q32 17 8 21Z"/><g fill="#f36a56"><circle cx="25" cy="30" r="5"/><circle cx="26" cy="45" r="4"/><circle cx="40" cy="32" r="4"/></g>',
    Chocolate: '<rect fill="#a76445" x="14" y="6" width="36" height="51" rx="4"/><path d="M14 22H50M14 38H50M32 6V40"/><path fill="#e78ec6" d="M12 30L30 37L52 28V58H12Z"/><path stroke="#ffead1" d="M21 46H42"/>'
  };
  function foodArt(name) {
    const el = node('span', 'food-art');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 64 64" stroke="#32233d" fill="none" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">' + icons[name] + '</svg>';
    return el;
  }

  // Meals use the five records printed in the article. Only the arcade needs
  // additional calorie values, taken from the standalone game's temp.py.
  const foods = all('#food-records tbody tr').map(row => {
    const [name, ...fields] = Array.from(row.cells, cell => cell.textContent);
    const [calories, protein, carbs, fat, vitamins] = fields.map(Number);
    return { name, calories, protein, carbs, fat, vitamins };
  });
  const foodByName = new Map(foods.map(food => [food.name, food]));
  const nutrientLabels = { calories: 'Calories', protein: 'Protein', carbs: 'Carbs', fat: 'Fat', vitamins: 'Vitamin score' };
  const defaults = { tone: 'Medium', hair: 'Wavy', outfit: 'Hoodie' };
  let player = { name: 'Vignesh', ...defaults, meals: [], gameXP: 0, highScore: 0 };
  let snapshot = null;
  let selection = foods[0];
  const roundToTenth = number => Math.round(number * 10) / 10;

  function foodScore(food) {
    const raw = food.protein * 3 + food.vitamins * 4 - food.fat - Math.max(0, food.carbs - 30) / 2;
    return Math.max(5, roundToTenth(raw));
  }
  function progress(total) {
    let level = 1;
    let xp = total;
    while (xp >= level * 100) {
      xp -= level * 100;
      level++;
    }
    return { level, xp, threshold: level * 100 };
  }
  function totals() {
    const nutrients = { calories: 0, protein: 0, carbs: 0, fat: 0, vitamins: 0 };
    let mealXP = 0;
    for (const name of player.meals) {
      const food = foodByName.get(name);
      mealXP += Math.floor(foodScore(food));
      for (const key of Object.keys(nutrients)) nutrients[key] = roundToTenth(nutrients[key] + food[key]);
    }
    return { nutrients, mealXP, ...progress(mealXP + player.gameXP) };
  }

  function stats(root, entries) {
    root.replaceChildren(...entries.map(([key, value]) => {
      const cell = node('div');
      cell.append(node('span', '', key), node('strong', '', value));
      return cell;
    }));
  }
  function meter(state) {
    const group = node('div', 'level-meter');
    const labels = node('div');
    labels.append(node('strong', '', 'Level ' + state.level),
      node('span', '', state.xp + ' / ' + state.threshold + ' XP'));
    const bar = node('progress');
    bar.max = state.threshold;
    bar.value = state.xp;
    bar.setAttribute('aria-label', 'XP toward level ' + (state.level + 1));
    group.append(labels, bar);
    return group;
  }
  function notification(message, before) {
    const after = totals().level;
    return message + (after > before ? ' Level up! You reached level ' + after + '.' : '');
  }

  function refreshPlayer() {
    const state = totals();
    const image = portrait(player);
    all('.avatar-stage').forEach(el => { el.innerHTML = image; });
    all('.player-status').forEach(el => {
      const avatar = node('span', 'small-portrait');
      avatar.innerHTML = image;
      const details = node('div');
      details.append(node('strong', 'player-title', player.name), meter(state));
      el.replaceChildren(avatar, details);
    });
    stats(get('.player-record'), [['Foods logged', player.meals.length], ['Best score', player.highScore]]);
    get('#meal-names').textContent = player.meals.length ? player.meals.join(' · ') : 'No foods recorded yet.';
    stats(get('#meal-totals'), [...Object.entries(nutrientLabels).map(([k, label]) => [label, state.nutrients[k]]), ['Meal XP', state.mealXP]]);
    get('#undo-food').disabled = !player.meals.length;
    get('#round-best').textContent = player.highScore;
    get('.profile-json code').textContent = JSON.stringify({ ...player, ...state }, null, 2);
    showRules(state.nutrients);
  }

  function syncAvatar() {
    get('#player-name').value = player.name;
    get('#player-hair').value = player.hair;
    get('#player-outfit').value = player.outfit;
    all('.tone-row button').forEach(button => button.setAttribute('aria-pressed', String(button.title === player.tone)));
    refreshPlayer();
  }
  for (const [tone, color] of Object.entries(tones)) {
    const button = node('button');
    button.type = 'button';
    button.title = tone;
    button.setAttribute('aria-label', tone);
    button.style.setProperty('--skin', color);
    button.addEventListener('click', () => {
      player.tone = tone;
      syncAvatar();
    });
    get('.tone-row').append(button);
  }
  get('#player-name').addEventListener('input', event => {
    player.name = event.target.value.trim() || 'Player';
    refreshPlayer();
  });
  for (const key of ['hair', 'outfit']) {
    get('#player-' + key).addEventListener('change', event => {
      player[key] = event.target.value;
      refreshPlayer();
    });
  }
  get('#original-avatar').addEventListener('click', () => {
    Object.assign(player, defaults);
    syncAvatar();
  });

  function preview(food) {
    selection = food;
    all('.food-options button').forEach((button, i) => button.setAttribute('aria-pressed', String(foods[i] === food)));
    const score = foodScore(food);
    const heading = node('strong', '', food.name + ' · ' + Math.floor(score) + ' XP');
    const formula = roundToTenth(food.protein * 3) + ' from protein + ' + (food.vitamins * 4) +
      ' from vitamins − ' + food.fat + ' from fat = ' + score + ' points.';
    get('.food-preview').replaceChildren(heading, node('p', '', formula),
      node('small', '', food.calories + ' calories · ' + food.protein + ' protein · ' +
        food.carbs + ' carbs · ' + food.fat + ' fat · ' + food.vitamins + ' vitamin score'));
    get('#record-food').textContent = 'Record ' + food.name.toLowerCase();
  }
  for (const food of foods) {
    const button = node('button');
    button.type = 'button';
    button.append(foodArt(food.name), node('span', '', food.name));
    button.addEventListener('click', () => preview(food));
    get('.food-options').append(button);
  }
  function record(names) {
    const before = totals();
    player.meals.push(...names);
    const gained = totals().mealXP - before.mealXP;
    get('#meal-result').textContent = notification('Added ' + names.join(', ') + ' for ' + gained + ' XP.', before.level);
    refreshPlayer();
  }
  get('#record-food').addEventListener('click', () => record([selection.name]));
  get('#record-example').addEventListener('click', () => record(['Apple', 'Banana', 'Yogurt']));
  get('#undo-food').addEventListener('click', () => {
    const removed = player.meals.pop();
    get('#meal-result').textContent = 'Removed ' + removed + ' and its XP.';
    refreshPlayer();
  });

  // Show exactly which messages the simplified Python rules can choose from.
  let messages = [];
  function showRules(nutrients) {
    const rules = [
      ['Protein', nutrients.protein, 50, 'Explore different protein sources.'],
      ['Vitamin score', nutrients.vitamins, 30, 'Explore fruits and vegetables.']
    ];
    messages = [];
    get('.rule-list').replaceChildren(...rules.map(([name, value, threshold, message]) => {
      const active = value < threshold;
      if (active) messages.push(message);
      const line = node('div', active ? 'rule-active' : '');
      line.append(node('strong', '', name + ' < ' + threshold), node('span', '', value + (active ? ' · Active' : ' · Inactive')));
      return line;
    }));
    if (!messages.length) messages.push('Keep exploring different foods.');
    get('#game-message').textContent = messages[0];
    get('#pick-message').disabled = messages.length < 2;
  }
  get('#pick-message').addEventListener('click', () => {
    const message = get('#game-message');
    message.textContent = messages.find(text => text !== message.textContent) || messages[0];
  });
  get('#save-copy').addEventListener('click', () => {
    snapshot = JSON.stringify(player);
    get('#restore-copy').disabled = false;
    get('#save-result').textContent = 'Snapshot saved for ' + player.name + ' at level ' + totals().level +
      '. Change the profile, then restore it to compare.';
  });
  get('#restore-copy').disabled = true;
  get('#restore-copy').addEventListener('click', () => {
    player = JSON.parse(snapshot);
    syncAvatar();
    resetRound();
    get('#meal-result').textContent = '';
    get('#save-result').textContent = 'Restored ' + player.name + ' and ' + player.meals.length + ' food entries.';
  });

  function inputs(ids, render) {
    const controls = ids.map(id => get('#' + id));
    function update() {
      const values = controls.map(field => Number(field.value));
      controls.forEach(field => {
        get('output[for="' + field.id + '"]').textContent = Number(field.value).toLocaleString('en-US');
      });
      render(...values);
    }
    controls.forEach(control => control.addEventListener('input', update));
    update();
    return update;
  }

  inputs(['quest-fps', 'quest-work'], (fps, work) => {
    const budget = 1000 / fps;
    const frame = get('.frame-track');
    const scale = Math.max(budget, work);
    frame.style.setProperty('--work', 96 * work / scale + '%');
    frame.style.setProperty('--budget', 96 * budget / scale + '%');
    get('#frame-result').textContent = fps + ' FPS allows ' + budget.toFixed(2) +
      ' ms per frame. With ' + work + ' ms of work, the frame ' + (work > budget
        ? 'exceeds the budget by ' + (work - budget).toFixed(2) + ' ms.'
        : 'has ' + (budget - work).toFixed(2) + ' ms to spare.');
  });
  const updateLevel = inputs(['xp-total'], total => {
    const state = progress(total);
    get('.level-preview').replaceChildren(meter(state));
    get('#level-result').textContent = 'Level ' + state.level + ' begins at ' + (total - state.xp) +
      ' XP. You carry in ' + state.xp + ' XP and need ' + (state.threshold - state.xp) + ' more for level ' + (state.level + 1) + '.';
  });
  for (const [id, amount] of [['before', 90], ['after', 123], ['ten', 4500]]) {
    get('#level-' + id).addEventListener('click', () => {
      get('#xp-total').value = amount;
      updateLevel();
    });
  }
  const roundXP = score => Math.max(0, Math.floor(score / 2));
  inputs(['hits', 'misses'], (hits, misses) => {
    const score = 10 * hits - 5 * misses;
    const original = Math.floor(score / 2);
    stats(get('#award-values'), [['Score', score], ['Original XP', original], ['Revised XP', roundXP(score)]]);
    get('#award-result').textContent = original < 0
      ? 'The original rule would remove ' + Math.abs(original) + ' XP. The revised rule awards zero.'
      : 'Both rules award ' + original + ' XP. Set rewarded selections to zero and add a penalty to see the difference.';
  });

  const arcade = get('#arcade');
  const start = get('#start-round');
  const pause = get('#pause-round');
  const result = get('#round-result');
  const deck = get('.food-deck');
  const penalties = [
    { name: 'Salmon', calories: 208 },
    { name: 'Pizza', calories: 285 },
    { name: 'Chocolate', calories: 210 }
  ];
  const duration = 30000;
  let phase, remaining, deadline, timer, score, cards;
  const buttons = [1, 2, 3].map((key, index) => {
    const button = node('button');
    button.type = 'button';
    button.setAttribute('aria-keyshortcuts', String(key));
    button.addEventListener('click', () => selectCard(index));
    deck.append(button);
    return button;
  });
  const pick = items => items[Math.floor(Math.random() * items.length)];
  function deal() {
    // Offer at least one rewarding and one penalized card in every hand.
    const extra = Math.random() < 0.5 ? foods : penalties;
    cards = [pick(foods), pick(penalties)];
    cards.push(pick(extra.filter(food => !cards.includes(food))));
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    buttons.forEach((button, index) => {
      const food = cards[index];
      button.replaceChildren(node('kbd', '', index + 1), foodArt(food.name),
        node('strong', '', food.name), node('span', '', food.calories + ' cal'));
    });
  }
  function displayClock() {
    get('#round-clock').textContent = Math.ceil(remaining / 1000) + ' s';
    get('#round-progress').value = remaining / 1000;
  }
  function setPhase(next) {
    phase = next;
    buttons.forEach(button => button.disabled = next !== 'playing');
    pause.disabled = next !== 'playing';
    start.disabled = next === 'playing';
    start.textContent = next === 'paused' ? 'Resume' : next === 'finished' ? 'Play again' : 'Start round';
  }
  function resetRound() {
    clearInterval(timer);
    remaining = duration;
    score = 0;
    get('#round-score').textContent = score;
    result.textContent = 'Start when ready. The timer runs for 30 seconds.';
    deal();
    displayClock();
    setPhase('ready');
  }
  function tick() {
    if (phase !== 'playing') return;
    remaining = Math.max(0, deadline - performance.now());
    displayClock();
    if (remaining > 0) return;
    clearInterval(timer);
    const focusInside = arcade.contains(document.activeElement);
    setPhase('finished');
    const before = totals().level;
    player.highScore = Math.max(player.highScore, score);
    player.gameXP += roundXP(score);
    result.textContent = notification('Time’s up. Final score ' + score + ' · ' + roundXP(score) + ' XP earned.', before);
    refreshPlayer();
    if (focusInside) start.focus({ preventScroll: true });
  }
  function selectCard(index) {
    tick();
    if (phase !== 'playing') return;
    const card = cards[index];
    const change = card.calories < 200 ? 10 : -5;
    score += change;
    get('#round-score').textContent = score;
    result.textContent = card.name + ' · ' + card.calories + ' game calories · ' + (change > 0 ? '+10' : '−5') + ' points.';
    deal();
  }
  start.addEventListener('click', () => {
    if (phase === 'finished') resetRound();
    deadline = performance.now() + remaining;
    setPhase('playing');
    result.textContent = 'Pick a card below 200 game calories.';
    timer = setInterval(tick, 100);
    buttons[0].focus({ preventScroll: true });
  });
  function pauseRound() {
    tick();
    if (phase !== 'playing') return;
    clearInterval(timer);
    setPhase('paused');
    result.textContent = 'Round paused. Resume to finish this hand.';
  }
  pause.addEventListener('click', () => {
    pauseRound();
    start.focus({ preventScroll: true });
  });
  arcade.addEventListener('keydown', event => {
    if (phase !== 'playing' || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (/^[123]$/.test(event.key)) selectCard(Number(event.key) - 1);
    if (event.key === 'Escape') pause.click();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseRound();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) pauseRound();
    }).observe(arcade);
  }

  syncAvatar();
  preview(selection);
  resetRound();
  all('.study-demo').forEach(el => el.hidden = false);
})();
