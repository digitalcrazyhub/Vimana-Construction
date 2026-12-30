/**
 * Vimana - Industrial & Construction Solutions JavaScript
 * Class Prefix: vimana-
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. STICKY HEADER & ACTIVE NAV LINK
     -------------------------------------------------------------------------- */
  const header = document.getElementById('vimana-header');
  const backToTopBtn = document.getElementById('vimana-back-to-top');
  
  const handleScroll = () => {
    if (window.scrollY > 60) {
      header?.classList.add('vimana-sticky');
    } else {
      header?.classList.remove('vimana-sticky');
    }

    if (window.scrollY > 400) {
      backToTopBtn?.classList.add('vimana-show');
    } else {
      backToTopBtn?.classList.remove('vimana-show');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  /* --------------------------------------------------------------------------
     2. MOBILE MENU TOGGLE
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('vimana-mobile-toggle');
  const navMenu = document.getElementById('vimana-nav-menu');

  mobileToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('vimana-mobile-open');
    mobileToggle.classList.toggle('vimana-toggle-active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu?.contains(e.target) && !mobileToggle?.contains(e.target)) {
      navMenu?.classList.remove('vimana-mobile-open');
    }
  });


  /* --------------------------------------------------------------------------
     3. INTERSECTION OBSERVER - SCROLL ANIMATIONS
     -------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll(
    '.vimana-animate-fade-up, .vimana-animate-fade-left, .vimana-animate-fade-right, .vimana-animate-scale-in'
  );

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15
  };

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('vimana-animated');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => animationObserver.observe(el));


  /* --------------------------------------------------------------------------
     4. ANIMATED NUMBER COUNTERS
     -------------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.vimana-counter');
  let countersTriggered = false;

  const countUp = (counter) => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const decimals = parseInt(counter.getAttribute('data-decimals') || 0);
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toFixed(decimals);
        clearInterval(timer);
      } else {
        counter.textContent = current.toFixed(decimals);
      }
    }, stepTime);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersTriggered) {
        counters.forEach(counter => countUp(counter));
        countersTriggered = true;
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.vimana-stats-section');
  if (statsSection) counterObserver.observe(statsSection);
  const whyUsSection = document.querySelector('.vimana-why-us-section');
  if (whyUsSection) counterObserver.observe(whyUsSection);


  /* --------------------------------------------------------------------------
     5. FAQ ACCORDION TOGGLE
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.vimana-faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.vimana-faq-trigger');
    const content = item.querySelector('.vimana-faq-content');

    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('vimana-faq-open');

      // Close all other accordion items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('vimana-faq-open');
        const otherTrigger = otherItem.querySelector('.vimana-faq-trigger');
        const otherContent = otherItem.querySelector('.vimana-faq-content');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('vimana-faq-open');
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });


  /* --------------------------------------------------------------------------
     6. TESTIMONIALS SLIDER CAROUSEL
     -------------------------------------------------------------------------- */
  const track = document.getElementById('vimana-testimonial-track');
  const dots = document.querySelectorAll('.vimana-dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  const goToSlide = (index) => {
    if (!track) return;
    currentSlide = index;
    const cardWidth = track.children[0]?.clientWidth || 0;
    const gap = 32; // 2rem
    track.style.transform = `translateX(-${(cardWidth + gap) * index}px)`;

    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add('vimana-dot-active');
      } else {
        dot.classList.remove('vimana-dot-active');
      }
    });
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx));
  });

  // Auto slide interval
  let autoSlideTimer = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
  }, 5000);

  // Pause on hover
  const sliderWrap = document.querySelector('.vimana-slider-wrap');
  sliderWrap?.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
  sliderWrap?.addEventListener('mouseleave', () => {
    autoSlideTimer = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      goToSlide(currentSlide);
    }, 5000);
  });


  /* --------------------------------------------------------------------------
     7. BUTTON RIPPLE EFFECT
     -------------------------------------------------------------------------- */
  const rippleButtons = document.querySelectorAll('.vimana-ripple');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('vimana-ripple-effect');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });


  /* --------------------------------------------------------------------------
     8. ABOUT SECTION TABS
     -------------------------------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.vimana-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('vimana-tab-active'));
      btn.classList.add('vimana-tab-active');
    });
  });

});
