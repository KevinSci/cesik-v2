/* ═══════════════════════════════════════════
   CAROUSEL — Hexagonal Course Selector
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Course Data ───
  const courses = [
    {
      id: 'psychology',
      title: 'Psicología Clínica',
      description: 'Profundiza en las técnicas terapéuticas más avanzadas y desarrolla competencias para la intervención clínica con un enfoque humanista e integrador, preparándote para transformar vidas desde la empatía y la ciencia.',
      image: 'img/course_psychology.png',
      url: 'cursos/psicologia-clinica.html'
    },
    {
      id: 'coaching',
      title: 'Coaching Profesional',
      description: 'Domina las metodologías de acompañamiento personal y organizacional. Forma tu capacidad para guiar procesos de cambio, potenciar talentos y construir liderazgos auténticos en entornos de alta exigencia.',
      image: 'img/course_coaching.png',
      url: 'cursos/coaching-profesional.html'
    },
    {
      id: 'mindfulness',
      title: 'Mindfulness y Bienestar',
      description: 'Integra prácticas contemplativas y ciencia del bienestar en tu ejercicio profesional. Aprende a facilitar estados de presencia plena que favorecen la salud mental, la resiliencia y el equilibrio emocional.',
      image: 'img/course_mindfulness.png',
      url: 'cursos/mindfulness-bienestar.html'
    },
    {
      id: 'education',
      title: 'Desarrollo Humano',
      description: 'Explora las dimensiones del crecimiento integral a lo largo de la vida. Comprende los procesos cognitivos, emocionales y sociales que definen cada etapa del desarrollo para intervenir con precisión y sensibilidad.',
      image: 'img/course_education.png',
      url: 'cursos/desarrollo-humano.html'
    },
    {
      id: 'art-therapy',
      title: 'Arte Terapia',
      description: 'Descubre el poder sanador de la expresión creativa. Utiliza el arte como herramienta terapéutica para desbloquear emociones, promover la autoexploración y facilitar procesos de recuperación y autoconocimiento.',
      image: 'img/course_art_therapy.png',
      url: 'cursos/arte-terapia.html'
    }
  ];

  // ─── DOM References ───
  const hexContainer  = document.getElementById('programs-hexagons');
  const bgImage       = document.getElementById('programs-bg-image');
  const titleEl       = document.getElementById('programs-title');
  const descEl        = document.getElementById('programs-description');
  const ctaBtn        = document.getElementById('programs-cta');
  const prevBtn       = document.getElementById('carousel-prev');
  const nextBtn       = document.getElementById('carousel-next');

  let activeIndex = 0;
  let isTransitioning = false;

  // ─── Render Hexagons ───
  function renderHexagons() {
    hexContainer.innerHTML = '';

    courses.forEach(function (course, index) {
      var card = document.createElement('div');
      card.className = 'hex-card' + (index === activeIndex ? ' active' : '');
      card.dataset.index = index;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Seleccionar curso: ' + course.title);
      card.setAttribute('tabindex', '0');

      card.innerHTML =
        '<div class="hex-card__shape">' +
          '<img src="' + course.image + '" alt="' + course.title + '" class="hex-card__img" loading="lazy">' +
        '</div>';

      card.addEventListener('click', function () {
        setActive(index);
      });

      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActive(index);
        }
      });

      hexContainer.appendChild(card);
    });
  }

  // ─── Update Active Course ───
  function setActive(index) {
    if (index === activeIndex || isTransitioning) return;

    isTransitioning = true;
    activeIndex = index;

    // Fade out text
    titleEl.style.opacity = '0';
    descEl.style.opacity = '0';

    setTimeout(function () {
      // Update text content
      titleEl.textContent = courses[activeIndex].title;
      descEl.textContent = courses[activeIndex].description;

      // Fade in text
      titleEl.style.opacity = '1';
      descEl.style.opacity = '1';
    }, 300);

    // Update background and CTA link
    bgImage.style.backgroundImage = 'url(' + courses[activeIndex].image + ')';
    if (ctaBtn) ctaBtn.href = courses[activeIndex].url;

    // Update hexagon states
    var cards = hexContainer.querySelectorAll('.hex-card');
    cards.forEach(function (card, i) {
      if (i === activeIndex) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    setTimeout(function () {
      isTransitioning = false;
    }, 500);
  }

  // ─── Navigation ───
  prevBtn.addEventListener('click', function () {
    var newIndex = (activeIndex - 1 + courses.length) % courses.length;
    setActive(newIndex);
  });

  nextBtn.addEventListener('click', function () {
    var newIndex = (activeIndex + 1) % courses.length;
    setActive(newIndex);
  });

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    var programsSection = document.getElementById('programs');
    var rect = programsSection.getBoundingClientRect();

    // Only if programs section is visible
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      if (e.key === 'ArrowLeft') {
        prevBtn.click();
      } else if (e.key === 'ArrowRight') {
        nextBtn.click();
      }
    }
  });

  // ─── Initialize ───
  function init() {
    renderHexagons();

    // Set initial content
    titleEl.textContent = courses[0].title;
    descEl.textContent = courses[0].description;
    bgImage.style.backgroundImage = 'url(' + courses[0].image + ')';
    if (ctaBtn) ctaBtn.href = courses[0].url;
  }

  init();
})();
