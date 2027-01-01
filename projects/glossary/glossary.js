// Homepage only. Standard deferred scripts also work when index.html is opened locally.
(() => {
  'use strict';
  const root = document.getElementById('project-glossary');
  if (!root || typeof projectCatalog === 'undefined') return;

  const get = id => document.getElementById('pg-' + id);
  const picker = get('picker');
  if (!picker.showModal) return;

  // The sticky navigation can wrap onto two lines or switch to a mobile menu.
  const section = root.closest('#projects');
  const topbar = document.querySelector('.topbar');
  function updateOffset() {
    section.style.setProperty('--projects-offset', topbar.offsetHeight + 'px');
  }
  updateOffset();
  new ResizeObserver(updateOffset).observe(topbar);

  const normalize = text => text.toLowerCase().replace(/[,.-]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  // Use the published cards for addresses and full titles. An archived card drops
  // out of all counts, filters and results even if its catalog entry is retained.
  const cards = new Map();
  for (const banner of document.querySelectorAll('#projects .project-card__banner-link')) {
    const filename = banner.pathname.split('/').pop();
    cards.set(filename.replace(/\.html$/, ''), banner);
  }
  const domains = projectCatalog.domains.map(domain => {
    const areas = domain.areas.map(area => {
      const projects = area.projects.filter(p => cards.has(p.slug)).map(p => {
        const banner = cards.get(p.slug);
        const fullTitle = banner.closest('.project-card').querySelector('h3').textContent;
        const text = [p.title, fullTitle, p.slug, domain.name, area.name, p.terms, ...p.methods, ...p.types].join(' ');
        const words = normalize(text + ' ' + text.replace(/[-–]/g, ' ')).split(' ');
        return { ...p, words, domain: domain.name, href: banner.getAttribute('href') + '#article' };
      });
      return { ...area, projects };
    }).filter(area => area.projects.length);
    return { ...domain, areas };
  }).filter(domain => domain.areas.length);

  const areas = domains.flatMap(domain => domain.areas);
  const all = areas.flatMap(area => area.projects);
  if (!all.length) return;
  const matches = (p, key, value) => key === 'domain' ? p.domain === value : p[key + 's'].includes(value);
  const filters = [
    { id: 'domain', label: 'Research Domain', values: domains.map(d => d.name) },
    { id: 'method', label: 'Technical Method', values: projectCatalog.methods },
    { id: 'type', label: 'Project Type', values: projectCatalog.types }
  ];
  const views = new Map([
    ['all', { title: 'All projects' }],
    ['filters-all', { title: get('explore').textContent, focus: 'search' }],
    ['specializations', { title: 'Academic Specializations', definitions: true }]
  ]);

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(label, href) {
    const anchor = element('a', label);
    anchor.href = href;
    if (href.startsWith('#')) anchor.setAttribute('aria-haspopup', 'dialog');
    return anchor;
  }

  function collection(key, name, projects, label = name) {
    if (projects.length === 1) {
      const anchor = link(label, projects[0].href);
      anchor.title = 'Open ' + projects[0].title;
      return anchor;
    }
    const hash = key + '-' + slug(name);
    views.set(hash, { key, name });
    const anchor = link(label, '#' + hash);
    anchor.title = 'View ' + projects.length + ' projects';
    return anchor;
  }

  get('stats').append('Explore ', link(all.length + ' projects', '#all'),
    ' across ', link(domains.length + ' research domains', '#domains'),
    ' and ', link(areas.length + ' academic specializations', '#specializations'), '.');

  // Keep links outside <summary> so a click anywhere in a closed row expands it.
  root.querySelectorAll('details').forEach(section => {
    section.querySelector('.subtitle').textContent = section.querySelector('.summary > span').textContent;
  });

  domains.forEach((domain, index) => {
    const row = get('structure').insertRow();
    const heading = element('th');
    heading.scope = 'row';
    const label = String(index + 1).padStart(2, '0') + ' — ' + domain.name;
    heading.append(collection('domain', domain.name, domain.areas.flatMap(a => a.projects), label));
    const topics = element('ul', '', 'topic');
    for (const area of domain.areas) {
      const item = element('li');
      item.append(collection('area', area.name, area.projects));
      topics.append(item);
    }
    row.append(heading);
    row.insertCell().append(topics);
  });

  // These are independent columns, not recommendations based on adjacent cells.
  let rows = 0;
  for (const { id, label, values } of filters) {
    views.set(id + 's', { title: label, focus: id });
    const column = element('div', '', 'facet');
    const heading = element('h4');
    heading.append(link(label, '#' + id + 's'));
    column.append(heading);
    for (const value of values) {
      const projects = all.filter(p => matches(p, id, value));
      if (!projects.length) continue;
      get(id).add(new Option(value, value));
      const item = element('div');
      item.append(collection(id, value, projects));
      column.append(item);
    }
    rows = Math.max(rows, column.childElementCount);
    get('facets').append(column);
  }
  get('facets').style.setProperty('--rows', rows);

  function render() {
    const view = views.get(location.hash.slice(1));
    if (!view) return;
    const topic = view.key === 'area' ? view.name : '';
    const terms = normalize(get('search').value).split(' ').filter(Boolean);
    const active = filters.filter(f => get(f.id).value);
    const content = document.createDocumentFragment();
    let count = 0;
    for (const area of areas) {
      if (topic && area.name !== topic) continue;
      const list = area.projects.filter(p =>
        active.every(f => matches(p, f.id, get(f.id).value)) &&
        terms.every(term => p.words.some(word => word.startsWith(term)))
      );
      if (!list.length) continue;
      count += list.length;
      const group = element('div', '', 'list-section');
      if (!topic) {
        const heading = element('h4');
        heading.append(collection('area', area.name, area.projects));
        group.append(heading);
      }
      if (get('definitions').checked) group.append(element('p', area.definition));
      const entries = element('ul');
      for (const p of list) {
        const item = element('li');
        const anchor = link(p.title, p.href);
        anchor.className = 'entry';
        item.append(anchor);
        entries.append(item);
      }
      group.append(entries);
      content.append(group);
    }
    if (!count) content.append(element('p', 'No matching projects. Try another combination or clear the filters.'));
    get('groups').replaceChildren(content);
    get('heading').textContent = topic || (active.length === 1 ? get(active[0].id).value : view.title || 'Projects');
    get('result').textContent = count === 1 ? '1 project' : count + ' projects';
    get('clear').hidden = !active.length && !terms.length;
  }

  function openView() {
    const view = views.get(location.hash.slice(1));
    if (!view) {
      if (picker.open) picker.close();
      return;
    }
    // A shared collection URL may be opened directly, above the Projects section.
    const bounds = root.getBoundingClientRect();
    if (!picker.open && (bounds.top >= innerHeight || bounds.bottom <= 0)) {
      section.scrollIntoView({ behavior: 'instant' });
    }
    get('filters').reset();
    get('filters').hidden = view.key === 'area';
    if (view.key && view.key !== 'area') get(view.key).value = view.name;
    get('definitions').checked = Boolean(view.definitions);
    render();
    if (!picker.open) picker.showModal();
    picker.scrollTop = 0;
    get(view.focus || 'close').focus({ preventScroll: true });
  }

  function dismiss() {
    history.replaceState(history.state, '', '#projects');
    picker.close();
  }

  get('filters').addEventListener('input', render);
  get('filters').addEventListener('submit', event => event.preventDefault());
  get('clear').onclick = () => {
    get('filters').reset();
    render();
    get('search').focus();
  };
  get('definitions').onchange = render;
  get('close').onclick = dismiss;
  picker.oncancel = event => { event.preventDefault(); dismiss(); };
  picker.onclick = event => {
    if (event.target !== picker) return;
    const rect = picker.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
  };

  root.hidden = false;
  window.addEventListener('hashchange', openView);
  openView();
})();
