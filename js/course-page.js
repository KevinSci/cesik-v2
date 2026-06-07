/* ═══════════════════════════════════════════
   COURSE PAGE — Shared Interactive Script
   ═══════════════════════════════════════════ */

(function () {
  'use strict';


  // ─── Scroll-triggered animations ───
  var animatedEls = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && animatedEls.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var anim = el.getAttribute('data-animate');
          var delay = el.getAttribute('data-delay') || '0';

          el.style.transitionDelay = delay + 'ms';
          el.classList.add('animate-visible');

          if (anim === 'fade-up') {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          } else if (anim === 'fade-left') {
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
          } else if (anim === 'fade-right') {
            el.style.opacity = '1';
            el.style.transform = 'translateX(0)';
          } else if (anim === 'scale-in') {
            el.style.opacity = '1';
            el.style.transform = 'scale(1)';
          }

          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animatedEls.forEach(function (el) {
      var anim = el.getAttribute('data-animate');

      el.style.transition = 'opacity 0.7s cubic-bezier(0.25, 1, 0.5, 1), transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)';
      el.style.opacity = '0';

      if (anim === 'fade-up') {
        el.style.transform = 'translateY(30px)';
      } else if (anim === 'fade-left') {
        el.style.transform = 'translateX(-30px)';
      } else if (anim === 'fade-right') {
        el.style.transform = 'translateX(30px)';
      } else if (anim === 'scale-in') {
        el.style.transform = 'scale(0.92)';
      }

      observer.observe(el);
    });
  }

  // ─── Smooth scroll for anchor links ───
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });
})();
