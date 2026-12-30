/**
 * Shared Inner-Page Banner Content & Renderer
 * Manage all .inner-banner-section breadcrumbs, titles, and descriptions here.
 */
(() => {
    const INNER_BANNER_CONTENT = {
        "about.html": {
            breadcrumb: "About",
            title: "About Us",
            description:
                "Pioneering advanced chemical solutions and structural protection engineered for durability and lifelong waterproofing performance."
        },
        "service.html": {
            breadcrumb: "Services",
            title: "Our Services",
            description:
                "Comprehensive waterproofing, protective coating, grouting, and structural repair solutions delivered by Vimana Planners & Construction."
        },
        "project.html": {
            breadcrumb: "Projects",
            title: "Our Projects",
            description:
                "Explore waterproofing, structural protection, and concrete rehabilitation capabilities across residential, commercial, and industrial buildings."
        },
        "contact.html": {
            breadcrumb: "Contact",
            title: "Contact Us",
            description:
                "Connect with Vimana Planners & Construction in West Tambaram, Mannivakkam, Tamil Nadu for site inspections and project enquiries."
        },
        "team.html": {
            parent: { label: "About Us", href: "about.html" },
            breadcrumb: "Our Team",
            title: "Our Team",
            description:
                "Dedicated waterproofing specialists, inspection teams, and trained applicators committed to durable structural protection."
        },
        "awards.html": {
            parent: { label: "About Us", href: "about.html" },
            breadcrumb: "Our Awards",
            title: "Awards & Certifications",
            description:
                "Quality assurance, verified documentation, and responsible waterproofing application practices backed by warranty support."
        },
        "product.html": {
            breadcrumb: "Products & Solutions",
            title: "Waterproofing Products & Solutions",
            description:
                "Explore the ten waterproofing, coating, grouting, and structural repair systems offered by Vimana Planners & Construction."
        },
        "terrace-cementitious.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Terrace Cementitious / PU Waterproofing",
            title: "Terrace Cementitious / PU Waterproofing",
            description:
                "Protective cementitious and polyurethane terrace waterproofing services by Vimana Planners & Construction for durable leakage and weather resistance."
        },
        "terrace-elastomeric-coating.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Terrace Elastomeric Coating",
            title: "Terrace Elastomeric Coating",
            description:
                "Flexible terrace elastomeric coating services by Vimana Planners & Construction to protect exposed roof slabs from hairline cracks and weathering."
        },
        "bathroom-wet-area-waterproofing.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Bathroom / Wet Area Waterproofing",
            title: "Bathroom / Wet Area Waterproofing",
            description:
                "Reliable bathroom and wet area waterproofing solutions by Vimana Planners & Construction to prevent damp walls, ceiling leaks, and tile-bed seepage."
        },
        "basement-bituminous-coating-waterproofing.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Basement Bituminous Coating Waterproofing",
            title: "Basement Bituminous Coating Waterproofing",
            description:
                "Basement bituminous coating waterproofing by Vimana Planners & Construction for below-grade retaining walls, footings, and damp-prone structures."
        },
        "internal-external-wall-waterproofing.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Internal & External Wall Waterproofing",
            title: "Internal & External Wall Waterproofing",
            description:
                "Internal and external wall waterproofing by Vimana Planners & Construction to address damp patches, efflorescence, and wind-driven rain seepage."
        },
        "bathroom-epoxy-grouting.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Bathroom Epoxy Grouting",
            title: "Bathroom Epoxy Grouting",
            description:
                "Moisture-resistant bathroom epoxy grouting by Vimana Planners & Construction to seal tile joints against seepage, staining, and joint wear."
        },
        "water-tank-underground-sump-waterproofing.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Water Tank & Underground Sump Waterproofing",
            title: "Water Tank & Underground Sump Waterproofing",
            description:
                "Water tank and underground sump waterproofing by Vimana Planners & Construction to prevent leakage, groundwater ingress, and concrete wear."
        },
        "tank-structure-epoxy-coating.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Tank Structure Epoxy Coating",
            title: "Tank Structure Epoxy Coating",
            description:
                "Tank structure epoxy coating services by Vimana Planners & Construction for durable protective linings on concrete and industrial tank surfaces."
        },
        "pu-injection-grouting.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "PU Injection Grouting",
            title: "PU Injection Grouting",
            description:
                "Targeted PU injection grouting by Vimana Planners & Construction to seal active leaks, cracks, and joints in basements, slabs, and water tanks."
        },
        "concrete-repair-rehabilitation.html": {
            parent: { label: "Projects", href: "project.html" },
            breadcrumb: "Concrete Repair & Rehabilitation Services",
            title: "Concrete Repair & Rehabilitation Services",
            description:
                "Concrete repair and rehabilitation services by Vimana Planners & Construction for cracked, weathered, or deteriorated building and industrial concrete."
        }
    };

    function getCurrentPageKey() {
        const path = window.location.pathname || "";
        const filename = path.split("/").pop();
        return filename && filename.length > 0 ? filename.toLowerCase() : "index.html";
    }

    function appendBreadcrumbLink(container, label, href) {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        container.appendChild(link);

        const divider = document.createElement("span");
        divider.className = "inner-banner-divider";
        divider.textContent = "/";
        container.appendChild(divider);
    }

    function initInnerBanner() {
        const section = document.getElementById("inner-banner");
        if (!section) return false;

        const pageKey = getCurrentPageKey();
        const data = INNER_BANNER_CONTENT[pageKey];
        if (!data) return false;

        const breadcrumbEl = document.getElementById("inner-banner-breadcrumb");
        const titleEl = document.getElementById("inner-banner-title");
        const descEl = document.getElementById("inner-banner-description");

        if (breadcrumbEl) {
            breadcrumbEl.textContent = "";
            appendBreadcrumbLink(breadcrumbEl, "Home", "index.html");
            if (data.parent && data.parent.label && data.parent.href) {
                appendBreadcrumbLink(breadcrumbEl, data.parent.label, data.parent.href);
            }

            const current = document.createElement("span");
            current.setAttribute("aria-current", "page");
            current.textContent = data.breadcrumb;
            breadcrumbEl.appendChild(current);
        }

        if (titleEl) {
            titleEl.textContent = data.title;
        }

        if (descEl) {
            descEl.textContent = data.description;
        }

        return true;
    }

    window.INNER_BANNER_CONTENT = INNER_BANNER_CONTENT;
    window.initInnerBanner = initInnerBanner;
})();
