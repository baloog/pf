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
})();
