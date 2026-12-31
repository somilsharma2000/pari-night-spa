// Pari premium motion — GSAP + ScrollTrigger (31 Dec 2026).
// Transform/opacity only, 60fps friendly. prefers-reduced-motion par
// kuch nahi chalta; content hamesha visible default hai, JS fail ho to
// bhi page pura dikhta hai. Logo static hai (user ne mana kiya tha).
//
// Speed pass (31 Dec 2026 night): this module is lazy-loaded by
// BaseLayout on first scroll/input or idle, so GSAP (115KB) is out of
// the first-paint/TBT path. Hero entrance + scroll cue moved to CSS
// (identical stagger, starts at paint). Init stays cheap:
// immediateRender:false everywhere (no style writes on dozens of
// below-fold elements at setup) and in-view groups are skipped, so
// ScrollTrigger setup does not force repeated full-page layout.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const ease = 'power3.out';
  const vh = window.innerHeight;

  // 1) Hero background slow parallax + settle scale on scroll.
  const heroBg = document.querySelector('.hero-slides');
  if (heroBg) {
    gsap.fromTo(
      heroBg,
      { scale: 1.08, yPercent: -3 },
      {
        scale: 1,
        yPercent: 5,
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: '.hero-full', start: 'top top', end: 'bottom top', scrub: true },
      }
    );
  }

  // 2) Section reveal with stagger (sirf below-fold sections).
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 34 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease,
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });

  // 3) Card groups stagger: service, blog, trust, steps.
  ['.service-cards', '.blog-cards', '.trust-grid', '.steps', '.gallery-six'].forEach((sel) => {
    const wrap = document.querySelector(sel);
    if (!wrap || !wrap.children.length) return;
    if (wrap.getBoundingClientRect().top < vh * 0.86) return;
    gsap.fromTo(
      wrap.children,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease,
        stagger: 0.08,
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: { trigger: wrap, start: 'top 86%', once: true },
      }
    );
  });

  // 4) Image parallax: story/why/hotel photos andar halka move.
  document
    .querySelectorAll('.story .illus-figure img, .why-photo img, .hotel-grid .illus-figure img, .page-banner .illus-figure img')
    .forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.1, yPercent: -3.5 },
        {
          scale: 1.1,
          yPercent: 3.5,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

  // 5) Price count-up subtle: service prices (hero price CSS-entrance
  // ke saath static hai, late load par dobara count nahi hoga).
  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  document.querySelectorAll('.service-price').forEach((el) => {
    const node = el.firstChild;
    if (!node || node.nodeType !== 3) return;
    const target = parseInt(node.textContent.replace(/[^0-9]/g, ''), 10);
    if (!target) return;
    const state = { v: Math.max(0, target - 400) };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          v: target,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            node.textContent = inr(state.v);
          },
          onComplete: () => {
            node.textContent = inr(target);
          },
        });
      },
    });
  });
  // 7) Har page consistent motion (1 Jan 2027): jo section data-reveal
  // nahi hai wo bhi shaant reveal, heading line, image mask reveal.
  document.querySelectorAll('main section:not(.hero-full):not([data-reveal])').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    gsap.fromTo(el, { opacity: 0, y: 26 }, {
      opacity: 1, y: 0, duration: 0.8, ease, immediateRender: false, clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
  document.querySelectorAll('main h2.section-title, main .page-head h1').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    gsap.fromTo(el, { opacity: 0, y: 18 }, {
      opacity: 1, y: 0, duration: 0.7, ease, immediateRender: false, clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });
  document.querySelectorAll('main figure.illus-figure, main .blog-card-photo, main .section-photo, main .review-photo, main .faq-photo').forEach((fig) => {
    if (fig.getBoundingClientRect().top < vh * 0.9) return;
    gsap.fromTo(fig, { clipPath: 'inset(6% 4% 6% 4% round 14px)', opacity: 0.4 }, {
      clipPath: 'inset(0% 0% 0% 0% round 14px)', opacity: 1, duration: 0.95, ease, immediateRender: false, clearProps: 'clipPath',
      scrollTrigger: { trigger: fig, start: 'top 90%', once: true },
    });
  });
  ['.therapy-cards', '.feature-panels', '.gallery-mosaic', '.faq-list', '.trust-strip-list'].forEach((sel) => {
    const wrap = document.querySelector(sel);
    if (!wrap || !wrap.children.length) return;
    if (wrap.getBoundingClientRect().top < vh * 0.86) return;
    gsap.fromTo(wrap.children, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.7, ease, stagger: 0.07, immediateRender: false, clearProps: 'transform',
      scrollTrigger: { trigger: wrap, start: 'top 88%', once: true },
    });
  });
}

  // 6) Card tilt subtle (desktop fine-pointer only, max 4deg).
  if (!reduced && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.service-card,.blog-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotateY: x * 4, rotateX: -y * 4, transformPerspective: 900, duration: 0.4, ease: 'power2.out' });
      });
      card.addEventListener('pointerleave', () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' }));
    });
  }
