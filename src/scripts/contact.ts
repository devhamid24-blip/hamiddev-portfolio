/* Direct Contact Form Validation, Copy Email, Live Clock & Back-to-Top */
import { SITE_CONFIG, type Lang } from '../config/siteConfig';
import { TRANSLATIONS } from '../i18n/translations';

export function initContact(getLang: () => Lang): void {
  const emailLink = document.getElementById('contact-email-link') as HTMLAnchorElement | null;
  const copyBtn = document.getElementById('copy-email-btn');
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const feedback = document.getElementById('cf-feedback');
  const clockEl = document.getElementById('live-clock');
  const backTop = document.getElementById('back-to-top');

  const gh = document.getElementById('social-github') as HTMLAnchorElement | null;
  const li = document.getElementById('social-linkedin') as HTMLAnchorElement | null;
  const xx = document.getElementById('social-x') as HTMLAnchorElement | null;
  if (gh) gh.href = SITE_CONFIG.socials.github;
  if (li) li.href = SITE_CONFIG.socials.linkedin;
  if (xx) xx.href = SITE_CONFIG.socials.x;

  if (emailLink) {
    emailLink.href = `mailto:${SITE_CONFIG.email}`;
    emailLink.textContent = SITE_CONFIG.email;
  }

  copyBtn?.addEventListener('click', async () => {
    const lang = getLang();
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      copyBtn.textContent = TRANSLATIONS[lang]['contact.copied'];
      window.setTimeout(() => {
        copyBtn.textContent = TRANSLATIONS[getLang()]['contact.copy'];
      }, 2000);
    } catch {
      window.prompt('Email:', SITE_CONFIG.email);
    }
  });

  // Live clock
  const tickClock = () => {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  tickClock();
  window.setInterval(tickClock, 1000);

  // Back to top
  backTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Contact form submit -> validates & opens mailto draft
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const lang = getLang();
    const t = (k: string) => TRANSLATIONS[lang][k] ?? k;
    if (!feedback) return;

    const name = (document.getElementById('cf-name') as HTMLInputElement).value.trim();
    const email = (document.getElementById('cf-email') as HTMLInputElement).value.trim();
    const topic = (document.getElementById('cf-topic') as HTMLSelectElement).value;
    const msg = (document.getElementById('cf-message') as HTMLTextAreaElement).value.trim();

    if (!name || !email || !msg) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = t('contact.errRequired');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = t('contact.errEmail');
      return;
    }

    feedback.className = 'form-feedback';
    feedback.textContent = t('contact.success');

    const subject = encodeURIComponent(`[HAMIDDEV Inquiry — ${topic}] ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\nTopic: ${topic}\n\n${msg}`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    form.reset();
  });
}
