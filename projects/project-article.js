// Highlight the article section at the reading position.
(function () {
  const links = Array.from(document.querySelectorAll('.story-nav li a'));
  const chapters = links.map(link => document.querySelector(link.hash));
  let current;

  function highlightChapter() {
    const readingLine = Math.min(window.innerHeight * 0.25, 180);
    const next = chapters.findIndex(chapter => chapter.getBoundingClientRect().top > readingLine);
    const active = links[next === -1 ? links.length - 1 : Math.max(0, next - 1)];
    if (active === current) return;
    if (current) current.removeAttribute('aria-current');
    active.setAttribute('aria-current', 'location');
    current = active;

    // Keep the current chapter visible in a long, scrollable contents list.
    const nav = active.closest('nav');
    if (nav.scrollHeight > nav.clientHeight && !nav.matches(':focus-within, :hover')) {
      const { top, bottom } = active.getBoundingClientRect();
      const bounds = nav.getBoundingClientRect();
      if (top < bounds.top) nav.scrollTop += top - bounds.top;
      if (bottom > bounds.bottom) nav.scrollTop += bottom - bounds.bottom;
    }
  }

  window.addEventListener('scroll', highlightChapter, { passive: true });
  window.addEventListener('resize', highlightChapter);
  highlightChapter();

  // The reading tools are optional on shorter articles.
  const article = document.querySelector('#article');
  if (!article?.querySelector('.reading-track')) return;
  const get = selector => article.querySelector(selector);
  const all = selector => article.querySelectorAll(selector);

  if (navigator.clipboard?.writeText) {
    all('.story-code').forEach(block => {
      const copy = document.createElement('button');
      copy.type = 'button';
      const label = block.dataset.copyLabel || 'Copy code';
      copy.textContent = label;
      let timer;
      copy.addEventListener('click', async () => {
        const code = block.querySelector('code');
        try {
          await navigator.clipboard.writeText(code.textContent);
          copy.textContent = 'Copied';
        } catch {
          window.getSelection().selectAllChildren(code);
          copy.textContent = block.dataset.copyLabel ? 'Text selected' : 'Code selected';
        }
        clearTimeout(timer);
        timer = setTimeout(() => { copy.textContent = label; }, 2200);
      });
      block.append(copy);
    });
  }

  const contents = get('.story-nav details');
  const compact = window.matchMedia('(max-width: 920px)');
  const chapterLabel = get('.chapter-label');
  const nav = get('.story-nav');
  nav.classList.add('interactive');
  function sizeContents() { contents.open = !compact.matches; }
  contents.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) contents.open = false;
  });
  contents.addEventListener('keydown', event => {
    if (event.key === 'Escape' && contents.open) {
      contents.open = false;
      contents.querySelector('summary').focus();
    }
  });
  compact.addEventListener('change', sizeContents);
  sizeContents();

  const progress = get('.reading-track div');
  function updateProgress() {
    const current = nav.querySelector('a[aria-current]');
    if (current && chapterLabel.textContent !== current.textContent) {
      chapterLabel.textContent = current.textContent;
    }
    const rect = article.getBoundingClientRect();
    const fraction = -rect.top / Math.max(1, rect.height - window.innerHeight);
    progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, fraction)) + ')';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
})();
