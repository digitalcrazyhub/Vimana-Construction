/**
 * Privacy Policy Scripts for Vimana Industrial Construction
 * Uses strictly Vanilla JS.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    /**
     * 1. Set current year in the Legal Disclaimer
     */
    const yearSpan = document.getElementById("vm-policy-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /**
     * 2. Intersection Observer for Smooth Scroll Reveals
     * Elements with class 'vm-policy-reveal' will animate in when scrolled into view.
     */
    const revealElements = document.querySelectorAll('.vm-policy-reveal');

    if ('IntersectionObserver' in window) {
        const revealOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add visibility class to trigger CSS animation
                    entry.target.classList.add('vm-is-visible');
                    // Stop observing once revealed to prevent re-animation on scroll up
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers: show all elements immediately
        revealElements.forEach(element => {
            element.classList.add('vm-is-visible');
        });
    }

    /**
     * 3. Subtle Parallax effect on Hero Orbs (Optional enhancement for premium feel)
     */
    const heroSection = document.querySelector('.vm-policy-hero');
    const orbs = document.querySelectorAll('.vm-policy-hero-orb');

    if (heroSection && orbs.length > 0) {
        heroSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            
            // Calculate mouse position relative to center of screen (-1 to 1)
            const xPos = (clientX / innerWidth - 0.5) * 2;
            const yPos = (clientY / innerHeight - 0.5) * 2;

            orbs.forEach((orb, index) => {
                // Different speed for different orbs based on index
                const speed = (index + 1) * 20;
                const xOffset = xPos * speed;
                const yOffset = yPos * speed;
                
                // Apply subtle translation without breaking the base CSS animations
                orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        });
        
        // Reset transform on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            orbs.forEach(orb => {
                orb.style.transform = `translate(0px, 0px)`;
            });
        });
    }
});