import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function initMotion(): void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');

  if (reducedMotion) {
    if (progressBar) {
      progressBar.style.transform = 'scaleX(1)';
    }
    return;
  }

  // Smooth scrolling with Lenis synced to GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2,
  });

  lenis.on('scroll', () => {
    ScrollTrigger.update();
    if (progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressBar.style.transform = `scaleX(${ratio})`;
    }
  });

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling using Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        lenis.scrollTo(targetEl as HTMLElement, { offset: -84 });
      }
    });
  });

  // Subtle entrance reveals for sections
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  // Scroll-linked hero image gentle scale depth + sticky verification steps
  const heroMedia = document.querySelector<HTMLElement>('[data-hero-parallax]');
  if (heroMedia) {
    gsap.to(heroMedia, {
      yPercent: 7,
      ease: 'none',
      scrollTrigger: {
        trigger: heroMedia.closest('section') || heroMedia,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Highlight active verification pillar as user scrolls through process cards
  const stepCards = document.querySelectorAll<HTMLElement>('[data-verify-step]');
  stepCards.forEach((card) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 65%',
      end: 'bottom 35%',
      onEnter: () => card.setAttribute('data-active', 'true'),
      onEnterBack: () => card.setAttribute('data-active', 'true'),
      onLeave: () => card.setAttribute('data-active', 'false'),
      onLeaveBack: () => card.setAttribute('data-active', 'false'),
    });
  });
}
