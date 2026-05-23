/* ═══════════════════════════════════════════
   SCROLL — Magnetic Snap for Desktop
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Magnetic Scroll Snap (Desktop Only) ───
  // The hero and programs sections "snap" to fill the viewport.
  // Sections after programs (about, footer) scroll freely.

  var isMobile = window.innerWidth <= 768;
  if (isMobile) return;

  // var hero = document.getElementById('hero');
  var programs = document.getElementById('programs');
  var snapSections = [programs];

  var isSnapping = false;
  var snapTimeout = null;
  var lastScrollTop = 0;

  function getSnapTarget(scrollTop, direction) {
    for (var i = 0; i < snapSections.length; i++) {
      var section = snapSections[i];
      var rect = section.getBoundingClientRect();
      var sectionTop = scrollTop + rect.top;
      var sectionBottom = sectionTop + section.offsetHeight;

      // If we're within this section's range
      if (scrollTop >= sectionTop - window.innerHeight * 0.5 &&
        scrollTop < sectionBottom - window.innerHeight * 0.3) {

        if (direction > 0) {
          // Scrolling down — snap to this section's start
          return sectionTop;
        } else {
          // Scrolling up — snap to this section's start
          return sectionTop;
        }
      }
    }
    return null;
  }

  window.addEventListener('scroll', function () {
    if (isSnapping) return;

    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var direction = scrollTop - lastScrollTop;
    lastScrollTop = scrollTop;

    // Only snap within the first two sections' range
    var programsBottom = programs.offsetTop + programs.offsetHeight;
    if (scrollTop >= programsBottom - 100) return; // Past snap zone, free scroll

    clearTimeout(snapTimeout);
    snapTimeout = setTimeout(function () {
      var target = getSnapTarget(scrollTop, direction);
      if (target !== null && Math.abs(scrollTop - target) > 30) {
        isSnapping = true;
        window.scrollTo({
          top: target,
          behavior: 'smooth'
        });
        setTimeout(function () {
          isSnapping = false;
        }, 800);
      }
    }, 100);
  }, { passive: true });

  // Recalculate on resize
  window.addEventListener('resize', function () {
    isMobile = window.innerWidth <= 768;
  });
})();
