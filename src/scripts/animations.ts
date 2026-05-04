import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from '@studio-freight/lenis';

gsap.registerPlugin(ScrollTrigger);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const isMobile = () => window.matchMedia('(max-width: 1023px)').matches;

// ── Loader ──────────────────────────────────────────────────────────────────

let heroStarted = false;

function dismissLoader() {
  const ldr = document.getElementById('loader');
  if (!ldr || ldr.dataset.done === '1') return;
  ldr.dataset.done = '1';
  ldr.style.transition = 'opacity 0.5s ease';
  ldr.style.opacity = '0';
  setTimeout(() => { ldr.style.display = 'none'; }, 520);
  document.body.classList.add('is-loaded');
  if (!heroStarted) { heroStarted = true; runHero(); }
}

export function initLoader(): void {
  try {
    const loaderTL = gsap.timeline({ defaults: { ease: 'expo.out' } });
    loaderTL
      .to('.loader-cube', { opacity: 1, scale: 1, duration: 0.6, stagger: 0.08 }, 0.1)
      .fromTo('#loaderWord', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5)
      .to('#loaderBar', { width: '100%', duration: 0.9, ease: 'power2.inOut' }, 0.3)
      .to('.loader-cube', { scale: 0.4, opacity: 0, duration: 0.4, stagger: 0.04, ease: 'power2.in' }, 1.5)
      .to('#loaderWord', { opacity: 0, y: -12, duration: 0.3 }, 1.55)
      .to('.loader-bar', { opacity: 0, duration: 0.3 }, 1.55)
      .call(dismissLoader, undefined, 1.9);
  } catch (e) {
    console.warn('Loader animation failed, skipping', e);
    dismissLoader();
  }
  setTimeout(dismissLoader, 3000);
}

// ── Hero reveal ──────────────────────────────────────────────────────────────

function runHero(): void {
  const words = Array.from(document.querySelectorAll<HTMLElement>('#heroTitle .word'));

  try {
    gsap.ticker.wake?.();
    gsap.ticker.lagSmoothing(0);
  } catch { /* noop */ }

  gsap.fromTo(words,
    { y: '110%', opacity: 0 },
    { y: '0%', opacity: 1, duration: 0.9, stagger: 0.06, ease: 'expo.out' }
  );
  gsap.fromTo(['.hero-sub', '.hero-cta'],
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out', delay: 0.4 }
  );
  gsap.fromTo('.hero-stage',
    { opacity: 0, scale: 0.92 },
    { opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out', delay: 0.2 }
  );

  // Fallback: force-show after 2.5s
  setTimeout(() => {
    words.forEach(w => { w.style.opacity = ''; w.style.transform = ''; });
    ['.hero-sub', '.hero-cta', '.hero-stage'].forEach(sel => {
      document.querySelectorAll<HTMLElement>(sel).forEach(el => {
        el.style.opacity = '';
        el.style.transform = '';
      });
    });
  }, 2500);
}

// ── 3D Hero Cubes (desktop only) ──────────────────────────────────────────────

export function initHeroCubes(): void {
  if (isMobile()) return;

  const stage = document.getElementById('heroStage');
  const cubesContainer = document.getElementById('cubes3d');
  if (!stage || !cubesContainer) return;

  const cubeEls = Array.from(cubesContainer.querySelectorAll<HTMLElement>('.cube3d'));

  const cubeOffsets = [
    { dx: 1.4, dy: 1.2, dz: 80,  rot: 1.3,  wobble: 0 },
    { dx: 0.7, dy: 0.9, dz: -40, rot: 0.6,  wobble: 0.6 },
    { dx: 0.9, dy: 1.3, dz: -20, rot: -0.5, wobble: 1.2 },
    { dx: 1.2, dy: 0.7, dz: 30,  rot: -1.0, wobble: 1.8 },
  ];

  let tx = 0, ty = 0, cx = 0, cy = 0;

  stage.addEventListener('mousemove', (e) => {
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left - r.width / 2) / r.width;
    const py = (e.clientY - r.top - r.height / 2) / r.height;
    tx = px * 28;
    ty = -py * 28;
  });
  stage.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

  const start = performance.now();
  function tickCubes() {
    cx = lerp(cx, tx, 0.08);
    cy = lerp(cy, ty, 0.08);
    const t = (performance.now() - start) / 1000;
    if (!cubesContainer) return;
    cubesContainer.style.transform = `rotateX(${cy}deg) rotateY(${cx}deg)`;
    cubeEls.forEach((c, i) => {
      const o = cubeOffsets[i];
      const wobble = Math.sin(t * 0.7 + o.wobble * Math.PI) * 6;
      const wobbleX = Math.cos(t * 0.5 + o.wobble * Math.PI) * 4;
      const tiltX = cy * o.dy * 0.4;
      const tiltY = cx * o.dx * 0.4;
      c.style.transform = `translateZ(${o.dz}px) translate(${wobbleX}px, ${wobble}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotateZ(${o.rot * Math.sin(t * 0.4)}deg)`;
    });
    requestAnimationFrame(tickCubes);
  }
  tickCubes();

  // Scroll-driven: cubes drift and rotate as hero scrolls out
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 0.8,
    onUpdate: (self) => {
      const p = self.progress;
      gsap.to(cubesContainer, { rotation: p * -25, scale: 1 - p * 0.15, duration: 0.3, overwrite: 'auto' });
    },
  });
}

// ── Navbar scroll state ───────────────────────────────────────────────────────

export function initNavbar(): void {
  const nav = document.getElementById('nav');
  if (!nav) return;
  ScrollTrigger.create({
    start: 50,
    end: 99999,
    onUpdate: (self) => nav.classList.toggle('is-scrolled', self.scroll() > 30),
  });
}

// ── Scroll progress bar ───────────────────────────────────────────────────────

export function initScrollProgress(): void {
  const sp = document.getElementById('scrollProgress');
  if (!sp) return;
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => { sp.style.width = (self.progress * 100) + '%'; },
  });
}

// ── IntersectionObserver reveal ──────────────────────────────────────────────

export function initReveal(): void {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-pending');
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  const targets = document.querySelectorAll('.solution-intro, .process-rail, .process-step, .footer-main > *, .section-head');
  targets.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.classList.add('is-in');
    } else {
      el.classList.add('is-pending');
      io.observe(el);
    }
  });

  setTimeout(() => {
    document.querySelectorAll('.is-pending').forEach((el) => {
      el.classList.remove('is-pending');
      el.classList.add('is-in');
    });
  }, 4000);
}

// ── Problem section — converging scissors reveal ──────────────────────────────
//
// Line 1 wipes in downward (clip from bottom), Line 2 wipes in upward (clip from top).
// Exit is the inverse: lines diverge outward. Background watermark number + ring add depth.

export function initProblemSection(): void {
  if (isMobile()) return;

  const pin = document.getElementById('problemPin');
  const frames = Array.from(document.querySelectorAll<HTMLElement>('#problemPin .problem-frame'));
  const dots = Array.from(document.querySelectorAll<HTMLElement>('#problemProgress .problem-dot'));
  const glow = document.getElementById('problemGlow');
  if (!pin || !frames.length) return;

  const N = frames.length;
  let currentFrame = -1;

  // Pre-hide every frame
  frames.forEach((f) => {
    gsap.set(f, { opacity: 0 });
    const lines = Array.from(f.querySelectorAll<HTMLElement>('.hl-line'));
    const l1 = lines[0] ? Array.from(lines[0].querySelectorAll<HTMLElement>('.w-inner')) : [];
    const l2 = lines[1] ? Array.from(lines[1].querySelectorAll<HTMLElement>('.w-inner')) : [];
    // Line 1 hidden behind bottom clip, line 2 hidden behind top clip
    if (l1.length) gsap.set(l1, { clipPath: 'inset(0 0 100% 0)' });
    if (l2.length) gsap.set(l2, { clipPath: 'inset(100% 0 0 0)' });
    const rule    = f.querySelector<HTMLElement>('.headline-rule');
    const caption = f.querySelector<HTMLElement>('.problem-caption');
    const num     = f.querySelector<HTMLElement>('.problem-num');
    const ring    = f.querySelector<HTMLElement>('.frame-ring');
    if (rule)    gsap.set(rule,    { scaleX: 0, transformOrigin: 'left center' });
    if (caption) gsap.set(caption, { opacity: 0, y: 18 });
    if (num)     gsap.set(num,     { opacity: 0, scale: 1.18 });
    if (ring)    gsap.set(ring,    { opacity: 0, scale: 0.65 });
  });

  function showFrame(i: number) {
    if (i === currentFrame) return;
    const prev = currentFrame;
    currentFrame = i;

    // ── Exit previous frame ────────────────────────────────────────────────
    if (prev >= 0 && frames[prev]) {
      const pf = frames[prev];
      const pLines = Array.from(pf.querySelectorAll<HTMLElement>('.hl-line'));
      const pl1 = pLines[0] ? Array.from(pLines[0].querySelectorAll<HTMLElement>('.w-inner')) : [];
      const pl2 = pLines[1] ? Array.from(pLines[1].querySelectorAll<HTMLElement>('.w-inner')) : [];
      // Diverge: line 1 exits upward, line 2 exits downward
      if (pl1.length) gsap.to(pl1, { clipPath: 'inset(100% 0 0 0)', duration: 0.36, stagger: 0.06, ease: 'power3.in', overwrite: true });
      if (pl2.length) gsap.to(pl2, { clipPath: 'inset(0 0 100% 0)', duration: 0.36, stagger: 0.06, ease: 'power3.in', overwrite: true });

      const pr = pf.querySelector<HTMLElement>('.headline-rule');
      const pc = pf.querySelector<HTMLElement>('.problem-caption');
      const pn = pf.querySelector<HTMLElement>('.problem-num');
      const prg = pf.querySelector<HTMLElement>('.frame-ring');
      if (pr)  gsap.to(pr,  { scaleX: 0, transformOrigin: 'right center', duration: 0.28, overwrite: true });
      if (pc)  gsap.to(pc,  { opacity: 0, duration: 0.22, overwrite: true });
      if (pn)  gsap.to(pn,  { opacity: 0, scale: 0.9, duration: 0.36, overwrite: true });
      if (prg) gsap.to(prg, { opacity: 0, scale: 1.3, duration: 0.38, overwrite: true });
      gsap.to(pf, { opacity: 0, duration: 0.4, delay: 0.22, overwrite: true });
    }

    // ── Enter new frame ────────────────────────────────────────────────────
    const f = frames[i];
    if (!f) return;
    const lines = Array.from(f.querySelectorAll<HTMLElement>('.hl-line'));
    const l1 = lines[0] ? Array.from(lines[0].querySelectorAll<HTMLElement>('.w-inner')) : [];
    const l2 = lines[1] ? Array.from(lines[1].querySelectorAll<HTMLElement>('.w-inner')) : [];
    const rule    = f.querySelector<HTMLElement>('.headline-rule');
    const caption = f.querySelector<HTMLElement>('.problem-caption');
    const num     = f.querySelector<HTMLElement>('.problem-num');
    const ring    = f.querySelector<HTMLElement>('.frame-ring');
    const accent  = f.querySelector<HTMLElement>('.w-inner.accent');

    gsap.set(f, { opacity: 1 });
    if (l1.length) gsap.set(l1, { clipPath: 'inset(0 0 100% 0)' });
    if (l2.length) gsap.set(l2, { clipPath: 'inset(100% 0 0 0)' });
    if (rule)    gsap.set(rule,    { scaleX: 0, transformOrigin: 'left center' });
    if (caption) gsap.set(caption, { opacity: 0, y: 18 });
    if (num)     gsap.set(num,     { opacity: 0, scale: 1.18 });
    if (ring)    gsap.set(ring,    { opacity: 0, scale: 0.65 });

    // Converge: line 1 wipes down, line 2 wipes up — simultaneously like scissors opening
    if (l1.length) gsap.to(l1, {
      clipPath: 'inset(0 0 0% 0)', duration: 0.82, stagger: 0.12, ease: 'expo.out', overwrite: true,
    });
    if (l2.length) gsap.to(l2, {
      clipPath: 'inset(0% 0 0 0)', duration: 0.82, stagger: 0.12, ease: 'expo.out', overwrite: true,
    });

    // Ring expands outward from center as words land
    if (ring) gsap.to(ring, { opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out', overwrite: true });

    // Watermark number blooms in behind everything
    if (num) gsap.to(num, { opacity: 0.045, scale: 1, duration: 1.4, ease: 'expo.out', overwrite: true });

    // Accent line draws after words finish arriving
    if (rule) gsap.to(rule, { scaleX: 1, duration: 0.62, delay: 0.52, ease: 'expo.out', overwrite: true });

    // Accent word gets a brief glow burst as it lands
    if (accent) {
      const lastWordDelay = l2.length > 0 ? (l2.length - 1) * 0.12 + 0.82 - 0.1 : 0.7;
      gsap.fromTo(accent,
        { filter: 'drop-shadow(0 0 0px rgba(41,102,255,0))' },
        { filter: 'drop-shadow(0 0 22px rgba(41,102,255,0.85))', duration: 0.25, delay: lastWordDelay,
          yoyo: true, repeat: 1, ease: 'power2.out', overwrite: false }
      );
    }

    // Caption fades up last
    if (caption) gsap.to(caption, { opacity: 1, y: 0, duration: 0.6, delay: 0.65, ease: 'expo.out', overwrite: true });

    if (glow) gsap.to(glow, { opacity: 0.42, duration: 1.1, ease: 'expo.out', overwrite: true });
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  }

  ScrollTrigger.create({
    trigger: pin,
    start: 'top 65%',
    onEnter: () => showFrame(0),
    once: true,
  });

  ScrollTrigger.create({
    trigger: pin,
    start: 'top top',
    end: () => '+=' + (N * 100) + '%',
    pin: true,
    pinSpacing: true,
    scrub: 1.5,
    onUpdate: (self) => {
      const i = Math.min(N - 1, Math.floor(self.progress * N));
      showFrame(i);
    },
  });
}

// ── Services horizontal scroll (desktop only) ────────────────────────────────

export function initServicesScroll(): void {
  if (isMobile()) return;

  const wrap = document.getElementById('servicesTrackWrap');
  const track = document.getElementById('servicesTrack');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('.service-card'));
  const counter = document.getElementById('serviceNow');
  if (!wrap || !track) return;

  // Mark first card active on entry
  if (cards[0]) cards[0].classList.add('is-active');

  gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: wrap,
      start: 'top top',
      end: () => '+=' + (track.scrollWidth - window.innerWidth),
      pin: true,
      pinSpacing: true,
      scrub: 1.5,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const idx = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
        if (counter) counter.textContent = String(idx + 1).padStart(2, '0');
        // CSS transitions on the card handle the smooth visual change
        cards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
      },
    },
  });
}

// ── Process timeline sync ─────────────────────────────────────────────────────

export function initProcessTimeline(lenis?: Lenis | null): void {
  const tlItems = Array.from(document.querySelectorAll<HTMLElement>('#timeline .timeline-item'));
  const stepEls = Array.from(document.querySelectorAll<HTMLElement>('#processSteps .process-step'));

  stepEls.forEach((step, idx) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 60%',
      end: 'bottom 40%',
      onToggle: (self) => {
        if (self.isActive) {
          tlItems.forEach((it, k) => it.classList.toggle('is-active', k === idx));
          stepEls.forEach((st, k) => st.classList.toggle('is-active', k === idx));
        }
      },
    });
  });

  tlItems.forEach((it) => {
    it.addEventListener('click', () => {
      const i = parseInt(it.dataset.step ?? '0', 10);
      if (lenis) {
        lenis.scrollTo(stepEls[i], { offset: -120 });
      } else {
        stepEls[i]?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ── Magnetic buttons (desktop only) ──────────────────────────────────────────

export function initMagneticButtons(): void {
  if (isMobile()) return;

  document.querySelectorAll<HTMLElement>('.btn-magnetic').forEach((btn) => {
    let bx = 0, by = 0, tx = 0, ty = 0;
    const max = 14;

    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * max * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * max * 2;
    });
    btn.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

    function tick() {
      bx = lerp(bx, tx, 0.18);
      by = lerp(by, ty, 0.18);
      btn.style.translate = `${bx}px ${by}px`;
      requestAnimationFrame(tick);
    }
    tick();
  });
}

// ── Kinetic footer scroll ─────────────────────────────────────────────────────

export function initKineticFooter(): void {
  const track = document.getElementById('kineticTrack');
  if (!track) return;
  gsap.to(track, {
    x: () => -(track.scrollWidth / 2),
    ease: 'none',
    duration: 50,
    repeat: -1,
  });
}

// ── Refresh ScrollTrigger after fonts load ────────────────────────────────────

export function refreshOnFontsReady(): void {
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
