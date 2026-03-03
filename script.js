/* ============================================
   LIGHTS & STONES — script.js
   Premium Chandelier Brand — Interactive Logic
   ============================================ */

(function () {
  'use strict';

  // ── DOM References ──────────────────────────
  const preloader      = document.getElementById('preloader');
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar         = document.getElementById('navbar');
  const navLinks       = document.getElementById('navLinks');
  const hamburger      = document.getElementById('hamburger');
  const darkToggle     = document.getElementById('darkToggle');
  const cursorGlow     = document.getElementById('cursorGlow');
  const heroBg         = document.getElementById('heroBg');
  const productsGrid   = document.getElementById('productsGrid');
  const filterBtns     = document.querySelectorAll('.filter-btn');
  const productCards   = document.querySelectorAll('.product-card');
  const modal          = document.getElementById('productModal');
  const modalClose     = document.getElementById('modalClose');
  const modalImage     = document.getElementById('modalImage');
  const modalName      = document.getElementById('modalName');
  const modalStyle     = document.getElementById('modalStyle');
  const modalDesc      = document.getElementById('modalDesc');
  const modalPrice     = document.getElementById('modalPrice');
  const modalBuyBtn    = document.getElementById('modalBuyBtn');
  const backToTopBtn   = document.getElementById('backToTop');
  const contactForm    = document.getElementById('contactForm');
  const navAnchorLinks = document.querySelectorAll('.navbar-links a[href^="#"]');

  // ── 1. Preloader ────────────────────────────
  window.addEventListener('load', function () {
    setTimeout(function () {
      preloader.classList.add('hidden');
    }, 1200);
  });

  // ── 2. Scroll Progress Bar ──────────────────
  function updateScrollProgress() {
    var scrollTop  = window.pageYOffset || document.documentElement.scrollTop;
    var docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    var scrollPct  = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPct + '%';
  }

  // ── 3. Navbar Scroll Effect ─────────────────
  function handleNavbarScroll() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // ── 4. Active Nav Link Highlight ────────────
  function updateActiveNavLink() {
    var scrollY      = window.pageYOffset + window.innerHeight / 3;
    var sections     = document.querySelectorAll('section[id]');

    sections.forEach(function (section) {
      var top    = section.offsetTop;
      var height = section.offsetHeight;
      var id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navAnchorLinks.forEach(function (a) {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + id) {
            a.classList.add('active');
          }
        });
      }
    });
  }

  // ── 5. Parallax Hero ───────────────────────
  function handleParallax() {
    if (window.innerWidth < 768) return;            // skip on mobile
    var scrollY = window.pageYOffset;
    if (heroBg) {
      heroBg.style.transform = 'translateY(' + scrollY * 0.35 + 'px) scale(1.05)';
    }
  }

  // ── 6. Back to Top Button ──────────────────
  function handleBackToTop() {
    if (window.pageYOffset > 600) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  // Consolidated scroll handler
  function onScroll() {
    updateScrollProgress();
    handleNavbarScroll();
    updateActiveNavLink();
    handleParallax();
    handleBackToTop();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();   // initial call

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 7. Hamburger / Mobile Menu ─────────────
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navAnchorLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ── 8. Dark Mode Toggle ────────────────────
  function setDarkMode(dark) {
    if (dark) {
      document.body.classList.add('dark-mode');
      darkToggle.textContent = '🌙';
      localStorage.setItem('ls-dark', '1');
    } else {
      document.body.classList.remove('dark-mode');
      darkToggle.textContent = '☀️';
      localStorage.setItem('ls-dark', '0');
    }
  }

  darkToggle.addEventListener('click', function () {
    setDarkMode(!document.body.classList.contains('dark-mode'));
  });

  // Persist preference
  if (localStorage.getItem('ls-dark') === '1') {
    setDarkMode(true);
  }

  // ── 9. Cursor Glow Effect ──────────────────
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', function (e) {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top  = e.clientY + 'px';
    });
  }

  // ── 10. Scroll Reveal (Intersection Observer) ──
  var revealElements   = document.querySelectorAll('.reveal');
  var staggerItems     = document.querySelectorAll('.stagger-item');

  var revealObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12
  };

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Stagger animation for grid items
  var staggerObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, index * 120);
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  staggerItems.forEach(function (el) {
    staggerObserver.observe(el);
  });

  // ── 11. Product Filtering ──────────────────
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      // Update active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      productCards.forEach(function (card) {
        var style = card.getAttribute('data-style');

        if (filter === 'all' || style === filter) {
          card.classList.remove('hide');
          card.classList.add('show');
        } else {
          card.classList.remove('show');
          card.classList.add('hide');
        }
      });
    });
  });

  // ── 12. Product Modal ─────────────────────
  productCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var name  = this.getAttribute('data-name');
      var price = this.getAttribute('data-price');
      var desc  = this.getAttribute('data-desc');
      var img   = this.getAttribute('data-img');
      var style = this.getAttribute('data-style');

      modalImage.src       = img;
      modalImage.alt       = name;
      modalName.textContent  = name;
      modalStyle.textContent = style.charAt(0).toUpperCase() + style.slice(1) + ' Collection';
      modalDesc.textContent  = desc;
      modalPrice.textContent = price;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  modalBuyBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // ── 13. Contact Form Handling ──────────────
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var btn = this.querySelector('button[type="submit"]');
    var originalHTML = btn.innerHTML;
    btn.innerHTML = '✓ Message Sent!';
    btn.style.pointerEvents = 'none';

    setTimeout(function () {
      btn.innerHTML = originalHTML;
      btn.style.pointerEvents = '';
      contactForm.reset();
    }, 2500);
  });

  // ── 14. Smooth Scroll for all anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = 80; // navbar height
        var top    = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // ── 15. Counter Animation for Stats ────────
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-number');
    counters.forEach(function (counter) {
      var text = counter.textContent.trim();
      // Extract number and suffix  (e.g. "37+" → 37, "+")
      var match = text.match(/([0-9,.]+)(.*)$/);
      if (!match) return;

      var target = parseInt(match[1].replace(/,/g, ''), 10);
      var suffix = match[2];
      var current = 0;
      var increment = Math.ceil(target / 60);
      var duration = 1500;
      var stepTime = duration / (target / increment);

      function step() {
        current += increment;
        if (current >= target) {
          counter.textContent = target.toLocaleString() + suffix;
          return;
        }
        counter.textContent = current.toLocaleString() + suffix;
        setTimeout(step, stepTime);
      }

      step();
    });
  }

  // Trigger counter animation when about section is visible
  var aboutSection = document.getElementById('about');
  var counterAnimated = false;

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !counterAnimated) {
        counterAnimated = true;
        animateCounters();
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if (aboutSection) {
    counterObserver.observe(aboutSection);
  }

})();
