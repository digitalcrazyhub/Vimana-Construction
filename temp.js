/* =====================================================
   VM NAVBAR — BEHAVIOUR
   Vanilla JS only. All identifiers prefixed "vm".
   Wrapped in an IIFE so nothing leaks to the global scope.
   ===================================================== */
(function vmNavbarInit() {
  "use strict";

  /* ---------------------------------------------------
     0. ELEMENT REFERENCES
     --------------------------------------------------- */
  var vmNavbarEl = document.getElementById("vmNavbar");
  if (!vmNavbarEl) return; // navbar markup not on this page

  var vmHamburgerEl = document.getElementById("vmHamburger");
  var vmMobileMenuEl = document.getElementById("vmMobileMenu");
  var vmMobileOverlayEl = document.getElementById("vmMobileOverlay");
  var vmBodyEl = document.body;

  var vmScrollThreshold = 12; // px scrolled before switching to "scrolled" state
  var vmDropdownCloseDelay = 260; // ms — prevents flicker when moving mouse to dropdown
  var vmDropdownTimers = new WeakMap();

  /* ---------------------------------------------------
     1. UTILITIES
     --------------------------------------------------- */

  // Debounce helper — collapses rapid-fire scroll events
  function vmDebounce(vmFn, vmWait) {
    var vmTimeoutId;
    return function vmDebounced() {
      var vmArgs = arguments;
      clearTimeout(vmTimeoutId);
      vmTimeoutId = setTimeout(function () {
        vmFn.apply(null, vmArgs);
      }, vmWait);
    };
  }

  /* ---------------------------------------------------
     2. GLASS ⇄ SOLID SCROLL STATE
     --------------------------------------------------- */
  function vmApplyScrollState() {
    var vmIsScrolled = window.scrollY > vmScrollThreshold;
    vmNavbarEl.dataset.vmState = vmIsScrolled ? "scrolled" : "top";
  }

  var vmHandleScroll = vmDebounce(vmApplyScrollState, 8);

  window.addEventListener("scroll", vmHandleScroll, { passive: true });
  vmApplyScrollState(); // set correct state on initial load (e.g. deep link + scroll restore)

  /* ---------------------------------------------------
     3. ACTIVE LINK DETECTION
     --------------------------------------------------- */
  function vmNormalizePath(vmPath) {
    if (vmPath.length > 1 && vmPath.endsWith("/")) {
      vmPath = vmPath.slice(0, -1);
    }
    return vmPath || "/";
  }

  function vmHighlightActiveLinks() {
    var vmCurrentPath = vmNormalizePath(window.location.pathname);
    var vmAllLinks = vmNavbarEl.querySelectorAll("[data-vm-link]");

    vmAllLinks.forEach(function (vmLinkEl) {
      var vmTargetPath = vmNormalizePath(vmLinkEl.getAttribute("data-vm-link"));
      var vmIsActive =
        vmTargetPath === "/"
          ? vmCurrentPath === "/"
          : vmCurrentPath === vmTargetPath || vmCurrentPath.indexOf(vmTargetPath + "/") === 0;

      if (vmIsActive) {
        vmLinkEl.setAttribute("data-vm-active", "true");
        // Bubble the highlight up to the parent dropdown trigger too
        var vmParentDropdown = vmLinkEl.closest(".vm-menu__item--dropdown, .vm-mobile-list__item--accordion");
        if (vmParentDropdown) {
          var vmTrigger = vmParentDropdown.querySelector(".vm-menu__link--trigger, .vm-mobile-list__trigger");
          if (vmTrigger) vmTrigger.setAttribute("data-vm-active", "true");
        }
      } else {
        vmLinkEl.removeAttribute("data-vm-active");
      }
    });
  }

  vmHighlightActiveLinks();

  /* ---------------------------------------------------
     4. DESKTOP DROPDOWNS — hover open, delayed close, no flicker
     --------------------------------------------------- */
  var vmDropdownItems = vmNavbarEl.querySelectorAll(".vm-menu__item--dropdown");

  vmDropdownItems.forEach(function (vmItemEl) {
    var vmTriggerEl = vmItemEl.querySelector(".vm-menu__link--trigger");

    function vmOpenDropdown() {
      clearTimeout(vmDropdownTimers.get(vmItemEl));
      vmItemEl.classList.add("vm-item--open");
      if (vmTriggerEl) vmTriggerEl.setAttribute("aria-expanded", "true");
    }

    function vmScheduleClose() {
      var vmTimerId = setTimeout(function () {
        vmItemEl.classList.remove("vm-item--open");
        if (vmTriggerEl) vmTriggerEl.setAttribute("aria-expanded", "false");
      }, vmDropdownCloseDelay);
      vmDropdownTimers.set(vmItemEl, vmTimerId);
    }

    vmItemEl.addEventListener("mouseenter", vmOpenDropdown);
    vmItemEl.addEventListener("mouseleave", vmScheduleClose);

    // Keyboard support: toggle on Enter/Space, close on Escape
    if (vmTriggerEl) {
      vmTriggerEl.addEventListener("click", function (vmEvent) {
        vmEvent.preventDefault();
        var vmIsOpen = vmItemEl.classList.contains("vm-item--open");
        vmDropdownItems.forEach(function (vmOther) {
          vmOther.classList.remove("vm-item--open");
          var vmOtherTrigger = vmOther.querySelector(".vm-menu__link--trigger");
          if (vmOtherTrigger) vmOtherTrigger.setAttribute("aria-expanded", "false");
        });
        if (!vmIsOpen) vmOpenDropdown();
      });
    }
  });

  document.addEventListener("keydown", function (vmEvent) {
    if (vmEvent.key === "Escape") {
      vmDropdownItems.forEach(function (vmItemEl) {
        vmItemEl.classList.remove("vm-item--open");
        var vmTriggerEl = vmItemEl.querySelector(".vm-menu__link--trigger");
        if (vmTriggerEl) vmTriggerEl.setAttribute("aria-expanded", "false");
      });
    }
  });

  /* ---------------------------------------------------
     5. MOBILE HAMBURGER — morph + fullscreen slide menu
     --------------------------------------------------- */
  function vmOpenMobileMenu() {
    vmMobileMenuEl.dataset.vmOpen = "true";
    vmMobileMenuEl.setAttribute("aria-hidden", "false");
    vmHamburgerEl.setAttribute("aria-expanded", "true");
    vmHamburgerEl.setAttribute("aria-label", "Close menu");
    vmBodyEl.classList.add("vm-scroll-lock");
  }

  function vmCloseMobileMenu() {
    vmMobileMenuEl.dataset.vmOpen = "false";
    vmMobileMenuEl.setAttribute("aria-hidden", "true");
    vmHamburgerEl.setAttribute("aria-expanded", "false");
    vmHamburgerEl.setAttribute("aria-label", "Open menu");
    vmBodyEl.classList.remove("vm-scroll-lock");
  }

  if (vmHamburgerEl && vmMobileMenuEl) {
    vmHamburgerEl.addEventListener("click", function () {
      var vmIsOpen = vmHamburgerEl.getAttribute("aria-expanded") === "true";
      if (vmIsOpen) {
        vmCloseMobileMenu();
      } else {
        vmOpenMobileMenu();
      }
    });
  }

  if (vmMobileOverlayEl) {
    vmMobileOverlayEl.addEventListener("click", vmCloseMobileMenu);
  }

  document.addEventListener("keydown", function (vmEvent) {
    if (vmEvent.key === "Escape" && vmMobileMenuEl.dataset.vmOpen === "true") {
      vmCloseMobileMenu();
    }
  });

  // Close the mobile menu automatically when a real navigation link is tapped
  if (vmMobileMenuEl) {
    var vmMobileNavLinks = vmMobileMenuEl.querySelectorAll(
      ".vm-mobile-list__link, .vm-mobile-accordion__link"
    );
    vmMobileNavLinks.forEach(function (vmLinkEl) {
      vmLinkEl.addEventListener("click", vmCloseMobileMenu);
    });
  }

  /* ---------------------------------------------------
     6. MOBILE ACCORDION — tap to open/close, smooth height
     --------------------------------------------------- */
  var vmAccordionItems = vmMobileMenuEl
    ? vmMobileMenuEl.querySelectorAll(".vm-mobile-list__item--accordion")
    : [];

  vmAccordionItems.forEach(function (vmItemEl) {
    var vmTriggerEl = vmItemEl.querySelector(".vm-mobile-list__trigger");
    var vmPanelEl = vmItemEl.querySelector(".vm-mobile-accordion");

    if (!vmTriggerEl || !vmPanelEl) return;

    vmTriggerEl.addEventListener("click", function () {
      var vmIsOpen = vmItemEl.classList.contains("vm-item--open");

      if (vmIsOpen) {
        // Tap again → close
        vmPanelEl.style.maxHeight = vmPanelEl.scrollHeight + "px"; // lock current height first
        requestAnimationFrame(function () {
          vmPanelEl.style.maxHeight = "0px";
        });
        vmItemEl.classList.remove("vm-item--open");
        vmTriggerEl.setAttribute("aria-expanded", "false");
      } else {
        // Tap once → open
        vmItemEl.classList.add("vm-item--open");
        vmTriggerEl.setAttribute("aria-expanded", "true");
        vmPanelEl.style.maxHeight = vmPanelEl.scrollHeight + "px";
      }
    });
  });

  /* ---------------------------------------------------
     7. SMOOTH SCROLL FOR ANCHOR LINKS — offset by navbar height
     --------------------------------------------------- */
  function vmGetNavbarOffset() {
    return vmNavbarEl.getBoundingClientRect().height + 12;
  }

  document.addEventListener("click", function (vmEvent) {
    var vmAnchorEl = vmEvent.target.closest('a[href^="#"]');
    if (!vmAnchorEl) return;

    var vmHash = vmAnchorEl.getAttribute("href");
    if (!vmHash || vmHash === "#") return;

    var vmTargetEl = document.querySelector(vmHash);
    if (!vmTargetEl) return;

    vmEvent.preventDefault();

    var vmTargetTop =
      vmTargetEl.getBoundingClientRect().top + window.pageYOffset - vmGetNavbarOffset();

    window.scrollTo({ top: vmTargetTop, behavior: "smooth" });

    // Close mobile menu if the anchor link was tapped from within it
    if (vmMobileMenuEl && vmMobileMenuEl.dataset.vmOpen === "true") {
      vmCloseMobileMenu();
    }

    history.pushState(null, "", vmHash);
  });

  /* ---------------------------------------------------
     8. BUTTON RIPPLE — lightweight, no dependencies
     --------------------------------------------------- */
  var vmRippleButtons = document.querySelectorAll(".vm-btn--cta");

  vmRippleButtons.forEach(function (vmButtonEl) {
    vmButtonEl.addEventListener("click", function (vmEvent) {
      var vmLayerEl = vmButtonEl.querySelector(".vm-btn__ripple-layer");
      if (!vmLayerEl) return;

      var vmRect = vmButtonEl.getBoundingClientRect();
      var vmSize = Math.max(vmRect.width, vmRect.height);
      var vmSpanEl = document.createElement("span");

      vmSpanEl.style.width = vmSpanEl.style.height = vmSize + "px";
      vmSpanEl.style.left = vmEvent.clientX - vmRect.left - vmSize / 2 + "px";
      vmSpanEl.style.top = vmEvent.clientY - vmRect.top - vmSize / 2 + "px";

      vmLayerEl.appendChild(vmSpanEl);
      setTimeout(function () {
        vmSpanEl.remove();
      }, 650);
    });
  });

  /* ---------------------------------------------------
     9. RESIZE — collapse mobile menu / dropdowns if the
        viewport crosses the desktop breakpoint
     --------------------------------------------------- */
  var vmHandleResize = vmDebounce(function () {
    if (window.innerWidth > 992 && vmMobileMenuEl && vmMobileMenuEl.dataset.vmOpen === "true") {
      vmCloseMobileMenu();
    }
  }, 150);

  window.addEventListener("resize", vmHandleResize, { passive: true });
})();