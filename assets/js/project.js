document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------------------------------------
     1. SCROLL-IN ANIMATIONS (fade-up / fade-left / fade-right)
     ------------------------------------------------------------ */
  const animatedEls = document.querySelectorAll(
    ".vimana-project-animate-fade-up, .vimana-project-animate-fade-left, .vimana-project-animate-fade-right, .vimana-project-animate-scale-in"
  );

  if (animatedEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add("vimana-project-animated");
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------
     2. STAT COUNTERS
     ------------------------------------------------------------ */
  const counters = document.querySelectorAll(".vimana-project-counter");

  if (counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const target = parseInt(el.dataset.target, 10) || 0;
          const duration = 1500;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(progress * target);
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = target;
            }
          };

          requestAnimationFrame(tick);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------
     3. PROJECT CATEGORY FILTER BAR
     ------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".vimana-project-filter-btn");
  const galleryItems = document.querySelectorAll(".vimana-project-gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("vimana-project-filter-active"));
      btn.classList.add("vimana-project-filter-active");

      const filter = btn.dataset.filter;

      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("vimana-project-hide", !match);
      });
    });
  });

  /* ------------------------------------------------------------
     4. LOAD MORE PROJECTS (reveals any items hidden beyond a cap)
     ------------------------------------------------------------ */
  const loadMoreBtn = document.getElementById("vimana-project-load-more");
  const INITIAL_VISIBLE = 8;

  if (loadMoreBtn) {
    galleryItems.forEach((item, i) => {
      if (i >= INITIAL_VISIBLE) item.classList.add("vimana-project-hide");
    });

    if (galleryItems.length <= INITIAL_VISIBLE) {
      loadMoreBtn.style.display = "none";
    }

    loadMoreBtn.addEventListener("click", () => {
      galleryItems.forEach((item) => item.classList.remove("vimana-project-hide"));
      loadMoreBtn.style.display = "none";
    });
  }

  /* ------------------------------------------------------------
     5. GALLERY LIGHTBOX
     ------------------------------------------------------------ */
  const lightbox = document.getElementById("vimana-project-lightbox");
  const lightboxImg = document.getElementById("vimana-project-lightbox-img");
  const lightboxClose = document.getElementById("vimana-project-lightbox-close");
  const galBtns = document.querySelectorAll(".vimana-project-gal-btn");

  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Project Inspection";
    lightbox.classList.add("vimana-project-show");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("vimana-project-show");
    document.body.style.overflow = "";
  };

  galBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.img;
      const alt = btn.closest(".vimana-project-gallery-item")?.querySelector("img")?.alt;
      openLightbox(src, alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------
     6. TESTIMONIAL SLIDER
     ------------------------------------------------------------ */
  const testiTrack = document.getElementById("vimana-project-testi-track");
  const testiDots = document.querySelectorAll(".vimana-project-dot");

  if (testiTrack && testiDots.length) {
    testiDots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        testiTrack.style.transform = `translateX(-${index * 100}%)`;
        testiDots.forEach((d) => d.classList.remove("vimana-project-dot-active"));
        dot.classList.add("vimana-project-dot-active");
      });
    });
  }

  /* ------------------------------------------------------------
     7. FAQ ACCORDION
     ------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".vimana-project-faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".vimana-project-faq-trigger");
    const content = item.querySelector(".vimana-project-faq-content");

    if (!trigger || !content) return;

    if (item.classList.contains("vimana-project-faq-open")) {
      content.style.maxHeight = content.scrollHeight + "px";
    }

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("vimana-project-faq-open");

      faqItems.forEach((other) => {
        other.classList.remove("vimana-project-faq-open");
        other.querySelector(".vimana-project-faq-trigger")?.setAttribute("aria-expanded", "false");
        const otherContent = other.querySelector(".vimana-project-faq-content");
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("vimana-project-faq-open");
        trigger.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  /* ------------------------------------------------------------
     8. BACK TO TOP
     ------------------------------------------------------------ */
  const backTopBtn = document.getElementById("vimana-project-back-top");

  if (backTopBtn) {
    window.addEventListener("scroll", () => {
      backTopBtn.classList.toggle("vimana-project-show", window.scrollY > 400);
    }, { passive: true });

    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------
     9. "START A PROJECT REQUEST" CTA MODAL TRIGGER
     (hooks up if a modal is present; safely no-ops otherwise)
     ------------------------------------------------------------ */
  const modalTrigger = document.getElementById("vimana-project-modal-trigger");
  if (modalTrigger) {
    modalTrigger.addEventListener("click", () => {
      window.location.hash = "cta";
    });
  }

});