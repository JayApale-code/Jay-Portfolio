/* =====================================================================
   JAY A. APALE — MIDNIGHT DIGITAL EXPERIENCE
   Interactive Systems, 3D Geometry & Scroll Choreography
===================================================================== */

(function () {
    "use strict";

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* -----------------------------------------------------------------
       1. FOOTER YEAR
    ----------------------------------------------------------------- */
    const footerYear = document.getElementById("footerYear");
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());

    /* -----------------------------------------------------------------
       2. HERO LETTER-BY-LETTER REVEAL
    ----------------------------------------------------------------- */
    const heroName = document.getElementById("heroName");
    if (heroName && !prefersReduced) {
        let idx = 0;
        heroName.querySelectorAll(".letter-reveal").forEach((span) => {
            const word = span.textContent.trim();
            span.textContent = "";
            Array.from(word).forEach((ch) => {
                const el = document.createElement("span");
                el.className = "hero-char";
                el.textContent = ch;
                el.style.animationDelay = `${0.06 + idx * 0.048}s`;
                span.appendChild(el);
                idx++;
            });
        });
    }

    /* -----------------------------------------------------------------
       3. HERO ROLE ROTATOR
    ----------------------------------------------------------------- */
    const roleRotator = document.getElementById("roleRotator");
    const roles = [
        "Full Stack Java Developer",
        "Android Developer",
        "AI Enthusiast"
    ];
    let roleIdx = 0;
    if (roleRotator && !prefersReduced) {
        setInterval(() => {
            roleRotator.classList.add("switching");
            setTimeout(() => {
                roleIdx = (roleIdx + 1) % roles.length;
                roleRotator.textContent = roles[roleIdx];
                roleRotator.classList.remove("switching");
            }, 260);
        }, 3000);
    }

    /* -----------------------------------------------------------------
       4. CUSTOM CURSOR, GLOW & MAGNETIC BUTTONS
    ----------------------------------------------------------------- */
    const cursorGlow = document.getElementById("cursorGlow");
    const customCursor = document.getElementById("customCursor");
    const cursorRing = customCursor ? customCursor.querySelector(".cursor-ring") : null;
    const cursorDot = customCursor ? customCursor.querySelector(".cursor-dot") : null;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    if (isFinePointer && !prefersReduced && window.innerWidth > 920) {
        window.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            document.body.classList.add("has-custom-cursor");
            if (customCursor) customCursor.classList.add("active");
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (cursorGlow) {
                cursorGlow.style.opacity = "1";
                cursorGlow.style.left = `${mouseX}px`;
                cursorGlow.style.top = `${mouseY}px`;
            }
            if (cursorDot) {
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            }
        }, { passive: true });

        document.addEventListener("pointerleave", () => {
            if (cursorGlow) cursorGlow.style.opacity = "0";
        });

        const animateCursor = () => {
            ringX += (mouseX - ringX) * 0.16;
            ringY += (mouseY - ringY) * 0.16;
            if (cursorRing) {
                cursorRing.style.left = `${ringX}px`;
                cursorRing.style.top = `${ringY}px`;
            }
            requestAnimationFrame(animateCursor);
        };
        requestAnimationFrame(animateCursor);

        document.querySelectorAll("a, button, .tech-node, .cert-item").forEach((el) => {
            el.addEventListener("mouseenter", () => customCursor && customCursor.classList.add("hovering"));
            el.addEventListener("mouseleave", () => customCursor && customCursor.classList.remove("hovering"));
        });

        // Magnetic buttons
        document.querySelectorAll(".magnetic").forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = e.clientX - (rect.left + rect.width / 2);
                const dy = e.clientY - (rect.top + rect.height / 2);
                btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.22}px)`;
            });
            btn.addEventListener("mouseleave", () => {
                btn.style.transform = "";
            });
        });

        // Spotlight hover on certification cards
        document.querySelectorAll(".spotlight-card").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            });
        });

        // Subtle 3D tilt on project showcases (desktop only)
        document.querySelectorAll(".tilt-card").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                if (window.innerWidth <= 920) return;
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(1200px) rotateY(${px * 5}deg) rotateX(${-py * 5}deg)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });

        // Hero subtle parallax
        const heroVisual = document.getElementById("heroVisual");
        const parallaxItems = heroVisual ? heroVisual.querySelectorAll("[data-parallax]") : [];
        if (heroVisual && parallaxItems.length) {
            window.addEventListener("pointermove", (e) => {
                const nx = e.clientX / window.innerWidth - 0.5;
                const ny = e.clientY / window.innerHeight - 0.5;
                parallaxItems.forEach((item) => {
                    const depth = parseFloat(item.dataset.parallax || "0.04");
                    const tx = nx * 90 * depth * 10;
                    const ty = ny * 70 * depth * 10;
                    item.style.translate = `${tx.toFixed(1)}px ${ty.toFixed(1)}px`;
                });
            }, { passive: true });
        }
    }

    /* -----------------------------------------------------------------
       5. NAVIGATION, ACTIVE PILL INDICATOR, SCROLL PROGRESS & BTT
    ----------------------------------------------------------------- */
    const siteHeader = document.getElementById("siteHeader");
    const scrollProgressBar = document.getElementById("scrollProgressBar");
    const backToTop = document.getElementById("backToTop");
    const bttProgress = document.getElementById("bttProgress");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const navIndicator = document.getElementById("navIndicator");
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const timeline = document.getElementById("experienceTimeline");
    const timelineRailFill = document.getElementById("timelineRailFill");

    function updateNavIndicator(activeLink) {
        if (!navIndicator || !activeLink) return;
        const parent = activeLink.closest(".nav-pill");
        if (!parent || parent.offsetParent === null) return;
        const pRect = parent.getBoundingClientRect();
        const lRect = activeLink.getBoundingClientRect();
        navIndicator.style.width = `${lRect.width}px`;
        navIndicator.style.transform = `translateX(${lRect.left - pRect.left - 5}px)`;
    }

    function setActiveSection(id) {
        navLinks.forEach((link) => {
            const match = link.dataset.section === id;
            link.classList.toggle("active", match);
            if (match) updateNavIndicator(link);
        });
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    function onScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

        if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 30);
        if (scrollProgressBar) scrollProgressBar.style.width = `${pct}%`;

        if (backToTop && bttProgress) {
            backToTop.classList.toggle("visible", scrollTop > 420);
            const circumference = 132;
            bttProgress.style.strokeDashoffset = String(circumference - (pct / 100) * circumference);
        }

        // Active section
        let current = "home";
        for (const sec of sections) {
            if (scrollTop >= sec.offsetTop - 220) {
                current = sec.id;
            }
        }
        setActiveSection(current === "contact" ? "certifications" : current);
        if (current === "contact") {
            navLinks.forEach((l) => l.classList.remove("active"));
        }

        // Experience timeline fill
        if (timeline && timelineRailFill) {
            const r = timeline.getBoundingClientRect();
            const vh = window.innerHeight;
            const prog = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / (r.height || 1)));
            timelineRailFill.style.height = `${prog * 100}%`;
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
        const active = document.querySelector(".nav-link.active");
        if (active) updateNavIndicator(active);
    });
    window.addEventListener("load", () => {
        onScroll();
        const active = document.querySelector(".nav-link.active");
        if (active) updateNavIndicator(active);
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
        });
    }

    // Mobile Drawer
    if (menuToggle && mobileDrawer) {
        const toggleDrawer = (force) => {
            const open = typeof force === "boolean" ? force : !mobileDrawer.classList.contains("open");
            menuToggle.classList.toggle("open", open);
            mobileDrawer.classList.toggle("open", open);
            menuToggle.setAttribute("aria-expanded", String(open));
            mobileDrawer.setAttribute("aria-hidden", String(!open));
            document.body.style.overflow = open ? "hidden" : "";
        };

        menuToggle.addEventListener("click", () => toggleDrawer());
        mobileDrawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => toggleDrawer(false));
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") toggleDrawer(false);
        });
    }

    /* -----------------------------------------------------------------
       6. SCROLL REVEAL OBSERVER
    ----------------------------------------------------------------- */
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !prefersReduced) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05, rootMargin: "0px 0px -10px 0px" });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("in-view"));
    }

    /* -----------------------------------------------------------------
       7. AMBIENT PARTICLE FIELD CANVAS
    ----------------------------------------------------------------- */
    const ambientCanvas = document.getElementById("ambientCanvas");
    if (ambientCanvas && !prefersReduced) {
        const ctx = ambientCanvas.getContext("2d");
        let w = 0, h = 0;
        const pts = [];
        const count = window.innerWidth < 768 ? 28 : 54;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = window.innerWidth;
            h = window.innerHeight;
            ambientCanvas.width = w * dpr;
            ambientCanvas.height = h * dpr;
            ambientCanvas.style.width = `${w}px`;
            ambientCanvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();
        window.addEventListener("resize", resize);

        for (let i = 0; i < count; i++) {
            pts.push({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.24,
                vy: (Math.random() - 0.5) * 0.24,
                r: Math.random() * 1.6 + 0.5,
                hue: i % 4 === 0 ? "255,45,149" : "0,123,167"
            });
        }

        const drawAmbient = () => {
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.hue}, 0.5)`;
                ctx.fill();

                for (let j = i + 1; j < pts.length; j++) {
                    const q = pts[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = `rgba(0,123,167,${(1 - dist / 130) * 0.14})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawAmbient);
        };
        requestAnimationFrame(drawAmbient);
    }

    /* -----------------------------------------------------------------
       8. HERO 3D WIREFRAME POLYHEDRON & ORBITAL NODES
    ----------------------------------------------------------------- */
    const hero3d = document.getElementById("hero3dCanvas");
    if (hero3d) {
        const ctx = hero3d.getContext("2d");
        let w = 0, h = 0;
        const resize3d = () => {
            const rect = hero3d.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = rect.width;
            h = rect.height;
            hero3d.width = w * dpr;
            hero3d.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize3d();
        window.addEventListener("resize", resize3d);

        // Icosahedron vertices
        const phi = (1 + Math.sqrt(5)) / 2;
        const rawVerts = [
            [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
            [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
            [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
        ].map(([x, y, z]) => {
            const len = Math.hypot(x, y, z);
            return [x / len, y / len, z / len];
        });

        const edges = [];
        for (let i = 0; i < rawVerts.length; i++) {
            for (let j = i + 1; j < rawVerts.length; j++) {
                const d = Math.hypot(
                    rawVerts[i][0] - rawVerts[j][0],
                    rawVerts[i][1] - rawVerts[j][1],
                    rawVerts[i][2] - rawVerts[j][2]
                );
                if (d < 1.15) edges.push([i, j]);
            }
        }

        let ax = 0.4, ay = 0.2;
        let targetAx = 0, targetAy = 0;

        if (isFinePointer) {
            window.addEventListener("pointermove", (e) => {
                targetAy = ((e.clientX / window.innerWidth) - 0.5) * 0.7;
                targetAx = ((e.clientY / window.innerHeight) - 0.5) * 0.5;
            }, { passive: true });
        }

        const render3d = () => {
            ctx.clearRect(0, 0, w, h);
            if (!prefersReduced) {
                ay += 0.0035;
                ax += 0.0012;
            }

            const rx = ax + targetAx;
            const ry = ay + targetAy;
            const cosX = Math.cos(rx), sinX = Math.sin(rx);
            const cosY = Math.cos(ry), sinY = Math.sin(ry);
            const radius = Math.min(w, h) * 0.42;
            const cx = w / 2, cy = h / 2;

            const projected = rawVerts.map(([vx, vy, vz]) => {
                const x1 = vx * cosY - vz * sinY;
                const z1 = vx * sinY + vz * cosY;
                const y2 = vy * cosX - z1 * sinX;
                const z2 = vy * sinX + z1 * cosX;
                const scale = 2.6 / (2.6 - z2);
                return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2 };
            });

            // Edges (Cerulean Blue -> Neon Rose)
            edges.forEach(([i, j]) => {
                const a = projected[i], b = projected[j];
                const alpha = Math.max(0.10, Math.min(0.46, (a.z + b.z + 2) * 0.14));
                const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
                g.addColorStop(0, `rgba(0,123,167,${alpha})`);
                g.addColorStop(1, `rgba(255,45,149,${alpha * 0.72})`);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle = g;
                ctx.lineWidth = 1.1;
                ctx.stroke();
            });

            // Glowing vertices (Cerulean Blue dominant, Neon Rose accent)
            projected.forEach((p, idx) => {
                const size = 2.2 + (p.z + 1) * 1.4;
                ctx.beginPath();
                ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
                const isRose = idx % 3 === 0;
                ctx.fillStyle = isRose ? "rgba(255,45,149,0.88)" : "rgba(25,162,207,0.88)";
                ctx.shadowColor = isRose ? "#FF2D95" : "#007BA7";
                ctx.shadowBlur = 12;
                ctx.fill();
            });
            ctx.shadowBlur = 0;

            if (!prefersReduced) requestAnimationFrame(render3d);
        };
        render3d();
    }

    /* -----------------------------------------------------------------
       9. INTERACTIVE TECH ECOSYSTEM + CANVAS CONNECTIONS
    ----------------------------------------------------------------- */
    const ecoTabs = Array.from(document.querySelectorAll(".eco-tab"));
    const ecoNodes = Array.from(document.querySelectorAll(".tech-node"));
    const ecoCanvas = document.getElementById("ecoCanvas");
    const ecoStage = document.querySelector(".eco-stage");
    const ecoInspCat = document.getElementById("ecoInspCat");
    const ecoInspName = document.getElementById("ecoInspName");
    const ecoInspDesc = document.getElementById("ecoInspDesc");
    let hoveredNode = null;

    function drawEcoLinks() {
        if (!ecoCanvas || !ecoStage) return;
        const rect = ecoStage.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        ecoCanvas.width = rect.width * dpr;
        ecoCanvas.height = rect.height * dpr;
        const ctx = ecoCanvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, rect.width, rect.height);

        const active = ecoNodes.filter((n) => !n.classList.contains("dimmed"));
        const coords = active.map((n) => {
            const nr = n.getBoundingClientRect();
            return {
                el: n,
                cat: n.dataset.cat,
                x: nr.left - rect.left + nr.width / 2,
                y: nr.top - rect.top + nr.height / 2
            };
        });

        for (let i = 0; i < coords.length; i++) {
            for (let j = i + 1; j < coords.length; j++) {
                const a = coords[i], b = coords[j];
                const sameCat = a.cat === b.cat;
                const involvesHover = hoveredNode && (a.el === hoveredNode || b.el === hoveredNode);
                const dist = Math.hypot(a.x - b.x, a.y - b.y);
                if (sameCat && (dist < 260 || involvesHover)) {
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = involvesHover ? "rgba(255,45,149,0.48)" : "rgba(0,123,167,0.20)";
                    ctx.lineWidth = involvesHover ? 1.5 : 0.9;
                    ctx.stroke();
                }
            }
        }
    }

    ecoTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const filter = tab.dataset.filter;
            ecoTabs.forEach((t) => {
                t.classList.toggle("active", t === tab);
                t.setAttribute("aria-selected", String(t === tab));
            });
            ecoNodes.forEach((node) => {
                const match = filter === "all" || node.dataset.cat === filter;
                node.classList.toggle("dimmed", !match);
                node.classList.toggle("highlighted", filter !== "all" && match);
            });
            if (ecoInspCat && ecoInspName && ecoInspDesc) {
                ecoInspCat.textContent = filter === "all" ? "ECOSYSTEM OVERVIEW" : tab.textContent.toUpperCase();
                ecoInspName.textContent = filter === "all" ? "All Technologies" : `${tab.textContent} Stack`;
                ecoInspDesc.textContent = filter === "all"
                    ? "Interactive constellation across 8 engineering domains — zero fake percentage bars."
                    : "Hover any highlighted node to view how it fits into my engineering workflow.";
            }
            requestAnimationFrame(drawEcoLinks);
        });
    });

    ecoNodes.forEach((node) => {
        const inspect = () => {
            hoveredNode = node;
            if (ecoInspCat) ecoInspCat.textContent = node.dataset.catLabel || "";
            if (ecoInspName) ecoInspName.textContent = node.dataset.name || "";
            if (ecoInspDesc) ecoInspDesc.textContent = node.dataset.desc || "";
            drawEcoLinks();
        };
        node.addEventListener("mouseenter", inspect);
        node.addEventListener("focus", inspect);
        node.addEventListener("mouseleave", () => {
            hoveredNode = null;
            drawEcoLinks();
        });
    });

    window.addEventListener("resize", drawEcoLinks);
    window.addEventListener("load", () => setTimeout(drawEcoLinks, 200));

    /* -----------------------------------------------------------------
       10. FINSIGHT AI PLATFORM TABS
    ----------------------------------------------------------------- */
    const platTabs = Array.from(document.querySelectorAll(".plat-tab"));
    const platPanels = Array.from(document.querySelectorAll(".plat-panel"));
    platTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const target = tab.dataset.plat;
            platTabs.forEach((t) => {
                const act = t === tab;
                t.classList.toggle("active", act);
                t.setAttribute("aria-selected", String(act));
            });
            platPanels.forEach((p) => {
                p.classList.toggle("active", p.dataset.panel === target);
            });
        });
    });

    /* -----------------------------------------------------------------
       11. SELFHEAL-NET INTERACTIVE FAULT & AUTO-RECOVERY SIMULATION
    ----------------------------------------------------------------- */
    const netCanvas = document.getElementById("networkCanvas");
    const simBtn = document.getElementById("simulateFaultBtn");
    const netStatus = document.getElementById("netStatus");

    if (netCanvas) {
        const ctx = netCanvas.getContext("2d");
        let w = 0, h = 0;

        // Normalized topology nodes (SDN controller + mesh routers)
        const nodes = [
            { id: "CTRL", label: "SDN AI Core", x: 0.50, y: 0.16, core: true },
            { id: "N1", label: "Edge-A", x: 0.13, y: 0.44 },
            { id: "N2", label: "Router-1", x: 0.32, y: 0.46 },
            { id: "N3", label: "Router-2", x: 0.50, y: 0.56 },
            { id: "N4", label: "Router-3", x: 0.68, y: 0.46 },
            { id: "N5", label: "Edge-B", x: 0.87, y: 0.44 },
            { id: "N6", label: "Backup-1", x: 0.28, y: 0.80 },
            { id: "N7", label: "Backup-2", x: 0.72, y: 0.80 }
        ];

        const links = [
            [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
            [1, 2], [2, 3], [3, 4], [4, 5],
            [1, 6], [6, 3], [3, 7], [7, 5], [6, 7]
        ];

        // States: nominal | fault | recovering
        let state = "nominal";
        let faultIdx = 3; // Router-2
        let simTimer = null;

        const packets = Array.from({ length: 14 }, (_, i) => ({
            link: i % links.length,
            t: Math.random(),
            speed: 0.004 + Math.random() * 0.005
        }));

        const resizeNet = () => {
            const rect = netCanvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = rect.width;
            h = rect.height;
            netCanvas.width = w * dpr;
            netCanvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resizeNet();
        window.addEventListener("resize", resizeNet);

        const setHudStatus = (mode, text) => {
            if (!netStatus) return;
            netStatus.className = `net-status mono ${mode === "nominal" ? "" : mode}`;
            netStatus.innerHTML = `<span class="pulse-dot cyan"></span>${text}`;
        };

        if (simBtn) {
            simBtn.addEventListener("click", () => {
                if (simTimer) clearTimeout(simTimer);
                faultIdx = [2, 3, 4][Math.floor(Math.random() * 3)];
                state = "fault";
                setHudStatus("fault", `FAULT DETECTED: ${nodes[faultIdx].label.toUpperCase()}`);

                simTimer = setTimeout(() => {
                    state = "recovering";
                    setHudStatus("recovering", "AI REROUTING TRAFFIC VIA BACKUP PATH...");
                    simTimer = setTimeout(() => {
                        state = "nominal";
                        setHudStatus("nominal", "RECOVERED · TOPOLOGY: NOMINAL");
                    }, 2800);
                }, 2000);
            });
        }

        const drawNet = () => {
            ctx.clearRect(0, 0, w, h);

            // Links
            links.forEach(([a, b]) => {
                const na = nodes[a], nb = nodes[b];
                const isBroken = state !== "nominal" && (a === faultIdx || b === faultIdx);
                const isBackup = a >= 6 || b >= 6;
                ctx.beginPath();
                ctx.moveTo(na.x * w, na.y * h);
                ctx.lineTo(nb.x * w, nb.y * h);
                if (isBroken && state === "fault") {
                    ctx.strokeStyle = "rgba(255,45,149,0.62)";
                    ctx.setLineDash([5, 6]);
                    ctx.lineWidth = 1.6;
                } else if (state === "recovering" && isBackup && !isBroken) {
                    ctx.strokeStyle = "rgba(25,162,207,0.88)";
                    ctx.setLineDash([]);
                    ctx.lineWidth = 2.2;
                } else {
                    ctx.strokeStyle = isBroken ? "rgba(255,45,149,0.20)" : "rgba(0,123,167,0.28)";
                    ctx.setLineDash([]);
                    ctx.lineWidth = 1.1;
                }
                ctx.stroke();
            });
            ctx.setLineDash([]);

            // Animated Packets
            packets.forEach((p) => {
                const [a, b] = links[p.link];
                const isBroken = state !== "nominal" && (a === faultIdx || b === faultIdx);
                if (isBroken) return;
                p.t = (p.t + p.speed) % 1;
                const na = nodes[a], nb = nodes[b];
                const px = (na.x + (nb.x - na.x) * p.t) * w;
                const py = (na.y + (nb.y - na.y) * p.t) * h;

                ctx.beginPath();
                ctx.arc(px, py, 2.8, 0, Math.PI * 2);
                ctx.fillStyle = state === "recovering" && (a >= 6 || b >= 6) ? "#FF2D95" : "#19A2CF";
                ctx.shadowColor = ctx.fillStyle;
                ctx.shadowBlur = 10;
                ctx.fill();
            });
            ctx.shadowBlur = 0;

            // Nodes
            nodes.forEach((n, idx) => {
                const nx = n.x * w, ny = n.y * h;
                const isFault = idx === faultIdx && state === "fault";
                const isRec = idx === faultIdx && state === "recovering";
                const color = isFault ? "#FF2D95" : isRec ? "#FF6EB5" : n.core ? "#FF2D95" : "#007BA7";

                // Outer ring
                ctx.beginPath();
                ctx.arc(nx, ny, n.core ? 16 : 11, 0, Math.PI * 2);
                ctx.fillStyle = `${color}22`;
                ctx.fill();
                ctx.strokeStyle = color;
                ctx.lineWidth = 1.4;
                ctx.stroke();

                // Center dot
                ctx.beginPath();
                ctx.arc(nx, ny, n.core ? 5.5 : 4, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.shadowColor = color;
                ctx.shadowBlur = 14;
                ctx.fill();
                ctx.shadowBlur = 0;

                // Label
                ctx.font = "500 10px 'JetBrains Mono', monospace";
                ctx.fillStyle = "rgba(248,250,252,0.72)";
                ctx.textAlign = "center";
                ctx.fillText(n.label, nx, ny + (n.core ? 30 : 24));
            });

            if (!prefersReduced) requestAnimationFrame(drawNet);
        };
        drawNet();
    }

    /* -----------------------------------------------------------------
       12. COPY EMAIL + TOAST
    ----------------------------------------------------------------- */
    const toast = document.getElementById("toast");
    let toastTimer = null;
    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            const val = copyBtn.dataset.copy || "jayapale83@gmail.com";
            try {
                await navigator.clipboard.writeText(val);
                showToast("Copied: jayapale83@gmail.com");
                copyBtn.innerHTML = `<i class="fa-solid fa-check"></i>`;
                setTimeout(() => { copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i>`; }, 1800);
            } catch {
                showToast("Email: jayapale83@gmail.com");
            }
        });
    }

    /* -----------------------------------------------------------------
       13. CONTACT FORM (Preserves existing Spring Boot endpoint)
    ----------------------------------------------------------------- */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const status = document.getElementById("formStatus");
            const submitBtn = contactForm.querySelector("button[type='submit']");

            const payload = {
                name: document.getElementById("name").value.trim(),
                email: document.getElementById("email").value.trim(),
                subject: document.getElementById("subject").value.trim(),
                message: document.getElementById("message").value.trim()
            };

            if (status) {
                status.textContent = "Sending message...";
                status.className = "form-status";
            }
            if (submitBtn) submitBtn.disabled = true;

            try {
                const res = await fetch("http://localhost:8080/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) throw new Error("API error");
                const msg = await res.text();
                if (status) {
                    status.textContent = msg || "Your message has been sent successfully!";
                    status.className = "form-status ok";
                }
                showToast("Message sent successfully!");
                contactForm.reset();
            } catch {
                if (status) {
                    status.textContent = "Contact API offline on static host — please email jayapale83@gmail.com directly.";
                    status.className = "form-status err";
                }
                showToast("Use jayapale83@gmail.com to reach out directly");
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
})();
