/* ═══════════════════════════════════════════
   VIDEO — Play Button Interaction
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  const playBtn = document.getElementById('about-play-btn');
  const video   = document.getElementById('about-video');

  if (!playBtn || !video) return;

  playBtn.addEventListener('click', function () {
    // If video has a source, play it
    if (video.querySelector('source').src) {
      video.classList.add('playing');
      video.play();
      playBtn.style.opacity = '0';
      playBtn.style.pointerEvents = 'none';
    }
  });

  // Show play button again when video ends
  video.addEventListener('ended', function () {
    video.classList.remove('playing');
    playBtn.style.opacity = '1';
    playBtn.style.pointerEvents = 'auto';
  });

  // Pause on click on video
  video.addEventListener('click', function () {
    if (!video.paused) {
      video.pause();
      video.classList.remove('playing');
      playBtn.style.opacity = '1';
      playBtn.style.pointerEvents = 'auto';
    }
  });
})();
