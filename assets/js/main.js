/**
 * ANSYS Tutorials — main.js
 * Vanilla JS: dark mode, accordion, scroll-spy TOC,
 * search/filter, mobile nav, smooth scroll fallback.
 */

(function () {
  'use strict';

  /* ── Helpers ─────────────────────────────────────────── */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /* ── Dark Mode ───────────────────────────────────────── */
  function initDarkMode() {
    var btn = $('#theme-toggle');
    if (!btn) return;

    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored ? stored === 'dark' : prefersDark;

    applyTheme(isDark, btn);

    btn.addEventListener('click', function () {
      isDark = !isDark;
      applyTheme(isDark, btn);
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  function applyTheme(dark, btn) {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (btn) {
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.textContent = dark ? '☀️' : '🌙';
    }
  }

  /* ── Mobile Nav ──────────────────────────────────────── */
  function initMobileNav() {
    var hamburger = $('#nav-hamburger');
    var navbar    = $('.navbar');
    if (!hamburger || !navbar) return;

    hamburger.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      navbar.classList.toggle('nav-mobile-open', !expanded);
    });

    // Close nav when a link inside it is clicked
    $$('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.setAttribute('aria-expanded', 'false');
        navbar.classList.remove('nav-mobile-open');
      });
    });
  }

  /* ── Accordion ───────────────────────────────────────── */
  function initAccordions() {
    $$('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item  = this.closest('.accordion-item');
        var panel = item && item.querySelector('.accordion-panel');
        if (!item || !panel) return;

        var isOpen = item.classList.contains('open');

        // Optionally collapse siblings (comment out for multi-open)
        var accordion = item.closest('.accordion');
        if (accordion) {
          $$('.accordion-item.open', accordion).forEach(function (sibling) {
            if (sibling !== item) {
              collapseItem(sibling);
            }
          });
        }

        if (isOpen) {
          collapseItem(item);
        } else {
          expandItem(item);
        }
      });
    });
  }

  function expandItem(item) {
    var panel = item.querySelector('.accordion-panel');
    var inner = item.querySelector('.accordion-panel-inner');
    var trigger = item.querySelector('.accordion-trigger');
    if (!panel || !inner || !trigger) return;

    item.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');

    // Measure natural height then animate
    panel.style.maxHeight = inner.scrollHeight + 'px';
  }

  function collapseItem(item) {
    var panel = item.querySelector('.accordion-panel');
    var trigger = item.querySelector('.accordion-trigger');
    if (!panel || !trigger) return;

    item.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    panel.style.maxHeight = '0';
  }

  /* ── Scroll-Spy TOC ──────────────────────────────────── */
  function initScrollSpy() {
    var tocLinks = $$('#toc a[href^="#"], .toc-list a[href^="#"]');
    if (tocLinks.length === 0) return;

    var sectionIds = tocLinks.map(function (a) {
      return a.getAttribute('href').slice(1);
    });

    var sections = sectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if (sections.length === 0) return;

    var activeId = null;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          activeId = entry.target.id;
          updateTocActive(activeId, tocLinks);
        }
      });
    }, {
      rootMargin: '-' + (parseInt(
        getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-height')) + 20 || 84) + 'px 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(function (sec) { observer.observe(sec); });
  }

  function updateTocActive(id, links) {
    links.forEach(function (a) {
      var matches = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', matches);
    });
  }

  /* ── Collapsible TOC (mobile) ────────────────────────── */
  function initTocToggle() {
    var btn = $('#toc-toggle');
    var sidebar = $('#toc');
    if (!btn || !sidebar) return;

    // Start collapsed on mobile
    if (window.innerWidth < 1024) {
      sidebar.classList.add('toc-hidden');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
      var hidden = sidebar.classList.toggle('toc-hidden');
      btn.setAttribute('aria-expanded', String(!hidden));
      btn.querySelector('.toc-toggle-label').textContent =
        hidden ? 'Show Table of Contents' : 'Hide Table of Contents';
    });
  }

  /* ── Search / Filter ─────────────────────────────────── */
  function initSearch() {
    var input = $('#search-input');
    if (!input) return;

    var clearBtn = $('.search-clear');
    var noResults = $('#no-results');

    // Determine what to filter: module cards (index) or tutorial items (module pages)
    var cards   = $$('.module-card');
    var items   = $$('.tutorial-item');
    var targets = cards.length ? cards : items;

    if (targets.length === 0) return;

    function filterTargets(query) {
      var q = query.trim().toLowerCase();
      var visibleCount = 0;

      targets.forEach(function (el) {
        var text = el.textContent.toLowerCase();
        var show = !q || text.indexOf(q) !== -1;
        el.classList.toggle('hidden', !show);
        if (show) visibleCount++;
      });

      if (noResults) {
        noResults.style.display = (visibleCount === 0 && q) ? 'block' : 'none';
      }

      if (clearBtn) {
        clearBtn.classList.toggle('visible', q.length > 0);
      }
    }

    input.addEventListener('input', function () {
      filterTargets(this.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        filterTargets('');
        input.focus();
      });
    }
  }

  /* ── Smooth Scroll Fallback ──────────────────────────── */
  function initSmoothScroll() {
    // CSS scroll-behavior:smooth handles most cases.
    // This JS fallback handles browsers that don't support it and
    // also accounts for the sticky nav offset.
    var navHeight = parseInt(
      getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height')) || 64;

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;

      var hash = link.getAttribute('href');
      if (hash === '#') return;

      var target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();

      var targetY = target.getBoundingClientRect().top +
        window.pageYOffset - navHeight - 16;

      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      } else {
        window.scrollTo(0, targetY);
      }

      // Update URL hash without jumping
      history.pushState(null, '', hash);
    });
  }

  /* ── Highlight current nav link ──────────────────────── */
  function initActiveNavLink() {
    var links = $$('.nav-links a');
    var current = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(function (link) {
      var href = link.getAttribute('href').split('/').pop();
      if (href === current || (current === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ── Init ────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initDarkMode();
    initMobileNav();
    initAccordions();
    initScrollSpy();
    initTocToggle();
    initSearch();
    initSmoothScroll();
    initActiveNavLink();
  });

})();
