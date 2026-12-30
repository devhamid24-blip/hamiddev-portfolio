/* Animated HAMIDDEV Logo Intro & Loader (skippable, runs once per session, reduced-motion safe) */
import { logoMarkSVG } from '../icons/icons';

const INTRO_KEY = 'hamiddev_intro_seen_v2';

export function initIntro(): void {
  const curtain = document.getElementById('intro-curtain');
  const logoSlot = document.getElementById('intro-logo-slot');
  const bar = document.getElementById('intro-progress');
  const skipBtn = document.getElementById('intro-skip');
  if (!curtain || !logoSlot || !bar) return;

  logoSlot.innerHTML = logoMarkSVG(true);

  const reduced =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.getAttribute('data-motion') === 'reduced';
  const alreadySeen = sessionStorage.getItem(INTRO_KEY) === '1';

  const close = () => {
    curtain.classList.add('is-done');
    sessionStorage.setItem(INTRO_KEY, '1');
    setTimeout(() => {
      curtain.style.display = 'none';
    }, 680);
  };

  if (reduced || alreadySeen) {
    curtain.style.display = 'none';
    return;
  }

  skipBtn?.addEventListener('click', close);

  let pct = 0;
  const timer = window.setInterval(() => {
    pct = Math.min(100, pct + Math.floor(Math.random() * 24 + 14));
    bar.style.width = `${pct}%`;
    if (pct >= 100) {
      window.clearInterval(timer);
      window.setTimeout(close, 260);
    }
  }, 170);
}
