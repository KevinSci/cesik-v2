/* ═══════════════════════════════════════════
   ANIMATIONS — IntersectionObserver Entries
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Animate elements on scroll into view ───
  var animatedElements = document.querySelectorAll('.fade-in, .slide-left, .scale-in');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all elements immediately
    animatedElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ─── Add animation classes to elements ───
  // About Section
  var aboutTitle   = document.getElementById('about-title');
  var videoWrapper = document.getElementById('about-video-wrapper');

  if (aboutTitle) {
    aboutTitle.classList.add('fade-in');
  }
  if (videoWrapper) {
    videoWrapper.classList.add('scale-in');
  }

  // Footer
  var footerCols = document.querySelectorAll('.footer__col');
  footerCols.forEach(function (col, i) {
    col.classList.add('fade-in');
    col.dataset.delay = String(i + 1);
  });

  // Programs label & info
  var programsLabel = document.querySelector('.programs__label');
  var programsInfo  = document.querySelector('.programs__info');
  if (programsLabel) programsLabel.classList.add('slide-left');
  if (programsInfo) programsInfo.classList.add('fade-in');

  // Re-observe newly classed elements
  var newAnimated = document.querySelectorAll('.fade-in:not(.visible), .slide-left:not(.visible), .scale-in:not(.visible)');
  if ('IntersectionObserver' in window) {
    var obs2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs2.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    newAnimated.forEach(function (el) {
      obs2.observe(el);
    });
  }
})();
