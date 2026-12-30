document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------------------------------------
     1. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------ */
  const animatedEls = document.querySelectorAll(
    ".vimana-contact-animate-fade-up, .vimana-contact-animate-fade-left, .vimana-contact-animate-fade-right, .vimana-contact-animate-scale-in"
  );

  if (animatedEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              entry.target.classList.add("vimana-contact-animated");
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
  const faqItems = document.querySelectorAll(".vimana-contact-faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".vimana-contact-faq-trigger");
    const content = item.querySelector(".vimana-contact-faq-content");

    if (!trigger || !content) return;

    if (item.classList.contains("vimana-contact-faq-open")) {
      content.style.maxHeight = content.scrollHeight + "px";
    }

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("vimana-contact-faq-open");

      faqItems.forEach((other) => {
        other.classList.remove("vimana-contact-faq-open");
        other.querySelector(".vimana-contact-faq-trigger")?.setAttribute("aria-expanded", "false");
        const otherContent = other.querySelector(".vimana-contact-faq-content");
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("vimana-contact-faq-open");
        trigger.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  /* ------------------------------------------------------------
     3. BUTTON RIPPLE EFFECT
     ------------------------------------------------------------ */
  document.querySelectorAll(".vimana-contact-ripple").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement("span");
      const size = Math.max(rect.width, rect.height);

      circle.className = "vimana-contact-ripple-circle";
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;

      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });

  /* ------------------------------------------------------------
     4. CONTACT FORM VALIDATION & WHATSAPP / EMAIL ENQUIRIES
     ------------------------------------------------------------ */
  const form = document.getElementById("vimana-contact-form");
  if (!form) return;

  const COMPANY_NAME = "Vimana Planners & Construction";
  const WHATSAPP_NUMBER = "919087756407";
  const OFFICIAL_EMAIL = "vimanaconstructions@gmail.com";

  const feedbackBox = document.getElementById("vimana-contact-success");
  const feedbackText = document.getElementById("vimana-contact-feedback-text");
  const emailBtn = document.getElementById("vimana-contact-email-btn");

  /* Safely prefill form fields from URL parameters (e.g. from service.html quote modal) */
  const prefillFromQuery = () => {
    const params = new URLSearchParams(window.location.search);
    if (!params.toString()) return;

    const paramName = params.get("name")?.trim();
    const paramPhone = params.get("phone")?.trim();
    const paramService = params.get("service")?.trim();
    const paramMessage = params.get("message")?.trim();
    const paramSubject = params.get("subject")?.trim();

    if (paramName && form.elements.fullName) {
      form.elements.fullName.value = paramName;
    }
    if (paramPhone && form.elements.phone) {
      form.elements.phone.value = paramPhone;
    }
    if (paramService && form.elements.service) {
      const options = Array.from(form.elements.service.options);
      const match = options.find((opt) => opt.value === paramService);
      if (match) {
        form.elements.service.value = paramService;
      }
    }
    if (paramMessage && form.elements.message) {
      form.elements.message.value = paramMessage;
    }
    if (form.elements.subject && !form.elements.subject.value.trim()) {
      if (paramSubject) {
        form.elements.subject.value = paramSubject;
      } else if (paramService) {
        form.elements.subject.value = `Quote Enquiry: ${paramService}`;
      }
    }
  };

  prefillFromQuery();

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
    const wrap = field?.closest(".vimana-contact-field");
    const errorEl = wrap?.querySelector(".vimana-contact-error-msg");
    if (!wrap || !errorEl) return;

    if (message) {
      wrap.classList.add("vimana-contact-field-invalid");
      errorEl.textContent = message;
      errorEl.classList.add("vimana-contact-show");
    } else {
      wrap.classList.remove("vimana-contact-field-invalid");
      errorEl.textContent = "";
      errorEl.classList.remove("vimana-contact-show");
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
      if (field.closest(".vimana-contact-field")?.classList.contains("vimana-contact-field-invalid")) {
        validateField(name);
      }
    });
  });

  const agreeField = document.getElementById("vimana-contact-agree");
  const agreeError = document.getElementById("vimana-contact-agree-error");

  const validateAgree = () => {
    if (!agreeField?.checked) {
      agreeError.textContent = "Please agree to the Privacy Policy to continue.";
      agreeError.classList.add("vimana-contact-show");
      return false;
    }
    agreeError.textContent = "";
    agreeError.classList.remove("vimana-contact-show");
    return true;
  };

  agreeField?.addEventListener("change", validateAgree);

  const validateAll = () => {
    let isValid = true;
    Object.keys(fieldRules).forEach((name) => {
      if (!validateField(name)) isValid = false;
    });
    if (!validateAgree()) isValid = false;

    if (!isValid) {
      const firstInvalid = form.querySelector(".vimana-contact-field-invalid .vimana-contact-input, .vimana-contact-checkbox");
      firstInvalid?.focus();
      feedbackBox?.classList.remove("vimana-contact-show");
    }
    return isValid;
  };

  const collectEnquiryData = () => ({
    fullName: form.elements.fullName.value.trim(),
    company: form.elements.company.value.trim(),
    email: form.elements.email.value.trim(),
    phone: form.elements.phone.value.trim(),
    subject: form.elements.subject.value.trim(),
    service: form.elements.service.value.trim(),
    message: form.elements.message.value.trim(),
  });

  const formatEnquiryBody = (data) => {
    const lines = [
      `Hello ${COMPANY_NAME},`,
      "",
      "I would like to submit an enquiry with the following details:",
      "",
      `Name: ${data.fullName}`,
    ];
    if (data.company) lines.push(`Company: ${data.company}`);
    lines.push(
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service Required: ${data.service}`,
      `Subject: ${data.subject}`,
      "",
      "Message:",
      data.message
    );
    return lines.join("\n");
  };

  const showFeedback = (text) => {
    if (feedbackText) feedbackText.textContent = text;
    if (feedbackBox) {
      feedbackBox.classList.add("vimana-contact-show");
      feedbackBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  /* Future PHP Backend Integration Hook:
   * Replace or augment handleChannelDispatch() with a fetch() POST to
   * /backend/api/v1/contact.php once the PHP/MySQL backend is approved.
   */
  const handleChannelDispatch = (channel) => {
    if (!validateAll()) return;

    const data = collectEnquiryData();
    const bodyText = formatEnquiryBody(data);

    if (channel === "whatsapp") {
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bodyText)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      showFeedback("WhatsApp has been opened with your enquiry prefilled. Please review and press Send in WhatsApp to complete your enquiry.");
    } else if (channel === "email") {
      const mailSubject = `Website Enquiry: ${data.subject || data.service} - ${data.fullName}`;
      const mailtoUrl = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      showFeedback("Your email app has been opened with your enquiry prefilled. Your email is not sent automatically â€” please review and press Send in your email app.");
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleChannelDispatch("whatsapp");
  });

  emailBtn?.addEventListener("click", () => {
    handleChannelDispatch("email");
  });

});