document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------------------------------------
     1. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------ */
  const animatedEls = document.querySelectorAll(
    ".bldx-contact-animate-fade-up, .bldx-contact-animate-fade-left, .bldx-contact-animate-fade-right, .bldx-contact-animate-scale-in"
  );

  if (animatedEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add("bldx-contact-animated");
            }, delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------
     2. FAQ ACCORDION
     ------------------------------------------------------------ */
  const faqItems = document.querySelectorAll(".bldx-contact-faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".bldx-contact-faq-trigger");
    const content = item.querySelector(".bldx-contact-faq-content");

    if (!trigger || !content) return;

    if (item.classList.contains("bldx-contact-faq-open")) {
      content.style.maxHeight = content.scrollHeight + "px";
    }

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("bldx-contact-faq-open");

      faqItems.forEach((other) => {
        other.classList.remove("bldx-contact-faq-open");
        other.querySelector(".bldx-contact-faq-trigger")?.setAttribute("aria-expanded", "false");
        const otherContent = other.querySelector(".bldx-contact-faq-content");
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("bldx-contact-faq-open");
        trigger.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  /* ------------------------------------------------------------
     3. BUTTON RIPPLE EFFECT
     ------------------------------------------------------------ */
  document.querySelectorAll(".bldx-contact-ripple").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement("span");
      const size = Math.max(rect.width, rect.height);

      circle.className = "bldx-contact-ripple-circle";
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });

  /* ------------------------------------------------------------
     4. CONTACT FORM VALIDATION
     ------------------------------------------------------------ */
  const form = document.getElementById("bldx-contact-form");
  if (!form) return;

  const successBox = document.getElementById("bldx-contact-success");
  const submitBtn = document.getElementById("bldx-contact-submit-btn");

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/;

  const fieldRules = {
    fullName: { required: true, label: "your full name" },
    email: { required: true, label: "a valid email address", pattern: EMAIL_PATTERN },
    phone: { required: true, label: "a valid phone number", pattern: PHONE_PATTERN },
    subject: { required: true, label: "a subject" },
    service: { required: true, label: "a service" },
    message: { required: true, label: "a message" },
  };

  const setFieldError = (field, message) => {
    const wrap = field.closest(".bldx-contact-field");
    const errorEl = wrap?.querySelector(".bldx-contact-error-msg");
    if (!wrap || !errorEl) return;

    if (message) {
      wrap.classList.add("bldx-contact-field-invalid");
      errorEl.textContent = message;
      errorEl.classList.add("bldx-contact-show");
    } else {
      wrap.classList.remove("bldx-contact-field-invalid");
      errorEl.textContent = "";
      errorEl.classList.remove("bldx-contact-show");
    }
  };

  const validateField = (name) => {
    const field = form.elements[name];
    const rule = fieldRules[name];
    if (!field || !rule) return true;

    const value = field.value.trim();

    if (rule.required && !value) {
      setFieldError(field, `Please enter ${rule.label}.`);
      return false;
    }

    if (rule.pattern && value && !rule.pattern.test(value)) {
      setFieldError(field, `Please enter ${rule.label}.`);
      return false;
    }

    setFieldError(field, "");
    return true;
  };

  Object.keys(fieldRules).forEach((name) => {
    const field = form.elements[name];
    if (!field) return;
    field.addEventListener("blur", () => validateField(name));
    field.addEventListener("input", () => {
      if (field.closest(".bldx-contact-field")?.classList.contains("bldx-contact-field-invalid")) {
        validateField(name);
      }
    });
  });

  const agreeField = document.getElementById("bldx-contact-agree");
  const agreeError = document.getElementById("bldx-contact-agree-error");

  const validateAgree = () => {
    if (!agreeField.checked) {
      agreeError.textContent = "Please agree to the Privacy Policy to continue.";
      agreeError.classList.add("bldx-contact-show");
      return false;
    }
    agreeError.textContent = "";
    agreeError.classList.remove("bldx-contact-show");
    return true;
  };

  agreeField.addEventListener("change", validateAgree);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    Object.keys(fieldRules).forEach((name) => {
      if (!validateField(name)) isValid = false;
    });
    if (!validateAgree()) isValid = false;

    if (!isValid) {
      const firstInvalid = form.querySelector(".bldx-contact-field-invalid .bldx-contact-input, .bldx-contact-checkbox");
      firstInvalid?.focus();
      successBox.classList.remove("bldx-contact-show");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector(".bldx-contact-btn-text").textContent = "SENDING...";

    // Simulate submission (replace with real endpoint integration)
    setTimeout(() => {
      form.reset();
      Object.keys(fieldRules).forEach((name) => setFieldError(form.elements[name], ""));
      submitBtn.disabled = false;
      submitBtn.querySelector(".bldx-contact-btn-text").textContent = "SEND MESSAGE";
      successBox.classList.add("bldx-contact-show");
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

      setTimeout(() => successBox.classList.remove("bldx-contact-show"), 6000);
    }, 900);
  });

});