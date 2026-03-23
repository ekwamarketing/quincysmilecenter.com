// Quincy Smile Center - Dr. Stephen Matarazzo
// Main JavaScript

(function () {
  'use strict';

  // ---- Mobile Navigation ----
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu when a non-dropdown link is clicked
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (!link.closest('.has-dropdown') || link.closest('.dropdown')) {
          navMenu.classList.remove('open');
          navToggle.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', 'Open menu');
        }
      });
    });

    // Mobile dropdown toggle
    var dropdownParents = navMenu.querySelectorAll('.has-dropdown > a');
    dropdownParents.forEach(function (parentLink) {
      parentLink.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          parentLink.parentElement.classList.toggle('open');
        }
      });
    });
  }

  // ---- Hero Slider ----
  var slides = document.querySelectorAll('.slide');
  var sliderDots = document.querySelector('.slider-dots');
  var prevBtn = document.querySelector('.slider-prev');
  var nextBtn = document.querySelector('.slider-next');
  var currentSlide = 0;
  var slideInterval;

  if (slides.length > 0) {
    // Create dots
    if (sliderDots) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        dot.addEventListener('click', function () {
          goToSlide(i);
          resetInterval();
        });
        sliderDots.appendChild(dot);
      });
    }

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      var dots = sliderDots ? sliderDots.querySelectorAll('.slider-dot') : [];
      if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

      currentSlide = (index + slides.length) % slides.length;

      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    function resetInterval() {
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 6000);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextSlide();
        resetInterval();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prevSlide();
        resetInterval();
      });
    }

    // Auto-advance
    slideInterval = setInterval(nextSlide, 6000);

    // Pause on hover
    var sliderEl = document.querySelector('.hero-slider');
    if (sliderEl) {
      sliderEl.addEventListener('mouseenter', function () {
        clearInterval(slideInterval);
      });
      sliderEl.addEventListener('mouseleave', function () {
        slideInterval = setInterval(nextSlide, 6000);
      });
    }
  }

  // ---- Video Testimonial Play Buttons ----
  var playBtns = document.querySelectorAll('.video-play-btn');
  playBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var embedDiv = btn.closest('.video-embed');
      var vimeoId = embedDiv.getAttribute('data-vimeo-id');
      if (vimeoId) {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://player.vimeo.com/video/' + vimeoId + '?autoplay=1';
        iframe.width = '100%';
        iframe.height = '100%';
        iframe.frameBorder = '0';
        iframe.allow = 'autoplay; fullscreen';
        iframe.allowFullscreen = true;
        iframe.style.position = 'absolute';
        iframe.style.top = '0';
        iframe.style.left = '0';
        embedDiv.style.position = 'relative';
        embedDiv.innerHTML = '';
        embedDiv.appendChild(iframe);
      }
    });
  });

  // ---- Newsletter Form ----
  var newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = newsletterForm.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Subscribed!';
      btn.disabled = true;
      newsletterForm.reset();
      setTimeout(function () {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 3000);
    });
  }

  // ---- Scroll-Reveal Animation ----
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll('.service-card, .philosophy-item, .video-testimonial')
      .forEach(function (el) {
        observer.observe(el);
      });
  }
})();
