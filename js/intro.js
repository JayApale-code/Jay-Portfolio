/* =====================================================================
   JAY A. APALE — SIGNATURE PARTICLE MORPH -> ENERGETIC HERO ARRIVAL
   1. Outer-contour neon reveal -> full-colour portrait (full headroom!)
   2. Actual portrait pixels scatter outward into particles
   3. Same exact particles rearrange directly into REAL #heroName ("JAY APALE")
   4. Particle sparkle shockwave radiates outward from "JAY APALE" as ALL
      remaining homepage elements (nav, headline, portrait, 3D rings,
      buttons, socials, project chips) sweep & pop dynamically into place!
===================================================================== */

(function () {
    "use strict";

    const overlay = document.getElementById("introOverlay");
    const replayBtn = document.getElementById("replayIntroBtn");
    if (!overlay) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const hasGsap = typeof window.gsap !== "undefined";

    // Intro Elements
    const ambientRing = overlay.querySelector(".intro-ambient-ring");
    const monogram = overlay.querySelector(".intro-monogram");
    const wordJava = overlay.querySelector(".intro-word-java");
    const wordDev = overlay.querySelector(".intro-word-dev");
    const portraitWrap = overlay.querySelector(".intro-portrait-wrap");
    const portraitAura = overlay.querySelector(".intro-portrait-aura");
    const photoNeon = overlay.querySelector(".intro-photo-neon");
    const photoReal = overlay.querySelector(".intro-photo-real");
    const scanBeam = overlay.querySelector(".intro-scan-beam");
    const introIdentity = overlay.querySelector(".intro-identity");
    const introName = overlay.querySelector(".intro-name");
    const introRole = overlay.querySelector(".intro-role");
    const introTagline = overlay.querySelector(".intro-tagline");
    const morphCanvas = document.getElementById("introMorphCanvas");
    const timelineFill = document.getElementById("introTimelineFill");
    const skipBtn = document.getElementById("introSkipBtn");

    // Homepage Hero Elements for choreographed arrival cascade
    const heroNameEl = document.getElementById("heroName");
    const mainHero = document.querySelector(".hero");
    const siteHeader = document.getElementById("siteHeader");
    const heroEyebrow = document.querySelector(".hero-eyebrow-row");
    const heroKicker = document.querySelector(".hero-kicker");
    const heroHeadline = document.querySelector(".hero-headline");
    const heroRoleRow = document.querySelector(".hero-role-row");
    const heroLead = document.querySelector(".hero-lead");
    const heroCtas = Array.from(document.querySelectorAll(".hero-cta-group .btn"));
    const heroSocials = Array.from(document.querySelectorAll(".hero-socials .social-link"));
    const heroCanvas3d = document.querySelector(".hero-visual .hero-3d-canvas");
    const heroRings = Array.from(document.querySelectorAll(".hero-visual .orbit-ring"));
    const heroPortraitStage = document.querySelector(".hero-portrait-stage");
    const heroChips = Array.from(document.querySelectorAll(".float-chip"));
    const heroSyms = Array.from(document.querySelectorAll(".float-symbol"));
    const scrollCue = document.querySelector(".scroll-cue");

    const allWaveTargets = [
        siteHeader, heroEyebrow, heroKicker, heroHeadline, heroRoleRow, heroLead,
        ...heroCtas, ...heroSocials, heroCanvas3d, ...heroRings, heroPortraitStage,
        ...heroChips, ...heroSyms, scrollCue
    ].filter(Boolean);

    /* -----------------------------------------------------------------
       1. REAL PHOTO -> PARTICLE SCATTER -> #heroName -> SPARKLE SHOCKWAVE
    ----------------------------------------------------------------- */
    let particles = [];
    let waveSparks = [];
    let ambientMotes = [];
    let morphRaf = null;
    let morphPhase = "idle"; // "idle" | "ambient" | "scatter" | "assemble" | "hold" | "wave"
    let phaseStart = 0;
    let cw = 0, ch = 0, dpr = 1;
    let nameCenter = { x: 240, y: 280 };

    function sizeCanvas() {
        if (!morphCanvas) return;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        cw = window.innerWidth;
        ch = window.innerHeight;
        morphCanvas.width = cw * dpr;
        morphCanvas.height = ch * dpr;
        morphCanvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initAmbient() {
        const count = isMobile ? 22 : 42;
        ambientMotes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * cw,
            y: Math.random() * ch,
            r: Math.random() * 1.4 + 0.4,
            vx: (Math.random() - 0.5) * 0.22,
            vy: -(Math.random() * 0.34 + 0.1),
            a: Math.random() * 0.38 + 0.14,
            col: i % 3 === 0 ? "255,45,149" : "0,123,167"
        }));
    }

    function spawnWaveSparks() {
        const count = isMobile ? 42 : 95;
        const destinations = [
            heroPortraitStage, heroHeadline, siteHeader,
            ...heroChips, ...heroCtas
        ].filter(Boolean).map((el) => {
            const r = el.getBoundingClientRect();
            return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
        });

        waveSparks = Array.from({ length: count }, (_, i) => {
            const dest = destinations.length
                ? destinations[i % destinations.length]
                : { x: cw * 0.6, y: ch * 0.5 };
            const sx = nameCenter.x + (Math.random() - 0.5) * 180;
            const sy = nameCenter.y + (Math.random() - 0.5) * 120;
            const dx = dest.x - sx + (Math.random() - 0.5) * 120;
            const dy = dest.y - sy + (Math.random() - 0.5) * 90;
            return {
                sx, sy,
                tx: sx + dx,
                ty: sy + dy,
                r: Math.random() * 2.2 + 0.9,
                col: i % 3 === 0 ? "255,45,149" : (i % 2 === 0 ? "25,162,207" : "245,247,250"),
                delay: Math.random() * 0.18,
                dur: 0.55 + Math.random() * 0.35
            };
        });
    }

    function samplePortraitAndName() {
        particles = [];
        sizeCanvas();
        const targetCount = isMobile ? 750 : 1450;

        const pr = portraitWrap.getBoundingClientRect();
        const photoOrigins = [];
        if (photoReal && photoReal.complete && photoReal.naturalWidth > 0) {
            const off = document.createElement("canvas");
            const ow = isMobile ? 90 : 120;
            const oh = Math.round(ow * (photoReal.naturalHeight / photoReal.naturalWidth));
            off.width = ow;
            off.height = oh;
            const octx = off.getContext("2d", { willReadFrequently: true });
            try {
                octx.drawImage(photoReal, 0, 0, ow, oh);
                const imgData = octx.getImageData(0, 0, ow, oh).data;
                for (let y = 0; y < oh; y += 2) {
                    if (y / oh > 0.90) continue;
                    for (let x = 0; x < ow; x += 2) {
                        const i = (y * ow + x) * 4;
                        if (imgData[i + 3] > 120) {
                            photoOrigins.push({
                                x: pr.left + (x / ow) * pr.width,
                                y: pr.top + (y / oh) * pr.height,
                                r: imgData[i], g: imgData[i + 1], b: imgData[i + 2]
                            });
                        }
                    }
                }
            } catch { /* fallback below */ }
        }

        const nameTargets = [];
        const offText = document.createElement("canvas");
        offText.width = cw;
        offText.height = ch;
        const tctx = offText.getContext("2d", { willReadFrequently: true });

        if (heroNameEl) {
            const hr = heroNameEl.getBoundingClientRect();
            nameCenter = { x: hr.left + hr.width / 2, y: hr.top + hr.height / 2 };

            const lines = heroNameEl.querySelectorAll(".name-line");
            lines.forEach((line, lineIdx) => {
                const text = line.textContent.trim().toUpperCase();
                if (!text) return;
                const rect = line.getBoundingClientRect();
                const cs = window.getComputedStyle(line);
                const fontSize = parseFloat(cs.fontSize) || (isMobile ? 58 : 112);

                tctx.font = `700 ${fontSize}px 'Space Grotesk', system-ui, sans-serif`;
                tctx.textBaseline = "middle";
                tctx.textAlign = window.getComputedStyle(heroNameEl).textAlign === "center" ? "center" : "left";

                const drawX = tctx.textAlign === "center" ? rect.left + rect.width / 2 : rect.left;
                const drawY = rect.top + rect.height / 2;

                if (lineIdx === 0) {
                    tctx.fillStyle = "#F5F7FA";
                } else {
                    const grad = tctx.createLinearGradient(rect.left, rect.top, rect.left + rect.width, rect.bottom);
                    grad.addColorStop(0, "#007BA7");
                    grad.addColorStop(0.55, "#19A2CF");
                    grad.addColorStop(1, "#FF2D95");
                    tctx.fillStyle = grad;
                }
                tctx.fillText(text, drawX, drawY);
            });
        } else {
            nameCenter = { x: cw / 2, y: ch / 2 };
            tctx.font = `700 ${isMobile ? 58 : 108}px 'Space Grotesk', system-ui, sans-serif`;
            tctx.textAlign = "center";
            tctx.textBaseline = "middle";
            tctx.fillStyle = "#F5F7FA";
            tctx.fillText("JAY", cw / 2, ch * 0.44);
            tctx.fillStyle = "#007BA7";
            tctx.fillText("APALE", cw / 2, ch * 0.56);
        }

        const tData = tctx.getImageData(0, 0, cw, ch).data;
        for (let y = 0; y < ch; y += 4) {
            for (let x = 0; x < cw; x += 4) {
                const i = (y * cw + x) * 4;
                if (tData[i + 3] > 140) {
                    nameTargets.push({ x, y, r: tData[i], g: tData[i + 1], b: tData[i + 2] });
                }
            }
        }

        const shuffle = (arr) => {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
            return arr;
        };
        shuffle(photoOrigins);
        shuffle(nameTargets);

        const finalCount = Math.min(targetCount, Math.max(420, nameTargets.length));
        for (let i = 0; i < finalCount; i++) {
            const origin = photoOrigins.length
                ? photoOrigins[i % photoOrigins.length]
                : { x: pr.left + Math.random() * pr.width, y: pr.top + Math.random() * pr.height, r: 25, g: 162, b: 207 };
            const target = nameTargets.length
                ? nameTargets[i % nameTargets.length]
                : { x: cw * 0.5, y: ch * 0.5, r: 245, g: 247, b: 250 };

            const angle = Math.atan2(origin.y - (pr.top + pr.height * 0.45), origin.x - (pr.left + pr.width * 0.5)) + (Math.random() - 0.5) * 1.1;
            const dist = (isMobile ? 95 : 190) + Math.random() * (isMobile ? 160 : 280);

            particles.push({
                ox: origin.x, oy: origin.y,
                or: origin.r, og: origin.g, ob: origin.b,
                sx: origin.x + Math.cos(angle) * dist,
                sy: origin.y + Math.sin(angle) * dist - (Math.random() * 40 - 15),
                tx: target.x, ty: target.y,
                tr: target.r, tg: target.g, tb: target.b,
                x: origin.x, y: origin.y,
                size: (isMobile ? 1.7 : 2.1) + Math.random() * 0.85,
                delay: Math.random() * 0.22
            });
        }
    }

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function tickParticles(now) {
        if (!morphCanvas || overlay.classList.contains("is-hidden")) {
            morphRaf = null;
            return;
        }
        const ctx = morphCanvas.getContext("2d");
        ctx.clearRect(0, 0, cw, ch);

        const moteOpacity = morphPhase === "hold" || morphPhase === "wave" ? 0.2 : 1;
        for (const m of ambientMotes) {
            m.x += m.vx;
            m.y += m.vy;
            if (m.y < -10) { m.y = ch + 10; m.x = Math.random() * cw; }
            if (m.x < -10) m.x = cw + 10;
            if (m.x > cw + 10) m.x = -10;
            ctx.fillStyle = `rgba(${m.col},${m.a * moteOpacity})`;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fill();
        }

        if (morphPhase === "scatter" || morphPhase === "assemble" || morphPhase === "hold" || morphPhase === "wave") {
            const elapsed = (now - phaseStart) / 1000;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                let r, g, b, alpha = 1;
                if (morphPhase === "scatter") {
                    const k = easeOutCubic(Math.max(0, Math.min(1, (elapsed - p.delay) / 1.15)));
                    p.x = p.ox + (p.sx - p.ox) * k;
                    p.y = p.oy + (p.sy - p.oy) * k;
                    const tint = k * 0.45;
                    r = Math.round(p.or * (1 - tint) + p.tr * tint);
                    g = Math.round(p.og * (1 - tint) + p.tg * tint);
                    b = Math.round(p.ob * (1 - tint) + p.tb * tint);
                    alpha = 0.25 + k * 0.72;
                } else if (morphPhase === "assemble") {
                    const k = easeInOutCubic(Math.max(0, Math.min(1, (elapsed - p.delay * 0.85) / 1.35)));
                    p.x = p.sx + (p.tx - p.sx) * k;
                    p.y = p.sy + (p.ty - p.sy) * k;
                    r = Math.round(p.or * (1 - k) + p.tr * k);
                    g = Math.round(p.og * (1 - k) + p.tg * k);
                    b = Math.round(p.ob * (1 - k) + p.tb * k);
                    alpha = 0.96;
                } else {
                    p.x = p.tx;
                    p.y = p.ty;
                    r = p.tr; g = p.tg; b = p.tb;
                    alpha = morphPhase === "wave" ? Math.max(0, 1 - elapsed * 2.1) : 0.96;
                }
                if (alpha > 0.01) {
                    ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
                    ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
                }
            }

            // Cerulean & Neon Rose sparkle shockwave radiating outward into every Hero element!
            if (morphPhase === "wave") {
                for (let i = 0; i < waveSparks.length; i++) {
                    const sp = waveSparks[i];
                    const t = (elapsed - sp.delay) / sp.dur;
                    if (t <= 0 || t >= 1) continue;
                    const k = easeOutCubic(t);
                    const x = sp.sx + (sp.tx - sp.sx) * k;
                    const y = sp.sy + (sp.ty - sp.sy) * k;
                    const a = (1 - t) * 0.92;

                    // Soft trailing glow
                    ctx.beginPath();
                    ctx.arc(x, y, sp.r * 2.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${sp.col},${a * 0.22})`;
                    ctx.fill();

                    ctx.beginPath();
                    ctx.arc(x, y, sp.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${sp.col},${a})`;
                    ctx.fill();
                }
            }
        }

        morphRaf = requestAnimationFrame(tickParticles);
    }

    function startMorphLoop() {
        sizeCanvas();
        initAmbient();
        if (!morphRaf) morphRaf = requestAnimationFrame(tickParticles);
    }

    function stopMorphLoop() {
        if (morphRaf) {
            cancelAnimationFrame(morphRaf);
            morphRaf = null;
        }
    }

    /* -----------------------------------------------------------------
       2. CHOREOGRAPHED HERO ARRIVAL CASCADE (Tight, dynamic, zero-glitch!)
    ----------------------------------------------------------------- */
    function prepareHeroForWave() {
        if (!hasGsap) return;
        document.body.classList.add("hero-wave-prep");
        document.body.classList.remove("hero-shimmer-once");
        window.gsap.killTweensOf(allWaveTargets);

        // Keep #heroName 100% solid & visible so it locks seamlessly behind the particle name!
        if (heroNameEl) {
            heroNameEl.style.opacity = "1";
            heroNameEl.style.transform = "none";
        }
        document.querySelectorAll(".hero .reveal-hero, .hero .hero-char").forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
        });

        window.gsap.set(siteHeader, { opacity: 0, y: -22 });
        window.gsap.set([heroEyebrow, heroKicker].filter(Boolean), { opacity: 0, x: -20 });
        window.gsap.set(heroHeadline, { opacity: 0, x: -26, clipPath: "inset(0 100% 0 0)" });
        window.gsap.set(heroRoleRow, { opacity: 0, x: -22, scale: 0.96 });
        window.gsap.set(heroLead, { opacity: 0, y: 18 });
        window.gsap.set(heroCtas, { opacity: 0, y: 20, scale: 0.88 });
        window.gsap.set(heroSocials, { opacity: 0, y: 14, scale: 0.86 });
        window.gsap.set(heroCanvas3d, { opacity: 0, scale: 0.78, rotate: -14 });
        window.gsap.set(heroRings, { opacity: 0, scale: 0.72 });
        window.gsap.set(heroPortraitStage, { opacity: 0, y: 32, scale: 0.92 });
        window.gsap.set(heroChips, { opacity: 0, scale: 0.4, y: 16 });
        window.gsap.set(heroSyms, { opacity: 0, scale: 0.5 });
        window.gsap.set(scrollCue, { opacity: 0, y: -12 });
    }

    function playHeroWaveArrival() {
        if (!hasGsap || prefersReduced) {
            clearHeroInlineStyles();
            return;
        }
        const wt = window.gsap.timeline({
            onComplete: () => {
                clearHeroInlineStyles();
                // Trigger subtle one-time Cerulean/Rose shimmer sweep across primary buttons
                document.body.classList.add("hero-shimmer-once");
                setTimeout(() => document.body.classList.remove("hero-shimmer-once"), 1100);
            }
        });

        wt
            // Navigation slides cleanly into place
            .to(siteHeader, { opacity: 1, y: 0, duration: 0.58, ease: "power3.out" }, 0)
            // Eyebrow & kicker dart in from left
            .to([heroEyebrow, heroKicker].filter(Boolean), { opacity: 1, x: 0, duration: 0.48, stagger: 0.05, ease: "power3.out" }, 0.06)
            // Headline wipes open dynamically left-to-right!
            .to(heroHeadline, { opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)", duration: 0.72, ease: "power3.out" }, 0.1)
            // Role badge & lead glide in
            .to(heroRoleRow, { opacity: 1, x: 0, scale: 1, duration: 0.52, ease: "back.out(1.4)" }, 0.18)
            .to(heroLead, { opacity: 1, y: 0, duration: 0.52, ease: "power3.out" }, 0.24)
            // 3D wireframe polyhedron & orbital rings expand & rotate in
            .to(heroCanvas3d, { opacity: 1, scale: 1, rotate: 0, duration: 0.85, ease: "power3.out" }, 0.08)
            .to(heroRings, { opacity: 1, scale: 1, duration: 0.75, stagger: 0.07, ease: "back.out(1.3)" }, 0.12)
            // Portrait rises gracefully into the constellation
            .to(heroPortraitStage, { opacity: 1, y: 0, scale: 1, duration: 0.78, ease: "power3.out" }, 0.14)
            // CTA buttons & Social pills spring crisply into position
            .to(heroCtas, { opacity: 1, y: 0, scale: 1, duration: 0.54, stagger: 0.07, ease: "back.out(1.5)" }, 0.28)
            .to(heroSocials, { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.05, ease: "back.out(1.5)" }, 0.36)
            // Floating project chips (FamCura AI, FinSight AI, SelfHeal-Net) & code symbols pop out along orbit!
            .to(heroChips, { opacity: 1, scale: 1, y: 0, duration: 0.56, stagger: 0.08, ease: "back.out(1.75)" }, 0.36)
            .to(heroSyms, { opacity: 0.7, scale: 1, duration: 0.45, stagger: 0.06, ease: "power2.out" }, 0.42)
            // Scroll cue drops in subtly
            .to(scrollCue, { opacity: 0.8, y: 0, duration: 0.45, ease: "power2.out" }, 0.48);
    }

    function clearHeroInlineStyles() {
        document.body.classList.remove("hero-wave-prep", "hero-choreograph", "intro-locked");
        if (hasGsap) {
            window.gsap.killTweensOf(allWaveTargets);
            window.gsap.set(allWaveTargets, { clearProps: "opacity,transform,clipPath" });
        }
        document.querySelectorAll(".hero .reveal-hero, .hero .hero-char").forEach((el) => {
            el.style.opacity = "";
            el.style.transform = "";
        });
    }

    /* -----------------------------------------------------------------
       3. MASTER TIMELINE & CLEAN SKIP/REPLAY
    ----------------------------------------------------------------- */
    let masterTl = null;

    function finishAndReveal(instant) {
        if (overlay.classList.contains("is-hidden")) return;
        if (masterTl) {
            masterTl.kill();
            masterTl = null;
        }
        overlay.style.pointerEvents = "none";

        const done = () => {
            overlay.classList.add("is-hidden");
            overlay.style.pointerEvents = "";
            document.body.classList.remove("intro-locked");
            stopMorphLoop();
            window.scrollTo({ top: 0, behavior: "instant" });
            if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 80);
        };

        if (instant || !hasGsap || prefersReduced) {
            clearHeroInlineStyles();
            done();
            return;
        }

        // Launch spark wave + dynamic hero cascade simultaneously as overlay melts away!
        spawnWaveSparks();
        morphPhase = "wave";
        phaseStart = performance.now();

        window.gsap.killTweensOf(overlay);
        window.gsap.to(overlay, {
            autoAlpha: 0,
            duration: 0.62,
            ease: "power2.inOut",
            onComplete: done
        });
        playHeroWaveArrival();
    }

    function resetAll() {
        morphPhase = "ambient";
        particles = [];
        waveSparks = [];
        if (!hasGsap) return;
        window.gsap.killTweensOf([
            overlay, ambientRing, monogram, skipBtn, wordJava, wordDev,
            portraitWrap, portraitAura, photoNeon, photoReal, scanBeam,
            introIdentity, introName, introRole, introTagline, timelineFill
        ]);
        window.gsap.set(overlay, { autoAlpha: 1 });
        window.gsap.set(ambientRing, { opacity: 0, scale: 0.88 });
        window.gsap.set(monogram, { opacity: 0, y: -8 });
        window.gsap.set(skipBtn, { opacity: 1 });
        window.gsap.set(wordJava, { opacity: 0, x: -60 });
        window.gsap.set(wordDev, { opacity: 0, x: 60 });
        window.gsap.set(portraitWrap, { opacity: 1, scale: 1.02 });
        window.gsap.set(portraitAura, { opacity: 0, scale: 0.9 });
        window.gsap.set(photoNeon, { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" });
        window.gsap.set(photoReal, { opacity: 0 });
        window.gsap.set(scanBeam, { opacity: 0, top: "0%" });
        window.gsap.set(introIdentity, { opacity: 1, y: 0 });
        window.gsap.set([introName, introRole, introTagline], { opacity: 0, y: 14 });
        window.gsap.set(timelineFill, { width: "0%" });
    }

    function playCinema() {
        if (prefersReduced || !hasGsap) {
            finishAndReveal(true);
            return;
        }

        overlay.classList.remove("is-hidden");
        document.body.classList.add("intro-locked", "hero-choreograph");
        window.scrollTo({ top: 0, behavior: "instant" });

        resetAll();
        prepareHeroForWave();
        startMorphLoop();

        if (masterTl) {
            masterTl.kill();
            masterTl = null;
        }
        masterTl = window.gsap.timeline();

        // Thin continuous bottom progress bar (~7.4s crisp intro before energetic wave reveal!)
        masterTl.to(timelineFill, { width: "100%", duration: 7.35, ease: "none" }, 0);

        // SCENE 1 (0.0s -> 3.6s): Outer contour scan -> Full-colour portrait (full top headroom!)
        masterTl
            .to(monogram, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, 0.12)
            .to(ambientRing, { opacity: 0.85, scale: 1, duration: 1.15, ease: "power3.out" }, 0.12)
            .to(portraitAura, { opacity: 0.88, scale: 1, duration: 0.95, ease: "power2.out" }, 0.25)
            .to(scanBeam, { opacity: 1, duration: 0.15, ease: "power1.in" }, 0.35)
            .to(photoNeon, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.45, ease: "power2.inOut" }, 0.35)
            .to(scanBeam, { top: "92%", duration: 1.45, ease: "power2.inOut" }, 0.35)
            .to(scanBeam, { opacity: 0, duration: 0.22, ease: "power2.out" }, 1.75)
            .to(portraitWrap, { scale: 1, duration: 1.5, ease: "power3.out" }, 0.35)

            .to(wordJava, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out" }, 1.05)
            .to(wordDev, { opacity: 1, x: 0, duration: 0.9, ease: "power3.out" }, 1.2)

            .to(photoReal, { opacity: 1, duration: 0.85, ease: "power2.inOut" }, 1.95)
            .to(photoNeon, { opacity: 0, duration: 0.95, ease: "power2.inOut" }, 2.05)
            .to(introName, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 2.25)
            .to(introRole, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 2.42)
            .to(introTagline, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" }, 2.58);

        // SCENE 2 (3.65s -> 5.05s): Actual photograph scatters organically into particles
        masterTl
            .add(() => {
                samplePortraitAndName();
                morphPhase = "scatter";
                phaseStart = performance.now();
            }, 3.65)
            .to(introIdentity, { opacity: 0, y: 12, duration: 0.45, ease: "power2.in" }, 3.65)
            .to([wordJava, wordDev, ambientRing, portraitAura], { opacity: 0, duration: 0.55, ease: "power2.in" }, 3.65)
            .to(photoReal, { opacity: 0, duration: 0.5, ease: "power2.out" }, 3.68);

        // SCENE 3 (5.05s -> 6.8s): Same particles fly & rearrange into REAL #heroName ("JAY APALE")
        masterTl
            .add(() => {
                morphPhase = "assemble";
                phaseStart = performance.now();
            }, 5.05);

        // SCENE 4 (6.8s -> 7.8s): Lock name, trigger sparkle shockwave & choreographed Hero arrival!
        masterTl
            .add(() => {
                morphPhase = "hold";
            }, 6.8)
            .to([monogram, skipBtn], { opacity: 0, duration: 0.28, ease: "power2.in" }, 6.9)
            .add(() => finishAndReveal(false), 7.05);
    }

    window.addEventListener("resize", () => {
        if (!overlay.classList.contains("is-hidden")) sizeCanvas();
    });

    // Skip Intro jumps straight to fully settled Homepage (zero missing/stuck elements!)
    if (skipBtn) skipBtn.addEventListener("click", () => finishAndReveal(true));
    document.addEventListener("keydown", (e) => {
        if (overlay.classList.contains("is-hidden")) return;
        if (e.key === "Escape") {
            e.preventDefault();
            finishAndReveal(true);
        }
    });

    if (replayBtn) replayBtn.addEventListener("click", playCinema);

    const launch = () => {
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => playCinema());
        } else {
            playCinema();
        }
    };

    if (photoReal && !photoReal.complete) {
        photoReal.addEventListener("load", launch, { once: true });
        photoReal.addEventListener("error", launch, { once: true });
    } else {
        launch();
    }
})();
