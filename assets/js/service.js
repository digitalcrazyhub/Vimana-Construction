/**
 * Vimana - Services Page JavaScript
 * Class Prefix: vimana-service-
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. BACK TO TOP BUTTON
     -------------------------------------------------------------------------- */
  const backTopBtn = document.getElementById('vimana-service-back-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backTopBtn?.classList.add('vimana-service-show');
    } else {
      backTopBtn?.classList.remove('vimana-service-show');
    }
  }, { passive: true });

  backTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* --------------------------------------------------------------------------
     2. SCROLL REVEAL ANIMATIONS
     -------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll(
    '.vimana-service-animate-fade-up, .vimana-service-animate-fade-left, .vimana-service-animate-fade-right, .vimana-service-animate-scale-in'
  );

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('vimana-service-animated');
        }, parseInt(delay));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));


  /* --------------------------------------------------------------------------
     3. ANIMATED NUMBER COUNTERS
     -------------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.vimana-service-counter');
  let countersTriggered = false;

  const countUp = (counter) => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = Math.round(target).toLocaleString();
        clearInterval(timer);
      } else {
        counter.textContent = Math.round(current).toLocaleString();
      }
    }, stepTime);
  };

  const statsSection = document.querySelector('.vimana-service-stats');
  if (statsSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersTriggered) {
          counters.forEach(c => countUp(c));
          countersTriggered = true;
        }
      });
    }, { threshold: 0.3 });
    counterObserver.observe(statsSection);
  }


  /* --------------------------------------------------------------------------
     4. FAQ ACCORDION TOGGLE
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.vimana-service-faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.vimana-service-faq-trigger');
    const content = item.querySelector('.vimana-service-faq-content');

    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('vimana-service-faq-open');

      faqItems.forEach(other => {
        other.classList.remove('vimana-service-faq-open');
        const otherContent = other.querySelector('.vimana-service-faq-content');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('vimana-service-faq-open');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });


  /* --------------------------------------------------------------------------
     5. TESTIMONIALS CAROUSEL SLIDER
     -------------------------------------------------------------------------- */
  const track = document.getElementById('vimana-service-testi-track');
  const dots = document.querySelectorAll('.vimana-service-dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  const goToSlide = (index) => {
    if (!track) return;
    currentSlide = index;
    track.style.transform = `translateX(-${100 * index}%)`;

    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add('vimana-service-dot-active');
      } else {
        dot.classList.remove('vimana-service-dot-active');
      }
    });
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx));
  });

  let autoSlideTimer = null;
  if (track && totalSlides > 0) {
    autoSlideTimer = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      goToSlide(currentSlide);
    }, 5000);

    const sliderWrap = document.querySelector('.vimana-service-testi-slider-wrap');
    sliderWrap?.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    sliderWrap?.addEventListener('mouseleave', () => {
      autoSlideTimer = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
      }, 5000);
    });
  }


  /* --------------------------------------------------------------------------
     6. SERVICE QUOTE ENQUIRY MODAL -> REDIRECT TO CONTACT.HTML
     -------------------------------------------------------------------------- */
  const modalTrigger = document.getElementById('vimana-service-modal-trigger');
  const modal = document.getElementById('vimana-service-quote-modal');
  const modalClose = document.getElementById('vimana-service-modal-close');
  const quoteForm = document.getElementById('vimana-service-quote-form');
  const quoteError = document.getElementById('vimana-service-quote-error');

  const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;

  const openModal = () => {
    if (!modal) return;
    modal.classList.add('vimana-service-show');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('vimana-service-quote-name')?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('vimana-service-show');
    modal.setAttribute('aria-hidden', 'true');
    if (quoteError) {
      quoteError.textContent = '';
      quoteError.style.display = 'none';
    }
    modalTrigger?.focus();
  };

  const showQuoteError = (msg) => {
    if (!quoteError) return;
    quoteError.textContent = msg;
    quoteError.style.display = 'block';
  };

  modalTrigger?.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('vimana-service-show')) {
      closeModal();
    }
  });

  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = quoteForm.elements.name?.value.trim() || '';
    const phone = quoteForm.elements.phone?.value.trim() || '';
    const service = quoteForm.elements.service?.value.trim() || '';
    const message = quoteForm.elements.message?.value.trim() || '';

    if (!name) {
      showQuoteError('Please enter your full name.');
      quoteForm.elements.name?.focus();
      return;
    }
    if (!phone || !PHONE_PATTERN.test(phone)) {
      showQuoteError('Please enter a valid phone number.');
      quoteForm.elements.phone?.focus();
      return;
    }
    if (!service) {
      showQuoteError('Please select the service required.');
      quoteForm.elements.service?.focus();
      return;
    }
    if (!message) {
      showQuoteError('Please enter a short project description.');
      quoteForm.elements.message?.focus();
      return;
    }

    if (quoteError) {
      quoteError.textContent = '';
      quoteError.style.display = 'none';
    }

    const params = new URLSearchParams({
      name,
      phone,
      service,
      message,
    });

    window.location.href = `contact.html?${params.toString()}#vimana-contact-form`;
  });


  /* --------------------------------------------------------------------------
     7. BUTTON RIPPLE EFFECT
     -------------------------------------------------------------------------- */
  const rippleButtons = document.querySelectorAll('.vimana-service-ripple');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('vimana-service-ripple-effect');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

});
