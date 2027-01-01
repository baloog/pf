/*
  script.js
  Lightweight JavaScript for navigation, smooth scroll, reveal animation,
  and active section highlighting.
*/

document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main section[id]');
  const revealItems = document.querySelectorAll('.reveal-on-scroll');
  const body = document.body;
  const heroImage = document.querySelector('.hero-image');

  function toggleNavigation() {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    body.classList.toggle('nav-open');
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleNavigation);
  }

  // Only a mouse previews on hover. Touch and keyboard use native button clicks.
  document.querySelectorAll('#about .about-card').forEach(function (card) {
    function showDetails(visible) {
      card.setAttribute('aria-expanded', String(visible));
    }

    card.addEventListener('pointerenter', function (event) {
      if (event.pointerType === 'mouse') showDetails(true);
    });
    card.addEventListener('pointerleave', function (event) {
      if (event.pointerType === 'mouse') showDetails(false);
    });
    card.addEventListener('click', function () {
      showDetails(card.getAttribute('aria-expanded') !== 'true');
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') showDetails(false);
    });
  });

  // All project pages share the same banner structure. Keep the switch outside its overlay
  // and outside the scroll-reveal animation on the section that follows it.
  const projectHero = document.querySelector('#project-main > .hero');
  if (projectHero) {
    projectHero.insertAdjacentHTML('afterend', `
      <div class="project-tools">
        <button class="theme-toggle" type="button" role="switch" aria-checked="true">
          Dark mode
          <span class="theme-toggle__track" aria-hidden="true">
            <span class="theme-toggle__thumb"></span>
          </span>
        </button>
      </div>`);
  }

  const themeToggle = document.querySelector('.theme-toggle');

  function applyTheme(theme) {
    const light = theme === 'light';
    body.classList.toggle('light-mode', light);
    body.classList.toggle('dark-mode', !light);
    if (!themeToggle) return;
    if (projectHero) {
      themeToggle.setAttribute('aria-checked', String(!light));
    } else {
      themeToggle.setAttribute('aria-pressed', String(light));
      themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
      themeToggle.querySelector('.theme-toggle__icon').textContent = light ? '☀️' : '🌙';
    }
  }

  function restoreTheme() {
    let theme;
    try {
      theme = localStorage.getItem('theme');
    } catch {
      // Keep an in-page choice when the browser blocks storage.
      theme = body.classList.contains('light-mode') ? 'light' : 'dark';
    }
    applyTheme(theme);
  }

  restoreTheme();
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) restoreTheme();
  });
  window.addEventListener('storage', function (event) {
    if (event.key === 'theme') applyTheme(event.newValue);
  });

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const nextTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem('theme', nextTheme);
      } catch {
        // Apply the choice for this visit even if it cannot be saved.
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) {
        return;
      }

      event.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (body.classList.contains('nav-open')) {
        toggleNavigation();
      }
    });
  });

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        const id = entry.target.id;
        const navLink = document.querySelector(`.nav-links a[href="#${id}"]`);

        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.remove('active');
          });

          if (navLink) {
            navLink.classList.add('active');
          }
        }
      });
    },
    {
      rootMargin: '0px 0px -40% 0px',
      // Long sections such as Projects never fit 20% of their height onscreen.
      threshold: 0,
    }
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  const createRevealObserver = threshold => new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          
          // Stagger child cards/elements for layered reveal
          var cards = entry.target.querySelectorAll('.about-card, .timeline-card, .experience-card, .project-card, .skill-card, .achievement-card, .community-card, .resume-card, .contact-card');
          cards.forEach(function (card, index) {
            card.style.animationDelay = (index * 0.12) + 's';
            card.classList.add('card-reveal');
          });
          
          // Special handling for timeline items with alternating animations
          var timelineItems = entry.target.querySelectorAll('.timeline-item');
          timelineItems.forEach(function (item, index) {
            var content = item.querySelector('.timeline-content');
            if (content) {
              var isLeft = item.classList.contains('timeline-item--left');
              content.classList.add(isLeft ? 'timeline-slide-left' : 'timeline-slide-right');
              content.style.animationDelay = (index * 0.15) + 's';
            }
          });
          
          // Special glow effect for contact section
          if (entry.target.id === 'contact') {
            entry.target.classList.add('contact-glow-active');
          }
          
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold,
      rootMargin: '0px 0px -8% 0px',
    }
  );

  const revealObserver = createRevealObserver(0.12);
  // The full project grid can be taller than eight screens on mobile.
  const projectsObserver = createRevealObserver(0);
  revealItems.forEach(function (item) {
    const observer = item.id === 'projects' ? projectsObserver : revealObserver;
    observer.observe(item);
  });

  const typedCopy = document.querySelector('.hero__copy--typing');
  const heroTitle = document.querySelector('.hero__title');

  function revealHeroTitle() {
    if (heroTitle) {
      heroTitle.classList.add('hero__title--visible');
    }
  }

  function typeHeroText() {
    if (!typedCopy) {
      return;
    }

    const text = typedCopy.dataset.typingText || typedCopy.textContent.trim();
    typedCopy.textContent = '';
    typedCopy.classList.add('typing-active');

    let index = 0;
    const typeSpeed = 38;

    function typeChar() {
      if (index < text.length) {
        typedCopy.textContent += text[index];
        index += 1;
        window.setTimeout(typeChar, typeSpeed);
      } else {
        typedCopy.classList.remove('typing-active');
      }
    }

    typeChar();
  }

  window.setTimeout(function () {
    revealHeroTitle();
    typeHeroText();
  }, 250);

  if (heroImage) {
    heroImage.addEventListener('error', function () {
      console.log('Hero image failed to load:', heroImage.src);
      heroImage.style.display = 'none';
    });

    heroImage.addEventListener('load', function () {
      console.log('Hero image loaded successfully:', heroImage.src);
    });
  }
});
