/**
 * Vimana - About Us JavaScript
 * Class Prefix: vimana-about-
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. STICKY HEADER & BACK TO TOP
     -------------------------------------------------------------------------- */
  const header = document.getElementById('vimana-about-header');
  const backTopBtn = document.getElementById('vimana-about-back-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header?.classList.add('vimana-about-sticky');
    } else {
      header?.classList.remove('vimana-about-sticky');
    }

    if (window.scrollY > 400) {
      backTopBtn?.classList.add('vimana-about-show');
    } else {
      backTopBtn?.classList.remove('vimana-about-show');
    }
  }, { passive: true });

  backTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* --------------------------------------------------------------------------
     2. MOBILE MENU TOGGLE
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('vimana-about-mobile-toggle');
  const navMenu = document.getElementById('vimana-about-nav-menu');

  mobileToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('vimana-about-mobile-open');
  });

  document.addEventListener('click', (e) => {
    if (!navMenu?.contains(e.target) && !mobileToggle?.contains(e.target)) {
      navMenu?.classList.remove('vimana-about-mobile-open');
    }
  });


  /* --------------------------------------------------------------------------
     3. SCROLL REVEAL ANIMATIONS
     -------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll(
    '.vimana-about-animate-fade-up, .vimana-about-animate-fade-left, .vimana-about-animate-fade-right, .vimana-about-animate-scale-in'
  );

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('vimana-about-animated');
        }, parseInt(delay));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedElements.forEach(el => observer.observe(el));


  /* --------------------------------------------------------------------------
     4. ANIMATED COUNTERS
     -------------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.vimana-about-counter');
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
        counter.textContent = Math.round(target);
        clearInterval(timer);
      } else {
        counter.textContent = Math.round(current);
      }
    }, stepTime);
  };

  const statsSection = document.querySelector('.vimana-about-stats-section');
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
     5. LIGHTBOX MODAL
     -------------------------------------------------------------------------- */
  const certCards = document.querySelectorAll('.vimana-about-cert-card');
  const lightbox = document.getElementById('vimana-about-lightbox');
  const lightboxImg = document.getElementById('vimana-about-lightbox-img');
  const lightboxClose = document.getElementById('vimana-about-lightbox-close');

  const closeLightbox = () => {
    lightbox?.classList.remove('vimana-about-show');
    lightbox?.setAttribute('aria-hidden', 'true');
  };

  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const imgSrc = card.getAttribute('data-img');
      if (lightboxImg && imgSrc) {
        lightboxImg.src = imgSrc;
        lightbox?.classList.add('vimana-about-show');
        lightbox?.setAttribute('aria-hidden', 'false');
        lightboxClose?.focus();
      }
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('vimana-about-show')) {
      closeLightbox();
    }
  });


  /* --------------------------------------------------------------------------
     6. FAQ ACCORDION
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.vimana-about-faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.vimana-about-faq-trigger');
    const content = item.querySelector('.vimana-about-faq-content');

    trigger?.addEventListener('click', () => {
      const isOpen = item.classList.contains('vimana-about-faq-open');

      faqItems.forEach(other => {
        other.classList.remove('vimana-about-faq-open');
        const otherContent = other.querySelector('.vimana-about-faq-content');
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('vimana-about-faq-open');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });


  /* --------------------------------------------------------------------------
     7. BUTTON RIPPLE EFFECT
     -------------------------------------------------------------------------- */
  const rippleButtons = document.querySelectorAll('.vimana-about-ripple');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('vimana-about-ripple-effect');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });


  /* --------------------------------------------------------------------------
     8. NEWSLETTER FORM
     -------------------------------------------------------------------------- */
  const newsForm = document.getElementById('vimana-about-news-form');
  newsForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to Vimana updates!');
    newsForm.reset();
  });

});
