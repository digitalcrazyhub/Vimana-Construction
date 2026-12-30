/**
 * Vimana Planners & Construction — Global Navbar & Footer Controller
 * Clean, single-initialization ES6 module with zero dependencies.
 */
(() => {
    let navFooterInitialized = false;

    function getCurrentPage() {
        const path = window.location.pathname || "";
        const file = path.split("/").pop();
        return file && file.length > 0 ? file.toLowerCase() : "index.html";
    }

    function markActiveLinks(currentPage) {
        const selector = ".vm-nav-link, .vm-dropdown-menu a, .vm-mobile-link, .vm-mobile-submenu a, .vm-footer-nav-link, .vm-footer-bottom-link";
        document.querySelectorAll(selector).forEach((link) => {
            const href = (link.getAttribute("href") || "").split("#")[0].split("?")[0].toLowerCase();
            if (href && href === currentPage) {
                link.classList.add("is-active");
                link.setAttribute("aria-current", "page");
            }
        });
    }

    window.initNavFooter = function initNavFooter() {
        if (navFooterInitialized) return;
        navFooterInitialized = true;

        const header = document.getElementById("vm-header");
        const menuBtn = document.getElementById("vm-menu-btn");
        const mobileMenu = document.getElementById("vm-mobile-menu");
        const yearSpan = document.getElementById("vm-year");

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }

        if (yearSpan) {
            yearSpan.textContent = String(new Date().getFullYear());
        }

        markActiveLinks(getCurrentPage());

        // Scroll shadow state
        const onScroll = () => {
            if (header) {
                header.classList.toggle("vm-scrolled", window.scrollY > 24);
            }
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        if (!menuBtn || !mobileMenu) return;

        const closeSubmenus = () => {
            mobileMenu.querySelectorAll(".vm-mobile-dropdown.vm-open-sub").forEach((item) => {
                item.classList.remove("vm-open-sub");
                const toggle = item.querySelector(".vm-mobile-toggle");
                if (toggle) toggle.setAttribute("aria-expanded", "false");
            });
        };

        const setMenuOpen = (open) => {
            mobileMenu.classList.toggle("vm-open", open);
            mobileMenu.setAttribute("aria-hidden", String(!open));
            menuBtn.setAttribute("aria-expanded", String(open));
            document.body.classList.toggle("vm-no-scroll", open);
            if (!open) closeSubmenus();
        };

        menuBtn.addEventListener("click", () => {
            const nextState = !mobileMenu.classList.contains("vm-open");
            setMenuOpen(nextState);
        });

        // Close drawer when selecting any real navigation link
        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });

        // Close drawer on outside click
        document.addEventListener("click", (event) => {
            if (!mobileMenu.classList.contains("vm-open")) return;
            if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        // Close drawer on Escape
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && mobileMenu.classList.contains("vm-open")) {
                setMenuOpen(false);
                menuBtn.focus();
            }
        });

        // Reset drawer state when resizing to desktop
        window.addEventListener("resize", () => {
            if (window.innerWidth > 991 && mobileMenu.classList.contains("vm-open")) {
                setMenuOpen(false);
            }
        });

        // Mobile accordion submenu toggles
        mobileMenu.querySelectorAll(".vm-mobile-toggle").forEach((btn) => {
            btn.addEventListener("click", () => {
                const parent = btn.closest(".vm-mobile-dropdown");
                if (!parent) return;

                const willOpen = !parent.classList.contains("vm-open-sub");

                mobileMenu.querySelectorAll(".vm-mobile-dropdown.vm-open-sub").forEach((openItem) => {
                    if (openItem !== parent) {
                        openItem.classList.remove("vm-open-sub");
                        const otherToggle = openItem.querySelector(".vm-mobile-toggle");
                        if (otherToggle) otherToggle.setAttribute("aria-expanded", "false");
                    }
                });

                parent.classList.toggle("vm-open-sub", willOpen);
                btn.setAttribute("aria-expanded", String(willOpen));
            });
        });
    };

    // Fallback auto-init for pages without async component placeholders
    document.addEventListener("DOMContentLoaded", () => {
        if (
            !document.getElementById("header-placeholder") &&
            !document.getElementById("footer-placeholder")
        ) {
            window.initNavFooter();
        }
    });
})();
