(function () {
  'use strict';

  const anime = window.anime;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const preloader = document.getElementById('preloader');
  body.classList.add('js-ready');

  function showImmediately() {
    body.classList.remove('js-ready');
    if (preloader) preloader.classList.add('is-hidden');
  }

  if (reducedMotion || document.hidden) {
    showImmediately();
    return;
  }

  if (!anime) {
    body.classList.remove('js-ready');
    body.classList.add('css-motion-ready');
    if (preloader) preloader.classList.add('is-hidden');

    window.requestAnimationFrame(function () {
      document.querySelectorAll('.hero-copy > *, .hero-visual').forEach(function (element) {
        element.classList.add('is-visible');
      });
    });

    const revealTargets = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries, currentObserver) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          currentObserver.unobserve(entry.target);
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
      revealTargets.forEach(function (element) { observer.observe(element); });
    } else {
      revealTargets.forEach(function (element) { element.classList.add('is-revealed'); });
    }
    window.setTimeout(function () {
      revealTargets.forEach(function (element) {
        element.classList.add('is-revealed');
      });
    }, 3000);
    return;
  }

  function splitText(element) {
    const text = element.textContent.trim();
    element.setAttribute('aria-label', text);
    element.textContent = '';
    Array.from(text).forEach(function (character) {
      const span = document.createElement('span');
      span.className = 'letter';
      span.setAttribute('aria-hidden', 'true');
      span.innerHTML = character === ' ' ? '&nbsp;' : character;
      element.appendChild(span);
    });
  }
  document.querySelectorAll('[data-split]').forEach(splitText);

  function hidePreloader() {
    if (preloader) preloader.classList.add('is-hidden');
  }
  const loadFallback = window.setTimeout(hidePreloader, 1800);
  window.addEventListener('load', function () {
    window.clearTimeout(loadFallback);
    window.setTimeout(hidePreloader, 400);
  }, { once: true });

  anime({
    targets: '.loader-mark span',
    scaleY: [0.45, 1],
    opacity: [0.55, 1],
    delay: anime.stagger(120),
    duration: 520,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
  });

  anime.timeline({ delay: 500 })
    .add({
      targets: '.hero-title, .hero-title .letter',
      opacity: [0, 1],
      translateY: [22, 0],
      delay: anime.stagger(24),
      duration: 700,
      easing: 'easeOutCubic'
    })
    .add({
      targets: '.hero-role, .hero-role .letter',
      opacity: [0, 1],
      translateY: [10, 0],
      delay: anime.stagger(16),
      duration: 460,
      easing: 'easeOutCubic'
    }, '-=420')
    .add({
      targets: '.hero-copy > :not(.hero-title):not(.hero-role)',
      opacity: [0, 1],
      translateY: [12, 0],
      delay: anime.stagger(65),
      duration: 500,
      easing: 'easeOutCubic'
    }, '-=280')
    .add({
      targets: '.hero-visual',
      opacity: [0, 1],
      scale: [0.82, 1],
      duration: 1050,
      easing: 'easeOutElastic(1, .72)'
    }, '-=650');

  anime({
    targets: '.hero-visual',
    translateY: [-5, 5],
    duration: 3000,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
    delay: 1800
  });

  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      const visible = entries.filter(function (entry) { return entry.isIntersecting; });
      if (!visible.length) return;
      anime({
        targets: visible.map(function (entry) { return entry.target; }),
        opacity: [0, 1],
        translateY: [22, 0],
        delay: anime.stagger(100),
        duration: 650,
        easing: 'easeOutCubic'
      });
      visible.forEach(function (entry) {
        entry.target.classList.add('is-revealed');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(function (element) { observer.observe(element); });
  } else {
    revealTargets.forEach(function (element) {
      element.style.opacity = '1';
      element.style.transform = 'none';
    });
  }
  window.setTimeout(function () {
    revealTargets.forEach(function (element) {
      element.classList.add('is-revealed');
      element.style.opacity = '1';
      element.style.transform = 'none';
    });
  }, 3000);

  document.querySelectorAll('.magnetic').forEach(function (button) {
    button.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      anime.remove(button);
      anime({ targets: button, translateX: x, translateY: y, duration: 220, easing: 'easeOutQuad' });
    });
    button.addEventListener('pointerleave', function () {
      anime.remove(button);
      anime({ targets: button, translateX: 0, translateY: 0, duration: 420, easing: 'easeOutElastic(1, .55)' });
    });
  });

}());
