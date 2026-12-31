// Pari premium motion — GSAP + ScrollTrigger (31 Dec 2026).
// Transform/opacity only, 60fps friendly. prefers-reduced-motion par
// kuch nahi chalta; content hamesha visible default hai, JS fail ho to
// bhi page pura dikhta hai. Logo static hai (user ne mana kiya tha).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduced) {
  gsap.registerPlugin(ScrollTrigger);
  const ease = 'power3.out';

  // 1) Hero staggered entrance: eyebrow, headline, price, sub, buttons.
  const heroBits = document.querySelectorAll(
    '.hero-full .hero-place, .hero-full h1, .hero-full .hero-price, .hero-full .hero-sub, .hero-full .hero-actions, .hero-strip li'
  );
  if (heroBits.length) {
    gsap.fromTo(
      heroBits,
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.11, delay: 0.08, clearProps: 'transform' }
    );
  }

  // 2) Hero background slow parallax + settle scale on scroll.
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    gsap.fromTo(
      heroBg,
      { scale: 1.08, yPercent: -3 },
      {
        scale: 1,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: '.hero-full', start: 'top top', end: 'bottom top', scrub: true },
      }
    );
  }

  // 3) Section reveal with stagger (sirf below-fold sections).
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 34 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease,
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });

  // 4) Card groups stagger: service, blog, trust, steps.
  ['.service-cards', '.blog-cards', '.trust-grid', '.steps', '.gallery-six'].forEach((sel) => {
    const wrap = document.querySelector(sel);
    if (!wrap || !wrap.children.length) return;
    gsap.fromTo(
      wrap.children,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease,
        stagger: 0.08,
        clearProps: 'transform',
        scrollTrigger: { trigger: wrap, start: 'top 86%', once: true },
      }
    );
  });

  // 5) Image parallax: story/why/hotel photos andar halka move.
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
          scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

  // 6) Price count-up subtle: hero price numbers + service prices.
  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  document.querySelectorAll('.price-num, .service-price').forEach((el) => {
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

  // 7) Scroll cue gentle bob.
  const cue = document.querySelector('.scroll-line');
  if (cue) {
    gsap.to(cue, { scaleY: 0.55, transformOrigin: 'top', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }
}
