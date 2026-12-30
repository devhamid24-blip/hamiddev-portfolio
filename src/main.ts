import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/motion.css';

import type { Lang } from './config/siteConfig';
import { TRANSLATIONS } from './i18n/translations';
import { iconSVG, logoMarkSVG } from './icons/icons';
import { initAmbientCanvas } from './scripts/ambientCanvas';
import { initCustomCursor } from './scripts/cursor';
import { initIntro } from './scripts/intro';
import { bindModalAndLightboxEvents, renderProjects } from './scripts/projectShowcase';
import { renderAISection } from './scripts/aiVisualizer';
import { renderTechStack } from './scripts/techStack';
import { renderBuildJourney } from './scripts/buildJourney';
import { initContact } from './scripts/contact';

gsap.registerPlugin(ScrollTrigger);

const LANG_KEY = 'hamiddev_lang_v1';
const MOTION_KEY = 'hamiddev_motion_v1';

let currentLang: Lang = (localStorage.getItem(LANG_KEY) as Lang) === 'en' ? 'en' : 'ar';

function applyMotion(reduced: boolean): void {
  document.documentElement.setAttribute('data-motion', reduced ? 'reduced' : 'full');
  const btn = document.getElementById('motion-toggle');
  const label = document.getElementById('motion-toggle-label');
  if (btn) btn.setAttribute('aria-pressed', String(reduced));
  if (label) label.textContent = reduced ? 'STATIC' : 'MOTION';
  localStorage.setItem(MOTION_KEY, reduced ? 'reduced' : 'full');
}

function applyLanguage(lang: Lang): void {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const dict = TRANSLATIONS[lang];
  document.title = dict['page.title'];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict['page.desc']);

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n!;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder!;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  const langLabel = document.getElementById('lang-toggle-label');
  if (langLabel) langLabel.textContent = lang === 'ar' ? 'EN' : 'عربي';

  // Re-render dynamic data-driven modules
  renderProjects(lang);
  renderAISection(lang);
  renderTechStack(lang);
  renderBuildJourney(lang);
}

function mountBrandSVGs(): void {
  const headerSlot = document.getElementById('header-logo-slot');
  const heroSlot = document.getElementById('hero-logo-slot');
  const footerSlot = document.getElementById('footer-logo-slot');
  const noticeSlot = document.getElementById('notice-icon-slot');
  if (headerSlot) headerSlot.innerHTML = logoMarkSVG(false);
  if (heroSlot) heroSlot.innerHTML = logoMarkSVG(true);
  if (footerSlot) footerSlot.innerHTML = logoMarkSVG(false);
  if (noticeSlot) noticeSlot.innerHTML = iconSVG('info', 22);
}

function initHeroTilt(): void {
  const stage = document.getElementById('hero-stage');
  const card = document.getElementById('hero-tilt-card');
  if (!stage || !card) return;
  stage.addEventListener('pointermove', (e) => {
    if (document.documentElement.getAttribute('data-motion') === 'reduced') return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${nx * 14}deg) rotateX(${-ny * 12}deg)`;
  });
  stage.addEventListener('pointerleave', () => {
    card.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

function initHeaderAndScrollSpy(): void {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress-bar');
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link[data-nav]');
  const sections = ['projects', 'ai-innovation', 'tech-stack', 'how-i-build', 'contact']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  const onScroll = () => {
    const sy = window.scrollY;
    header?.classList.toggle('is-scrolled', sy > 48);
    if (progress) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = `${Math.min(100, (sy / max) * 100)}%`;
    }
    let activeId = '';
    for (const sec of sections) {
      if (sy + 200 >= sec.offsetTop) activeId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === activeId));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu(): void {
  const openBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-close-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!openBtn || !drawer) return;

  const setOpen = (open: boolean) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

function initScrollReveals(): void {
  const els = document.querySelectorAll<HTMLElement>('.reveal-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  );
  els.forEach((el) => observer.observe(el));

  // Subtle parallax motion on hero emblem via GSAP ScrollTrigger
  if (document.documentElement.getAttribute('data-motion') !== 'reduced') {
    gsap.to('#hero-tilt-card', {
      y: 38,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}

// Bootstrap
const savedMotion = localStorage.getItem(MOTION_KEY);
const systemReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
applyMotion(savedMotion ? savedMotion === 'reduced' : systemReduced);

mountBrandSVGs();
initIntro();
initAmbientCanvas();
initCustomCursor();
bindModalAndLightboxEvents();
applyLanguage(currentLang);
initContact(() => currentLang);
initHeroTilt();
initHeaderAndScrollSpy();
initMobileMenu();
initScrollReveals();

const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

document.getElementById('lang-toggle')?.addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

document.getElementById('motion-toggle')?.addEventListener('click', () => {
  const isReduced = document.documentElement.getAttribute('data-motion') === 'reduced';
  applyMotion(!isReduced);
});
