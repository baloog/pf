// Browser-only demonstrations for the Context Budget Guide article.
(function () {
  const byId = id => document.getElementById(id);
  const budget = 4000;
  const number = value => value.toLocaleString('en-US', { maximumFractionDigits: 3 });
  const share = tokens => number(tokens * 100 / budget) + '%';

  // Switching off all three optional items takes the illustrative window from 72% to 38%.
  const extras = [...document.querySelectorAll('#window-lab input')];
  const segments = document.querySelectorAll('.window-bar span');
  function showWindow() {
    const sizes = [1520, ...extras.map(item => item.checked ? Number(item.value) : 0)];
    const total = sizes.reduce((sum, size) => sum + size, 0);
    segments.forEach((segment, i) => { segment.style.width = sizes[i] * 100 / budget + '%'; });
    byId('window-count').textContent = number(total) + ' tokens';
    byId('window-percent').textContent = share(total) + ' used';
    byId('window-result').textContent = number(budget - total) + ' tokens remain. ' +
      (total === sizes[0] ? 'The current task and its evidence still fit.' : 'Which details could you leave out of the next request?');
  }
  extras.forEach(item => item.addEventListener('change', showWindow));
  showWindow();

  const prompt = byId('sample-prompt');
  const samples = document.querySelectorAll('#sample-data tbody th');
  function updateEstimate() {
    const text = prompt.value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    const symbols = (text.match(/[{}[\]();:.,/\\|<>+=_-]/g) || []).length;
    const factor = symbols > words * 0.45 ? 1.22 : 1;
    const estimate = Math.ceil(words / 0.75 * factor);
    byId('word-count').textContent = number(words);
    byId('symbol-count').textContent = number(symbols);
    byId('factor').textContent = words ? factor + '×' : '—';
    byId('token-count').textContent = number(estimate) + ' estimated tokens';
    byId('token-progress').value = Math.min(estimate, budget);
    byId('token-percent').textContent = share(Math.min(estimate, budget)) + ' of 4,000';
    const reason = factor > 1 ? 'The symbol count triggers the 22% adjustment.' : 'The standard word estimate applies.';
    const balance = estimate > budget
      ? number(estimate - budget) + ' tokens over the reference budget.'
      : number(budget - estimate) + ' tokens left in the reference budget.';
    byId('token-result').textContent = words
      ? number(estimate) + ' estimated tokens. ' + reason + ' ' + balance
      : 'Empty or whitespace-only prompts count as zero tokens.';
  }
  prompt.addEventListener('input', updateEstimate);
  document.querySelectorAll('#token-samples button').forEach((button, i) => {
    button.addEventListener('click', () => {
      prompt.value = i < 2 ? samples[i + 1].textContent : '';
      updateEstimate();
      prompt.focus({ preventScroll: true });
    });
  });
  prompt.value = samples[1].textContent;
  updateEstimate();

  function updateMeter() {
    const tokens = Number(byId('meter-input').value);
    byId('meter-count').textContent = number(tokens);
    byId('meter-bar').value = Math.min(tokens, budget);
    byId('meter-result').textContent = tokens > budget
      ? 'The meter stops at 100%. The estimate is ' + number(tokens - budget) + ' tokens over budget.'
      : 'The meter reads ' + share(tokens) + '. That leaves ' + number(budget - tokens) + ' tokens.';
  }
  byId('meter-input').addEventListener('input', updateMeter);
  updateMeter();

  // Keep all four sections in the document for readers without scripting.
  const tabList = byId('playbook-tabs');
  const tabs = [...tabList.querySelectorAll('button')];
  function selectStrategy(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      byId(tab.getAttribute('aria-controls')).hidden = i !== index;
    });
  }
  tabs.forEach((tab, index) => {
    const panel = byId(tab.getAttribute('aria-controls'));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => selectStrategy(index));
    tab.addEventListener('keydown', event => {
      const destinations = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
      const next = destinations[event.key];
      if (!Number.isInteger(next)) return;
      event.preventDefault();
      selectStrategy(next);
      tabs[next].focus();
    });
  });
  selectStrategy(0);
  tabList.hidden = false;

  // Turn the manuscript's four table entries into the checklist itself.
  const checks = [...document.querySelectorAll('#checks-data tbody th')].map(cell => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    label.append(input, cell.textContent);
    cell.replaceChildren(label);
    return input;
  });
  function showReadiness() {
    const done = checks.filter(item => item.checked).length;
    byId('check-bar').max = checks.length;
    byId('check-bar').value = done;
    byId('check-score').textContent = done + ' of ' + checks.length + ' · ' + Math.round(done * 100 / checks.length) + '%';
  }
  checks.forEach(input => input.addEventListener('change', showReadiness));
  showReadiness();
  byId('check-progress').hidden = false;

  const questions = [
    {
      text: 'A login request fails after a token expires. Which prompt gives the clearest starting point?',
      answers: ['Here is the entire project. Find the bug.', 'Check the 401 in auth.js and login.html after expiry. Suggest the smallest fix.', 'List every possible reason a login could fail.'],
      key: 1,
      why: 'The focused prompt names the symptom, the files and the change you want.'
    },
    {
      text: 'For a workflow that can reuse a cached prompt prefix, which part belongs at the start?',
      answers: ['The shared instructions that stay the same across requests.', 'A fresh timestamp for every request.', 'The latest log, which changes each time.'],
      key: 0,
      why: 'Stable instructions give repeated requests a common prefix. Changing details can follow them.'
    },
    {
      text: 'You return to an experiment a week later. What belongs in the opening brief?',
      answers: ['Only the project name.', 'Every previous conversation in order.', 'The goal, current results, unresolved issue and next action.'],
      key: 2,
      why: 'A short handoff tells the next reader where work stopped and what decision is pending.'
    },
    {
      text: 'An old bug is fixed, but its logs still dominate the chat. What would you carry forward?',
      answers: ['Every copy of the old logs.', 'A summary of the fix and the evidence for the current issue.', 'Only the most recent line of code.'],
      key: 1,
      why: 'Preserve decisions that still matter and make the current failure easy to locate.'
    }
  ];
  const answerList = byId('quiz-answers');
  const next = byId('quiz-next');
  const feedback = byId('quiz-feedback');
  let current = 0;
  let score = 0;
  function renderQuiz() {
    const question = questions[current];
    byId('quiz-position').textContent = 'Question ' + (current + 1) + ' of ' + questions.length;
    byId('quiz-question').textContent = question.text;
    feedback.textContent = '';
    feedback.className = '';
    next.hidden = true;
    answerList.replaceChildren();
    question.answers.forEach((answer, index) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.textContent = answer;
      option.addEventListener('click', () => {
        if (!next.hidden) return;
        const right = index === question.key;
        if (right) score++;
        for (const button of answerList.children) button.setAttribute('aria-disabled', 'true');
        answerList.children[question.key].classList.add('best-answer');
        option.setAttribute('aria-pressed', 'true');
        const last = current + 1 === questions.length;
        feedback.className = 'study-result';
        feedback.textContent = (right ? 'Correct. ' : 'A better choice is “' + question.answers[question.key] + '” ') +
          question.why + (last ? ' Your score is ' + score + ' of ' + questions.length + '.' : '');
        next.textContent = last ? 'Try again' : 'Next question';
        next.hidden = false;
      });
      answerList.append(option);
    });
  }
  next.addEventListener('click', () => {
    current = (current + 1) % questions.length;
    if (current === 0) score = 0;
    renderQuiz();
    byId('quiz-question').focus();
  });
  renderQuiz();

  // This is an article preview of a proposed feature, using hypothetical counts.
  const revised = byId('revised');
  const original = Number(document.querySelector('#compare-lab progress').value);
  const initial = Number(revised.defaultValue);
  function compare() {
    const value = Number(revised.value);
    const difference = original - value;
    byId('revised-count').textContent = number(value);
    byId('revised-size').textContent = number(value) + ' tokens · ' + share(value);
    byId('revised-bar').value = value;
    const change = number(Math.abs(difference) * 100 / original) + '%';
    byId('revised-result').textContent = difference === 0
      ? 'Both prompts use the same number of tokens.'
      : 'The revision uses ' + number(Math.abs(difference)) + (difference > 0 ? ' fewer' : ' more') +
        ' tokens (' + change + (difference > 0 ? ' decrease).' : ' increase).') +
        (difference > 0 ? ' Does it still include the evidence needed to answer the question?' : '');
  }
  revised.addEventListener('input', compare);
  byId('compare-reset').addEventListener('click', () => { revised.value = initial; compare(); });
  compare();
  document.querySelectorAll('.guide-story .study-demo').forEach(demo => { demo.hidden = false; });
})();
