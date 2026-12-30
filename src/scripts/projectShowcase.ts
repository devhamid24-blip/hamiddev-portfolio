/* Cinematic Case Studies with Interactive Gallery, 3D Floating Smartphone, Modal Drawer & Lightbox */
import { SITE_CONFIG, type Lang, type ProjectConfig, type ProjectScreen } from '../config/siteConfig';
import { TRANSLATIONS } from '../i18n/translations';

const activeScreenIndex = new Map<string, number>();

function pictureTag(screen: ProjectScreen, alt: string, loading: 'eager' | 'lazy' = 'lazy'): string {
  return `
    <picture>
      <source srcset="${screen.avif}" type="image/avif" />
      <source srcset="${screen.webp}" type="image/webp" />
      <img src="${screen.webp}" alt="${alt}" loading="${loading}" decoding="async" />
    </picture>`;
}

export function renderProjects(lang: Lang): void {
  const mount = document.getElementById('projects-mount');
  if (!mount) return;
  const t = (k: string) => TRANSLATIONS[lang][k] ?? k;

  mount.innerHTML = SITE_CONFIG.projects
    .map((proj, pIdx) => {
      const currentIdx = activeScreenIndex.get(proj.id) ?? 0;
      const phoneScreen = proj.screens.find((s) => s.id === proj.phoneScreenId) ?? proj.screens[proj.screens.length - 1];
      const currentScreen = proj.screens[currentIdx];

      return `
      <article class="case-study reveal-up is-revealed ${pIdx % 2 === 1 ? 'is-reversed' : ''}" data-project="${proj.id}" data-accent="${proj.accent}" id="project-${proj.id}">
        <div class="case-head">
          <div>
            <div class="case-kicker mono">
              <span>PROJECT ${proj.index}</span>
              <span>•</span>
              <span>${proj.platform[lang]}</span>
              <span class="mockup-pill">${proj.mockupLabel[lang]}</span>
            </div>
            <h3 class="case-title">${proj.codeName}</h3>
            <p class="case-sub">${proj.fullName[lang]}</p>
          </div>
          <div class="case-actions">
            <button class="btn ${proj.accent === 'coral' ? 'btn-coral' : 'btn-primary'}" type="button" data-explore="${proj.id}" data-cursor="EXPLORE">
              <span>${t('projects.explore')}</span>
              <span class="btn-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div class="case-stage">
          <div class="screen-stage-wrap">
            <div class="screen-viewport" data-zoom-project="${proj.id}" data-cursor="ZOOM">
              ${proj.screens
                .map(
                  (s, sIdx) => `
                  <div class="screen-slide ${sIdx === currentIdx ? 'is-active' : ''}" data-slide-idx="${sIdx}">
                    ${pictureTag(s, `${proj.codeName} — ${s.title[lang]}`, pIdx === 0 && sIdx === 0 ? 'eager' : 'lazy')}
                  </div>`,
                )
                .join('')}
            </div>

            <div class="screen-nav-overlay">
              <div class="screen-caption-pill" data-caption-for="${proj.id}">
                <strong>${String(currentIdx + 1).padStart(2, '0')}/${String(proj.screens.length).padStart(2, '0')}</strong>
                &nbsp;·&nbsp;${currentScreen.title[lang]}
              </div>
              <div class="screen-arrows">
                <button class="arrow-chip" type="button" data-prev="${proj.id}" aria-label="Previous screen">‹</button>
                <button class="arrow-chip" type="button" data-next="${proj.id}" aria-label="Next screen">›</button>
              </div>
            </div>

            <div class="thumb-rail" role="tablist" aria-label="${proj.codeName} screens">
              ${proj.screens
                .map(
                  (s, sIdx) => `
                  <button
                    class="thumb-btn ${sIdx === currentIdx ? 'is-active' : ''} ${s.isMobile ? 'is-mobile-thumb' : ''}"
                    type="button"
                    role="tab"
                    aria-selected="${sIdx === currentIdx}"
                    data-select-project="${proj.id}"
                    data-select-idx="${sIdx}"
                    title="${s.title[lang]}"
                  >
                    ${pictureTag(s, s.title[lang], 'lazy')}
                    <span class="thumb-idx mono">${String(sIdx + 1).padStart(2, '0')}</span>
                  </button>`,
                )
                .join('')}
            </div>
          </div>

          <div class="phone-stage">
            <div>
              <div class="phone-3d" data-phone-tilt data-zoom-screen="${proj.id}:${phoneScreen.id}" data-cursor="ZOOM">
                <div class="phone-notch" aria-hidden="true"></div>
                <div class="phone-screen">
                  ${pictureTag(phoneScreen, `${proj.codeName} Mobile UI`, 'lazy')}
                  <div class="phone-glare" aria-hidden="true"></div>
                </div>
              </div>
              <p class="phone-caption mono">${t('projects.phoneHint')}</p>
            </div>
          </div>
        </div>

        <div class="case-details">
          <div class="detail-block">
            <h4>${t('projects.overview')}</h4>
            <p>${proj.overview[lang]}</p>
          </div>
          <div class="detail-block">
            <h4>${t('projects.features')}</h4>
            <ul class="feature-preview-list">
              ${proj.features
                .slice(0, 5)
                .map((f) => `<li>${f[lang]}</li>`)
                .join('')}
            </ul>
          </div>
          <div class="detail-block">
            <h4>${t('projects.tech')}</h4>
            <div class="tech-pill-row">
              ${proj.tech.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
            </div>
          </div>
        </div>
      </article>`;
    })
    .join('');

  bindProjectInteractions(lang);
}

function setProjectSlide(proj: ProjectConfig, newIdx: number, lang: Lang): void {
  const total = proj.screens.length;
  const idx = ((newIdx % total) + total) % total;
  activeScreenIndex.set(proj.id, idx);

  const card = document.querySelector(`[data-project="${proj.id}"]`);
  if (!card) return;

  card.querySelectorAll('.screen-slide').forEach((el, i) => {
    el.classList.toggle('is-active', i === idx);
  });
  card.querySelectorAll('.thumb-btn').forEach((el, i) => {
    el.classList.toggle('is-active', i === idx);
    el.setAttribute('aria-selected', String(i === idx));
  });
  const cap = card.querySelector(`[data-caption-for="${proj.id}"]`);
  if (cap) {
    cap.innerHTML = `<strong>${String(idx + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}</strong>&nbsp;·&nbsp;${proj.screens[idx].title[lang]}`;
  }
}

function bindProjectInteractions(lang: Lang): void {
  // Thumbnail switches
  document.querySelectorAll<HTMLButtonElement>('[data-select-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.selectProject!;
      const idx = Number(btn.dataset.selectIdx!);
      const proj = SITE_CONFIG.projects.find((p) => p.id === pid);
      if (proj) setProjectSlide(proj, idx, lang);
    });
  });

  // Prev / Next arrows
  document.querySelectorAll<HTMLButtonElement>('[data-prev]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const proj = SITE_CONFIG.projects.find((p) => p.id === btn.dataset.prev!);
      if (proj) setProjectSlide(proj, (activeScreenIndex.get(proj.id) ?? 0) - 1, lang);
    });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-next]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const proj = SITE_CONFIG.projects.find((p) => p.id === btn.dataset.next!);
      if (proj) setProjectSlide(proj, (activeScreenIndex.get(proj.id) ?? 0) + 1, lang);
    });
  });

  // Zoom active screen in lightbox
  document.querySelectorAll<HTMLElement>('[data-zoom-project]').forEach((vp) => {
    vp.addEventListener('click', () => {
      const proj = SITE_CONFIG.projects.find((p) => p.id === vp.dataset.zoomProject!);
      if (!proj) return;
      const idx = activeScreenIndex.get(proj.id) ?? 0;
      openLightbox(proj.screens[idx], `${proj.codeName} — ${proj.screens[idx].caption[lang]}`);
    });
  });

  // Zoom phone screen
  document.querySelectorAll<HTMLElement>('[data-zoom-screen]').forEach((phone) => {
    phone.addEventListener('click', () => {
      const [pid, sid] = phone.dataset.zoomScreen!.split(':');
      const proj = SITE_CONFIG.projects.find((p) => p.id === pid);
      const screen = proj?.screens.find((s) => s.id === sid);
      if (proj && screen) {
        openLightbox(screen, `${proj.codeName} — ${screen.caption[lang]}`);
      }
    });
  });

  // 3D Smartphone pointer tilt
  document.querySelectorAll<HTMLElement>('[data-phone-tilt]').forEach((phone) => {
    const parent = phone.closest('.phone-stage') as HTMLElement | null;
    if (!parent) return;
    const isRev = Boolean(phone.closest('.is-reversed'));
    const baseY = isRev ? 12 : -12;

    parent.addEventListener('pointermove', (e) => {
      if (document.documentElement.getAttribute('data-motion') === 'reduced') return;
      const rect = parent.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      phone.style.transform = `rotateY(${baseY + nx * 24}deg) rotateX(${6 - ny * 18}deg)`;
    });
    parent.addEventListener('pointerleave', () => {
      phone.style.transform = `rotateY(${baseY}deg) rotateX(6deg)`;
    });
  });

  // Explore Project Modal buttons
  document.querySelectorAll<HTMLButtonElement>('[data-explore]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const proj = SITE_CONFIG.projects.find((p) => p.id === btn.dataset.explore!);
      if (proj) openProjectModal(proj, lang);
    });
  });
}

export function openProjectModal(proj: ProjectConfig, lang: Lang): void {
  const modal = document.getElementById('project-modal');
  const title = document.getElementById('modal-project-title');
  const kicker = document.getElementById('modal-project-index');
  const content = document.getElementById('modal-content');
  if (!modal || !title || !kicker || !content) return;
  const t = (k: string) => TRANSLATIONS[lang][k] ?? k;

  kicker.textContent = `PROJECT ${proj.index} • ${proj.platform[lang]} • ${proj.mockupLabel[lang]}`;
  title.textContent = `${proj.codeName} — ${proj.fullName[lang]}`;

  content.innerHTML = `
    <div class="modal-grid">
      <div class="modal-section">
        <h3>${t('projects.overview')}</h3>
        <p>${proj.overview[lang]}</p>
      </div>
      <div class="modal-section">
        <h3>${t('projects.tech')}</h3>
        <div class="tech-pill-row">
          ${proj.tech.map((item) => `<span class="tech-pill">${item}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="modal-section">
      <h3>${t('projects.features')}</h3>
      <ul class="modal-features">
        ${proj.features.map((f) => `<li><span>✓</span><div>${f[lang]}</div></li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <h3>${t('projects.gallery')}</h3>
      <div class="modal-gallery">
        ${proj.screens
          .map(
            (s, i) => `
            <button class="modal-gallery-item" type="button" data-modal-zoom="${i}">
              ${pictureTag(s, s.title[lang], 'lazy')}
              <span>${String(i + 1).padStart(2, '0')} · ${s.title[lang]}</span>
            </button>`,
          )
          .join('')}
      </div>
    </div>`;

  content.querySelectorAll<HTMLButtonElement>('[data-modal-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = proj.screens[Number(btn.dataset.modalZoom)];
      if (s) openLightbox(s, `${proj.codeName} — ${s.caption[lang]}`);
    });
  });

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

export function closeProjectModal(): void {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

export function openLightbox(screen: ProjectScreen, captionText: string): void {
  const lb = document.getElementById('lightbox');
  const media = document.getElementById('lightbox-media');
  const caption = document.getElementById('lightbox-caption');
  if (!lb || !media || !caption) return;
  media.innerHTML = pictureTag(screen, captionText, 'eager');
  caption.textContent = captionText;
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
}

export function closeLightbox(): void {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
}

export function bindModalAndLightboxEvents(): void {
  document.getElementById('modal-close-btn')?.addEventListener('click', closeProjectModal);
  document.getElementById('modal-backdrop')?.addEventListener('click', closeProjectModal);
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeProjectModal();
    }
  });
}
