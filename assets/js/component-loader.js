/**
 * Shared Component Loader (Vanilla ES6, zero dependencies)
 * Loads components/header.html, components/inner-banner.html, components/cta.html,
 * and components/footer.html via fetch(), replaces neutral placeholders via outerHTML,
 * initializes the inner banner, and invokes initNavFooter() once after all components load.
 */
(() => {
    let loadPromise = null;

    const COMPONENT_VERSION = "20261230";

    async function fetchComponent(url, label) {
        const sep = url.includes("?") ? "&" : "?";
        const versionedUrl = `${url}${sep}v=${COMPONENT_VERSION}`;
        const response = await fetch(versionedUrl, { cache: "no-cache" });
        if (!response.ok) {
            throw new Error(`Failed to load ${label} (${versionedUrl}): HTTP ${response.status}`);
        }
        return response.text();
    }

    async function loadSharedComponents(options = {}) {
        if (loadPromise) return loadPromise;

        const headerPlaceholder = document.getElementById("header-placeholder");
        const bannerPlaceholder = document.getElementById("inner-banner-placeholder");
        const ctaPlaceholder = document.getElementById("cta-placeholder");
        const footerPlaceholder = document.getElementById("footer-placeholder");

        if (!headerPlaceholder && !bannerPlaceholder && !ctaPlaceholder && !footerPlaceholder) {
            return false;
        }

        const headerUrl = options.headerUrl || "components/header.html";
        const bannerUrl = options.bannerUrl || "components/inner-banner.html";
        const ctaUrl = options.ctaUrl || "components/cta.html";
        const footerUrl = options.footerUrl || "components/footer.html";

        loadPromise = (async () => {
            try {
                const tasks = [];
                if (headerPlaceholder) {
                    tasks.push(
                        fetchComponent(headerUrl, "header").then((html) => {
                            headerPlaceholder.outerHTML = html;
                        })
                    );
                }
                if (bannerPlaceholder) {
                    tasks.push(
                        fetchComponent(bannerUrl, "inner-banner").then((html) => {
                            bannerPlaceholder.outerHTML = html;
                        })
                    );
                }
                if (ctaPlaceholder) {
                    tasks.push(
                        fetchComponent(ctaUrl, "cta").then((html) => {
                            ctaPlaceholder.outerHTML = html;
                        })
                    );
                }
                if (footerPlaceholder) {
                    tasks.push(
                        fetchComponent(footerUrl, "footer").then((html) => {
                            footerPlaceholder.outerHTML = html;
                        })
                    );
                }

                await Promise.all(tasks);

                if (typeof window.initInnerBanner === "function") {
                    window.initInnerBanner();
                }

                if (typeof window.initNavFooter === "function") {
                    window.initNavFooter();
                } else {
                    console.error("[component-loader] initNavFooter() is not available.");
                }

                return true;
            } catch (error) {
                console.error("[component-loader] Component load failed:", error);
                return false;
            }
        })();

        return loadPromise;
    }

    window.loadSharedComponents = loadSharedComponents;

    document.addEventListener("DOMContentLoaded", () => {
        loadSharedComponents();
    });
})();
