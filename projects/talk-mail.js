// Article examples use prepared messages and local audio only.
(() => {
  const story = document.querySelector('.mail-story');
  if (!story) return;
  const get = (selector, root = story) => root.querySelector(selector);
  const all = (selector, root = story) => [...root.querySelectorAll(selector)];

  function choices(root, selector, render) {
    const buttons = all(selector, root);
    function select(index) {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
      render(index);
    }
    buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
    const initial = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
    if (initial !== -1) select(initial);
    root.hidden = false;
    return select;
  }

  function conversation() {
    const players = all('audio');
    for (const player of players) {
      player.addEventListener('play', () => {
        for (const other of players) if (player !== other) other.pause();
      });
    }
    const audio = get('#listen audio');
    const turns = all('#dialogue li');
    const note = get('.seek-note');
    note.hidden = false;
    // Some static servers return the entire WAV for every byte-range request.
    // In that case, keep one seekable copy for the lifetime of this page.
    let localClip;
    async function loadClip() {
      const response = await fetch(audio.src);
      if (!response.ok) throw new Error('Conversation clip unavailable');
      audio.src = URL.createObjectURL(await response.blob());
    }
    async function playFrom(seconds) {
      try {
        if (seconds && audio.readyState && (!audio.seekable.length || !audio.seekable.end(0))
          && audio.src.startsWith('http')) {
          localClip ??= loadClip();
          await localClip;
        }
        audio.currentTime = seconds;
        await audio.play();
      } catch (error) {
        if (error.name === 'AbortError') return;
        localClip = null;
        note.textContent = 'Use the audio controls or read the exchange below.';
      }
    }
    for (const turn of turns) {
      const text = get('.turn', turn);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'turn';
      button.append(...text.childNodes);
      text.replaceWith(button);
      button.addEventListener('click', () => playFrom(Number(turn.dataset.at)));
    }
    function highlight() {
      const current = audio.ended ? null : turns.findLast(turn => Number(turn.dataset.at) <= audio.currentTime);
      for (const turn of turns) {
        if (turn === current) turn.setAttribute('aria-current', 'true');
        else turn.removeAttribute('aria-current');
      }
    }
    for (const event of ['play', 'seeked', 'timeupdate', 'ended']) audio.addEventListener(event, highlight);
  }

  function inbox() {
    const root = get('#practice-inbox');
    const sample = get('#mail-sample');
    const panel = get('#draft-panel');
    const draft = get('#draft-message');
    const open = get('.open-draft');
    const save = get('.save-draft');
    const sent = get('.sent-list');
    const clear = get('.clear-sent');
    const status = get('.practice-status');
    const inputs = new Map();

    // Reuse the visible examples, including paragraph breaks and signatures.
    function message(part) {
      return all('#' + sample.value + '-' + part + ' p').map(p => p.innerText).join('\n\n');
    }
    function showDraft(show) {
      panel.hidden = !show;
      open.setAttribute('aria-expanded', String(show));
      open.textContent = show ? 'Hide draft' : 'Review sample draft';
    }
    function loadDraft() {
      draft.value = inputs.get(sample.value) ?? message('reply');
      save.disabled = !draft.value.trim();
    }
    function loadThread() {
      get('.preview-mail').textContent = message('body');
      get('.preview-prompt p').textContent = message('task');
      status.textContent = '';
      loadDraft();
      showDraft(false);
    }
    function updateSent() {
      const count = sent.childElementCount;
      get('#sent-count').textContent = count;
      clear.hidden = !count;
      status.textContent = count ? '' : 'Your demo Sent folder is empty.';
    }
    const changeFolder = choices(root, '.mail-tabs button', index => {
      get('.practice-incoming').hidden = index === 1;
      get('.practice-sent').hidden = index === 0;
      if (index === 1) updateSent();
      else status.textContent = '';
    });
    sample.addEventListener('change', loadThread);
    open.addEventListener('click', () => {
      showDraft(panel.hidden);
      if (!panel.hidden) draft.focus();
    });
    draft.addEventListener('input', () => {
      inputs.set(sample.value, draft.value);
      save.disabled = !draft.value.trim();
      status.textContent = '';
    });
    get('.restore-draft').addEventListener('click', () => {
      inputs.delete(sample.value);
      loadDraft();
      status.textContent = 'Original sample restored.';
      draft.focus();
    });
    save.addEventListener('click', () => {
      const item = document.createElement('div');
      const title = document.createElement('strong');
      const body = document.createElement('p');
      title.textContent = sample.selectedOptions[0].textContent;
      body.textContent = draft.value.trim();
      item.append(title, body);
      sent.prepend(item);
      inputs.delete(sample.value);
      loadThread();
      changeFolder(1);
      get('.mail-tabs button[aria-pressed="true"]').focus();
      status.textContent = 'Saved to demo Sent. No email was delivered.';
    });
    clear.addEventListener('click', () => {
      sent.replaceChildren();
      updateSent();
      get('.mail-tabs button[aria-pressed="true"]').focus();
    });
    loadThread();
  }

  function responses() {
    const states = [
      ['Awaiting confirmation', 'Talk Mail asks “What would you like to say?” and starts listening for reply instructions.'],
      ['Listening for reply', '“Yes” becomes part of the reply instructions. You still need to review the draft.'],
      ['Listening for meeting', '“Yes” leaves out the meeting details. Ask who to invite and when to meet before creating a record.']
    ];
    choices(get('#state-demo'), 'button', index => {
      const [state, response] = states[index];
      get('.state-path strong').textContent = state;
      get('.state-path p').textContent = response;
    });
    choices(get('#intent-check'), 'button', index => {
      get('.draft-verdict').textContent = index === 0
        ? 'A turns “might” into a firm commitment. Try the draft that leaves Friday open.'
        : 'B preserves both parts of the instruction. Friday is tentative and the sender still needs to confirm.';
    });
  }

  function meetings() {
    const root = get('#meeting-preview');
    const [title, participant, date, time, description] = all('#sarah-fields td').map(cell => cell.textContent);
    const [request, record] = all('#extraction .story-code code').map(code => JSON.parse(code.textContent));
    const examples = [
      {
        instruction: get('#sarah-request').textContent.trim(),
        record: { title, participant, date, time, description },
        badge: ['Next', 'Fri', time],
        note: '“Next Friday” depends on when the request was made. Confirm the calendar date and time zone first.'
      },
      {
        instruction: request.instruction,
        record,
        badge: ['Mar 2027', '15', '10 AM'],
        note: 'The date and time are explicit. Confirm the time zone and duration before scheduling.'
      }
    ];
    choices(root, '.mail-options button', index => {
      const example = examples[index];
      get('.meeting-source').textContent = '“' + example.instruction + '”';
      all('.date-block > *').forEach((element, i) => element.textContent = example.badge[i]);
      get('.meeting-card h4').textContent = example.record.title;
      const [person, purpose] = all('.meeting-card p');
      person.textContent = 'With ' + example.record.participant;
      purpose.textContent = example.record.description;
      get('.meeting-caution').textContent = example.note;
      get('pre code', root).textContent = JSON.stringify(example.record, null, 2);
    });
  }

  function recovery() {
    const select = get('#failure-case');
    const rows = all('#failures-table tbody tr');
    const messages = [
      'Microphone access is off. Type your instructions here to continue.',
      'I missed that. Could you repeat your instructions?',
      'The reply service hasn’t been configured. You can still write a draft.',
      'The assistant has reached its request limit. Please try again in a moment.',
      'I need a little more information. Which day and time did you mean?',
      'The connection dropped. Your instructions are still here for you to retry.',
      'I couldn’t verify the response. Please check the details before continuing.'
    ];
    rows.forEach(row => select.add(new Option(row.cells[0].textContent)));
    function render() {
      const index = select.selectedIndex;
      get('.recovery strong').textContent = rows[index].cells[1].textContent;
      get('.recovery p').textContent = '“' + messages[index] + '”';
    }
    select.addEventListener('change', render);
    render();
    get('#failure-demo').hidden = false;
  }

  conversation();
  inbox();
  responses();
  meetings();
  recovery();
  get('.experiment-links').hidden = false;
})();
