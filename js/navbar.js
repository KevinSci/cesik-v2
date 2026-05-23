/* ═══════════════════════════════════════════
   NAVBAR — Scroll behavior & Mobile toggle
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  var navbar      = document.getElementById('navbar');
  var hamburger   = document.getElementById('navbar-hamburger');
  var menu        = document.getElementById('navbar-menu');
  var navLinks    = document.querySelectorAll('.navbar__link');

  // ─── Scroll Detection ───
  var SCROLL_THRESHOLD = 50;

  function handleScroll() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // ─── Hamburger Toggle ───
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    menu.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      menu.classList.remove('open');
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('active');
      menu.classList.remove('open');
    }
  });

  // ─── Smooth Scroll for Anchor Links ───
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
})();
