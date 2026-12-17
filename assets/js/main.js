(function () {
  'use strict';

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      menuToggle.innerHTML = '<i class="fa-solid ' + (isOpen ? 'fa-xmark' : 'fa-bars') + '" aria-hidden="true"></i>';
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
        menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  document.querySelectorAll('img[data-fallback]').forEach(function (image) {
    function showFallback() {
      image.style.display = 'none';
      const fallback = document.getElementById(image.dataset.fallback);
      if (fallback) fallback.classList.add('is-visible');
    }
    image.addEventListener('error', showFallback);
    if (image.complete && image.naturalWidth === 0) showFallback();
  });

  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const category = button.dataset.filter;
      filterButtons.forEach(function (item) {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach(function (card) {
        card.classList.toggle('is-filtered', category !== 'all' && card.dataset.category !== category);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxEmpty = document.getElementById('lightbox-empty');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let lastFocusedElement = null;

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lightboxImage) {
      lightboxImage.removeAttribute('src');
      lightboxImage.classList.remove('is-visible');
    }
    if (lightboxEmpty) lightboxEmpty.classList.remove('is-visible');
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  document.querySelectorAll('.lightbox-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (!lightbox || !lightboxImage || !lightboxCaption || !lightboxEmpty) return;
      lastFocusedElement = trigger;
      lightboxCaption.textContent = trigger.dataset.caption || '';
      lightboxImage.classList.remove('is-visible');
      lightboxEmpty.classList.remove('is-visible');
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      lightbox.querySelector('.lightbox-close').focus();
      lightboxImage.onload = function () { lightboxImage.classList.add('is-visible'); };
      lightboxImage.onerror = function () { lightboxEmpty.classList.add('is-visible'); };
      lightboxImage.src = trigger.dataset.image;
      if (lightboxImage.complete && lightboxImage.naturalWidth > 0) lightboxImage.classList.add('is-visible');
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll('.lightbox-close, .lightbox-backdrop').forEach(function (button) {
      button.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'Tab' && lightbox.classList.contains('is-open') && event.shiftKey && document.activeElement === lightbox.querySelector('.lightbox-close')) {
        event.preventDefault();
        lightbox.querySelector('.lightbox-close').focus();
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formNote = document.getElementById('form-note');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const formData = new FormData(contactForm);
      const name = String(formData.get('name')).trim();
      const email = String(formData.get('email')).trim();
      const message = String(formData.get('message')).trim();
      const subject = encodeURIComponent('Portfolio message from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      if (formNote) formNote.textContent = 'Your email app will open with the message ready to send.';
      window.location.href = 'mailto:tokcunia@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
}());
