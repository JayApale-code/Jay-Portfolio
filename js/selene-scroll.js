/* =====================================================================
   SELENE-inspired single rAF scroll engine for Jay Apale's portfolio
   - Zero framework dependencies; works with optional Lenis smooth scroll
   - Direct style writes inside one rAF loop (no layout thrash)
   - Respects prefers-reduced-motion
   ===================================================================== */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Math helpers (ported from SELENE src/lib/math.ts) ---
  var clamp = function (v, min, max) {
    if (min === undefined) min = 0;
    if (max === undefined) max = 1;
    return Math.min(max, Math.max(min, v));
  };
  var range = function (v, a, b) {
    return clamp((v - a) / (b - a));
  };
  var easeOutCubic = function (t) {
    return 1 - Math.pow(1 - t, 3);
  };

  // --- Single rAF subscriber bus (ported from SELENE src/lib/scroll.ts) ---
  var subscribers = [];
  var onFrame = function (fn) {
    subscribers.push(fn);
  };

  var lenis = null;
  if (!prefersReduced && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
  }

  function startLoop() {
    var loop = function (time) {
      if (lenis) lenis.raf(time);
      for (var i = 0; i < subscribers.length; i++) {
        subscribers[i](time);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // --- 1. Hero Cosmic Dust Canvas + Telemetry HUD ---
  function initHeroEffects() {
    var hero = document.getElementById('home');
    if (!hero) return;

    // Dust canvas
    var canvas = document.createElement('canvas');
    canvas.className = 'selene-dust-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, hero.firstChild);

    // Telemetry HUD
    var hud = document.createElement('div');
    hud.className = 'selene-hud';
    hud.setAttribute('aria-hidden', 'true');
    hud.innerHTML =
      '<div class="selene-brackets selene-hud-frame"></div>' +
      '<div class="selene-hud-tl"><div id="seleneClock">T+ 00:00:00</div><div class="selene-hud-muted">Session clock</div></div>' +
      '<div class="selene-hud-tr"><div>Elev <span id="seleneElev" class="selene-hud-accent">0.0°</span></div><div class="selene-hud-muted">Scroll vector</div></div>';
    hero.appendChild(hud);

    var clockEl = document.getElementById('seleneClock');
    var elevEl = document.getElementById('seleneElev');
    var heroName = document.getElementById('heroName');
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var syncSize = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    syncSize();
    if (window.ResizeObserver) {
      new ResizeObserver(syncSize).observe(canvas);
    } else {
      window.addEventListener('resize', syncSize);
    }

    // Seeded star/dust motes (identical PRNG to SELENE Earthrise.tsx)
    var seed = 11;
    var rand = function () {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    var motes = [];
    for (var i = 0; i < 120; i++) {
      motes.push({
        x: rand(),
        y: rand(),
        r: 0.4 + rand() * 1.5,
        s: 0.3 + rand(),
        a: 0.18 + rand() * 0.55,
      });
    }

    var lastTime = 0;
    onFrame(function (time) {
      var dt = lastTime ? Math.min(0.1, (time - lastTime) / 1000) : 1 / 60;
      lastTime = time;

      var rect = hero.getBoundingClientRect();
      if (rect.bottom < 0) return;

      var p = clamp(-rect.top / Math.max(1, rect.height));
      var veil = 1 - range(p, 0, 0.72);

      // Drift motes
      if (veil > 0.01) {
        var w = canvas.clientWidth;
        var h = canvas.clientHeight;
        var dpr = canvas.width / Math.max(1, w);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#dfe6f2';
        for (var j = 0; j < motes.length; j++) {
          var m = motes[j];
          if (!prefersReduced) {
            m.x += 0.006 * m.s * dt;
            m.y -= 0.004 * m.s * dt;
            if (m.x > 1) m.x -= 1;
            if (m.y < 0) m.y += 1;
          }
          ctx.globalAlpha = m.a * veil * 0.85;
          ctx.beginPath();
          ctx.arc(m.x * w, (m.y - p * 0.45) * h, m.r * (1 + p * 2.5), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      canvas.style.opacity = String(veil);

      // Subtle hero name drift
      if (heroName && !prefersReduced) {
        heroName.style.transform = 'translate3d(0, ' + (-p * 28).toFixed(1) + 'px, 0)';
      }

      // Telemetry HUD fade + live numbers
      hud.style.opacity = String(1 - range(p, 0.55, 0.95));
      if (clockEl) {
        var secs = Math.floor((time / 1000) % 86400);
        var hh = String(Math.floor(secs / 3600)).padStart(2, '0');
        var mm = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
        var ss = String(secs % 60).padStart(2, '0');
        clockEl.textContent = 'T+ ' + hh + ':' + mm + ':' + ss;
      }
      if (elevEl) {
        elevEl.textContent = (easeOutCubic(p) * 12.4).toFixed(1) + '°';
      }
    });
  }

  // --- 2. Experience Timeline SVG Ink + Capsule Dot (Trajectory.tsx) ---
  function initTrajectoryCurve() {
    var path = document.getElementById('timelineCurveDraw');
    var section = document.getElementById('experience');
    if (!path || !section) return;

    var length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = prefersReduced ? '0' : String(length);

    var svg = path.ownerSVGElement;
    var capsule = null;
    if (svg && !prefersReduced) {
      capsule = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      capsule.setAttribute('class', 'selene-capsule-dot');
      var halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      halo.setAttribute('r', '11');
      halo.setAttribute('fill', '#6fb6ff');
      halo.setAttribute('opacity', '0.28');
      var core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      core.setAttribute('r', '4.5');
      core.setAttribute('fill', '#ffffff');
      capsule.appendChild(halo);
      capsule.appendChild(core);
      svg.appendChild(capsule);
    }

    var lastP = -1;
    onFrame(function () {
      if (prefersReduced) return;
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;

      var p = clamp((vh * 0.72 - rect.top) / Math.max(1, rect.height - vh * 0.15));
      if (Math.abs(p - lastP) < 0.0005) return;
      lastP = p;

      var k = easeOutCubic(p);
      path.style.strokeDashoffset = String(length * (1 - k));
      if (capsule) {
        var pt = path.getPointAtLength(length * k);
        capsule.setAttribute('transform', 'translate(' + pt.x + ' ' + pt.y + ')');
        capsule.style.opacity = k > 0.01 ? '1' : '0';
      }
    });
  }

  // --- 3. Orbit-ring SVG accents on certification/highlight cards ---
  function initOrbitCards() {
    var certs = document.querySelectorAll('#certifications .cert-card, #certifications article, #about .stat-card');
    for (var i = 0; i < certs.length; i++) {
      var card = certs[i];
      if (card.classList.contains('selene-orbit-card')) continue;
      card.classList.add('selene-orbit-card');
      var rings = (i % 3) + 1;
      var svgHtml = '<svg class="selene-orbit-svg" viewBox="0 0 200 200" aria-hidden="true">';
      for (var k = 0; k < rings; k++) {
        svgHtml +=
          '<ellipse cx="100" cy="100" rx="' + (42 + k * 18) + '" ry="' + (18 + k * 8) +
          '" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(' + (-20 + k * 16) + ' 100 100)"/>';
      }
      svgHtml += '<circle cx="100" cy="100" r="8" fill="currentColor"/></svg>';
      card.insertAdjacentHTML('afterbegin', svgHtml);
    }
  }

  // --- 4. Contact rising horizon glow (Reserve.tsx) ---
  function initHorizonGlow() {
    var contact = document.getElementById('contact');
    if (!contact || contact.querySelector('.selene-horizon-glow')) return;
    var glow = document.createElement('div');
    glow.className = 'selene-horizon-glow';
    glow.setAttribute('aria-hidden', 'true');
    contact.insertBefore(glow, contact.firstChild);
  }

  // --- 5. IntersectionObserver reveals (useReveals.ts) ---
  function initReveals() {
    var targets = document.querySelectorAll(
      '#about .section-header, #skills .section-header, #projects .section-header, #experience .section-header, #certifications .section-header, #contact .section-header, #certifications article, .timeline-item'
    );
    if (!targets.length || !window.IntersectionObserver || prefersReduced) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach(function (el, idx) {
      el.setAttribute('data-selene-reveal', '');
      el.style.transitionDelay = ((idx % 4) * 70) + 'ms';
      io.observe(el);
    });
  }

  function boot() {
    initHeroEffects();
    initTrajectoryCurve();
    initOrbitCards();
    initHorizonGlow();
    initReveals();
    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
