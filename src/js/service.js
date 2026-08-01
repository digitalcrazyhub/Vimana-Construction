/**
 * BULIDX - Services Page JavaScript
 * Class Prefix: bldx-srv-
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. BACK TO TOP BUTTON
     -------------------------------------------------------------------------- */
  const backTopBtn = document.getElementById('bldx-srv-back-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backTopBtn?.classList.add('bldx-srv-show');
    } else {
      backTopBtn?.classList.remove('bldx-srv-show');
    }
  });

  backTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* --------------------------------------------------------------------------
     2. SCROLL REVEAL ANIMATIONS
     -------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll(
    '.bldx-srv-animate-fade-up, .bldx-srv-animate-fade-left, .bldx-srv-animate-fade-right, .bldx-srv-animate-scale-in'
  );

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('bldx-srv-animated');
        }, parseInt(delay));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));


  /* --------------------------------------------------------------------------
     3. ANIMATED NUMBER COUNTERS
     -------------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.bldx-srv-counter');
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

  const statsSection = document.querySelector('.bldx-srv-stats');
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
  const faqItems = document.querySelectorAll('.bldx-srv-faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.bldx-srv-faq-trigger');
    const content = item.querySelector('.bldx-srv-faq-content');

    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('bldx-srv-faq-open');

      faqItems.forEach(other => {
        other.classList.remove('bldx-srv-faq-open');
        const otherContent = other.querySelector('.bldx-srv-faq-content');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('bldx-srv-faq-open');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });


  /* --------------------------------------------------------------------------
     5. TESTIMONIALS CAROUSEL SLIDER
     -------------------------------------------------------------------------- */
  const track = document.getElementById('bldx-srv-testi-track');
  const dots = document.querySelectorAll('.bldx-srv-dot');
  let currentSlide = 0;
  const totalSlides = dots.length;

  const goToSlide = (index) => {
    if (!track) return;
    currentSlide = index;
    track.style.transform = `translateX(-${100 * index}%)`;

    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add('bldx-srv-dot-active');
      } else {
        dot.classList.remove('bldx-srv-dot-active');
      }
    });
  };

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx));
  });

  let autoSlideTimer = setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
  }, 5000);

  const sliderWrap = document.querySelector('.bldx-srv-testi-slider-wrap');
  sliderWrap?.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
  sliderWrap?.addEventListener('mouseleave', () => {
    autoSlideTimer = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      goToSlide(currentSlide);
    }, 5000);
  });


  /* --------------------------------------------------------------------------
     6. PROPOSAL REQUEST MODAL
     -------------------------------------------------------------------------- */
  const modalTrigger = document.getElementById('bldx-srv-modal-trigger');
  const modal = document.getElementById('bldx-srv-quote-modal');
  const modalClose = document.getElementById('bldx-srv-modal-close');
  const quoteForm = document.getElementById('bldx-srv-quote-form');

  modalTrigger?.addEventListener('click', () => {
    modal?.classList.add('bldx-srv-show');
  });

  modalClose?.addEventListener('click', () => {
    modal?.classList.remove('bldx-srv-show');
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('bldx-srv-show');
    }
  });

  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you! Your proposal request has been submitted to BULIDX engineering team.');
    quoteForm.reset();
    modal?.classList.remove('bldx-srv-show');
  });


  /* --------------------------------------------------------------------------
     7. BUTTON RIPPLE EFFECT
     -------------------------------------------------------------------------- */
  const rippleButtons = document.querySelectorAll('.bldx-srv-ripple');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('bldx-srv-ripple-effect');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

});
