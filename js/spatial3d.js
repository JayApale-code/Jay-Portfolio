/* =====================================================================
   JAY A. APALE — 3D SPATIAL SCROLL CAMERA & INTERACTIVE TILT ENGINE
   Uses GSAP + ScrollTrigger · Zero conflict with Intro · 60fps GPU-only
===================================================================== */

(function () {
    "use strict";

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const hasGsap = typeof window.gsap !== "undefined";
    const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

    if (prefersReduced || !hasGsap) return;

    const gsap = window.gsap;
    if (hasScrollTrigger) {
        gsap.registerPlugin(window.ScrollTrigger);
    }

    /* -----------------------------------------------------------------
       1. 3D CAMERA-LIKE SECTION & CARD ENTRANCES (ScrollTrigger)
          Subtle perspective tilt + Z-depth settle (always crisp & readable!)
    ----------------------------------------------------------------- */
    function initScrollCamera() {
        if (!hasScrollTrigger) return;
        // Let GSAP ScrollTrigger own all section reveals cleanly (prevents CSS .reveal double-fade)
        document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in-view"));

        // Subtle section header 3D depth reveal
        gsap.utils.toArray(".section-meta").forEach((el) => {
            gsap.fromTo(el,
                { opacity: 0, x: -24, rotateY: 6 },
                {
                    opacity: 1, x: 0, rotateY: 0,
                    duration: 0.72, ease: "power3.out", clearProps: "transform",
                    scrollTrigger: { trigger: el, start: "top 88%", once: true }
                }
            );
        });

        // About editorial spatial split
        gsap.fromTo(".about-left",
            { opacity: 0, y: 36, rotateX: 5 },
            {
                opacity: 1, y: 0, rotateX: 0,
                duration: 0.85, ease: "power3.out", clearProps: "transform",
                scrollTrigger: { trigger: "#about", start: "top 78%", once: true }
            }
        );
        gsap.fromTo(".about-right",
            { opacity: 0, y: 42, rotateY: -4 },
            {
                opacity: 1, y: 0, rotateY: 0,
                duration: 0.9, delay: 0.1, ease: "power3.out", clearProps: "transform",
                scrollTrigger: { trigger: "#about", start: "top 78%", once: true }
            }
        );

        // Tech Ecosystem floating depth entrance + staggered nodes
        gsap.fromTo(".eco-stage",
            { opacity: 0, y: 44, scale: 0.96, rotateX: 6 },
            {
                opacity: 1, y: 0, scale: 1, rotateX: 0,
                duration: 0.9, ease: "power3.out", clearProps: "transform",
                scrollTrigger: { trigger: ".eco-stage", start: "top 85%", once: true }
            }
        );
        gsap.fromTo(".tech-node",
            { opacity: 0, y: 18, scale: 0.88 },
            {
                opacity: 1, y: 0, scale: 1,
                duration: 0.48, stagger: { amount: 0.55, from: "start" },
                ease: "back.out(1.4)", clearProps: "transform",
                scrollTrigger: { trigger: ".eco-nodes", start: "top 86%", once: true }
            }
        );

        // Floating 3D Project Case Studies (alternating perspective sweep!)
        gsap.utils.toArray(".case-study").forEach((card, idx) => {
            const info = card.querySelector(".case-info, .port-info, .selfheal-hud-bottom");
            const visual = card.querySelector(".case-visual, .port-mini-preview, .selfheal-canvas-zone");
            const tags = card.querySelectorAll(".case-tags span");
            const dir = idx % 2 === 0 ? 1 : -1;

            if (visual) {
                gsap.fromTo(visual,
                    { opacity: 0, y: 46, rotateX: 6, rotateY: -dir * 5, scale: 0.95 },
                    {
                        opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1,
                        duration: 0.95, ease: "power3.out", clearProps: "transform",
                        scrollTrigger: { trigger: card, start: "top 82%", once: true }
                    }
                );
            }
            if (info) {
                gsap.fromTo(info,
                    { opacity: 0, x: -dir * 28, y: 20 },
                    {
                        opacity: 1, x: 0, y: 0,
                        duration: 0.82, delay: 0.08, ease: "power3.out", clearProps: "transform",
                        scrollTrigger: { trigger: card, start: "top 82%", once: true }
                    }
                );
            }
            if (tags.length) {
                gsap.fromTo(tags,
                    { opacity: 0, y: 12, scale: 0.88 },
                    {
                        opacity: 1, y: 0, scale: 1,
                        duration: 0.42, stagger: 0.04, delay: 0.2,
                        ease: "back.out(1.4)", clearProps: "transform",
                        scrollTrigger: { trigger: card, start: "top 80%", once: true }
                    }
                );
            }
        });

        // Curved SVG Experience Timeline draw animation
        const curvePath = document.getElementById("timelineCurveDraw");
        if (curvePath) {
            const len = curvePath.getTotalLength();
            gsap.set(curvePath, { strokeDasharray: len, strokeDashoffset: len });
            gsap.to(curvePath, {
                strokeDashoffset: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: ".curved-timeline-wrap",
                    start: "top 75%",
                    end: "bottom 65%",
                    scrub: 0.65
                }
            });
        }

        // Timeline milestone cards glide in from alternating sides along the curve
        gsap.utils.toArray(".curved-timeline-wrap .tl-entry").forEach((entry, idx) => {
            const content = entry.querySelector(".tl-content");
            const marker = entry.querySelector(".tl-marker");
            const fromX = idx % 2 === 0 ? 34 : -34;
            if (marker) {
                gsap.fromTo(marker,
                    { scale: 0.3, opacity: 0 },
                    {
                        scale: 1, opacity: 1,
                        duration: 0.52, ease: "back.out(2)", clearProps: "transform",
                        scrollTrigger: { trigger: entry, start: "top 82%", once: true }
                    }
                );
            }
            if (content) {
                gsap.fromTo(content,
                    { opacity: 0, x: fromX, rotateY: idx % 2 === 0 ? -5 : 5 },
                    {
                        opacity: 1, x: 0, rotateY: 0,
                        duration: 0.85, ease: "power3.out", clearProps: "transform",
                        scrollTrigger: { trigger: entry, start: "top 82%", once: true }
                    }
                );
            }
        });

        // Certifications 3D staggered lift
        gsap.fromTo(".cert-item",
            { opacity: 0, y: 40, rotateX: 8, scale: 0.94 },
            {
                opacity: 1, y: 0, rotateX: 0, scale: 1,
                duration: 0.78, stagger: 0.12, ease: "power3.out", clearProps: "transform",
                scrollTrigger: { trigger: ".cert-gallery", start: "top 84%", once: true }
            }
        );

        // Contact section depth entrance
        gsap.fromTo(".contact-cta-side",
            { opacity: 0, x: -28, rotateY: 4 },
            {
                opacity: 1, x: 0, rotateY: 0,
                duration: 0.82, ease: "power3.out", clearProps: "transform",
                scrollTrigger: { trigger: "#contact", start: "top 82%", once: true }
            }
        );
        gsap.fromTo(".contact-form-wrap",
            { opacity: 0, y: 38, scale: 0.96, rotateX: 5 },
            {
                opacity: 1, y: 0, scale: 1, rotateX: 0,
                duration: 0.88, delay: 0.1, ease: "power3.out", clearProps: "transform",
                scrollTrigger: { trigger: "#contact", start: "top 82%", once: true }
            }
        );

        // Subtle background ambient parallax drift on glows
        gsap.to(".ecosystem-bg-glow", {
            y: -60,
            ease: "none",
            scrollTrigger: { trigger: "#skills", start: "top bottom", end: "bottom top", scrub: 0.8 }
        });
        gsap.to(".contact-glow", {
            y: -50,
            ease: "none",
            scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom top", scrub: 0.8 }
        });
    }

    /* -----------------------------------------------------------------
       2. DESKTOP POINTER 3D TILT + SPECULAR GLASS GLARE
    ----------------------------------------------------------------- */
    function initSpatialHover() {
        if (!isFinePointer || window.innerWidth <= 920) return;

        document.querySelectorAll(".showcase-frame, .case-portfolio, .cert-item, .contact-form-wrap").forEach((el) => {
            el.classList.add("spatial-glare");
            el.addEventListener("pointermove", (e) => {
                if (window.innerWidth <= 920) return;
                const r = el.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
                el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
            }, { passive: true });
        });

        document.querySelectorAll(".case-visual").forEach((wrap) => {
            // Remove legacy inline CSS tilt handler collision so GSAP owns smooth 3D inertia
            wrap.classList.remove("tilt-card");
            wrap.classList.add("spatial-tilt");
            wrap.addEventListener("pointermove", (e) => {
                if (window.innerWidth <= 920) return;
                const r = wrap.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -6.5;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 6.5;
                gsap.to(wrap, {
                    rotateX: rx, rotateY: ry,
                    transformPerspective: 1100,
                    duration: 0.35, ease: "power2.out", overwrite: "auto"
                });
            }, { passive: true });

            wrap.addEventListener("pointerleave", () => {
                gsap.to(wrap, {
                    rotateX: 0, rotateY: 0,
                    duration: 0.55, ease: "power3.out", overwrite: "auto"
                });
            });
        });
    }

    // Subtle ScrollTrigger parallax on Hero right-side visual once scrolled down
    if (hasScrollTrigger) {
        gsap.to(".hero-visual", {
            y: 38,
            rotateX: 3,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 0.6
            }
        });
    }

    initScrollCamera();
    initSpatialHover();
})();
