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
      if (fallback) {
        fallback.classList.add('is-visible');
        fallback.setAttribute('aria-hidden', 'false');
      }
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
        const categories = (card.dataset.category || '').split(/\s+/);
        card.classList.toggle('is-filtered', category !== 'all' && !categories.includes(category));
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
      lightboxImage.onload = null;
      lightboxImage.onerror = null;
      lightboxImage.removeAttribute('src');
      lightboxImage.setAttribute('alt', '');
      lightboxImage.classList.remove('is-visible');
    }
    if (lightboxEmpty) lightboxEmpty.classList.remove('is-visible');
    const lightboxContent = lightbox ? lightbox.querySelector('.lightbox-content') : null;
    if (lightboxContent) lightboxContent.classList.remove('is-certificate');
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  document.querySelectorAll('.lightbox-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (!lightbox || !lightboxImage || !lightboxCaption || !lightboxEmpty) return;
      const lightboxContent = lightbox.querySelector('.lightbox-content');
      const lightboxClose = lightbox.querySelector('.lightbox-close');
      if (!lightboxContent || !lightboxClose) return;
      lastFocusedElement = trigger;
      lightboxCaption.textContent = trigger.dataset.caption || '';
      lightboxImage.setAttribute('alt', trigger.dataset.caption || 'Image preview');
      lightboxImage.classList.remove('is-visible');
      lightboxEmpty.classList.remove('is-visible');
      lightboxContent.classList.toggle('is-certificate', trigger.classList.contains('certificate-preview'));
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      lightboxClose.focus();
      lightboxImage.onload = null;
      lightboxImage.onerror = null;
      if (!trigger.dataset.image) {
        lightboxEmpty.classList.add('is-visible');
        return;
      }
      lightboxImage.onload = function () { lightboxImage.classList.add('is-visible'); };
      lightboxImage.onerror = function () {
        lightboxImage.classList.remove('is-visible');
        lightboxImage.removeAttribute('src');
        lightboxEmpty.classList.add('is-visible');
      };
      lightboxImage.src = trigger.dataset.image;
      if (lightboxImage.complete && lightboxImage.naturalWidth > 0) lightboxImage.classList.add('is-visible');
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll('.lightbox-close, .lightbox-backdrop').forEach(function (button) {
      button.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', function (event) {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(lightbox.querySelectorAll('button:not([disabled]):not(.lightbox-backdrop), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first) {
          event.preventDefault();
          return;
        }
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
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
