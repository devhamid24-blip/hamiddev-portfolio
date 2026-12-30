/* Interactive AI & Digital Innovation Visualizer (all 11 domains with honest status badges) */
import { SITE_CONFIG, type AICapability, type Lang } from '../config/siteConfig';
import { TRANSLATIONS } from '../i18n/translations';
import { iconSVG } from '../icons/icons';

let activeId = SITE_CONFIG.aiCapabilities[0].id;
let activeFilter: 'all' | 'practicing' | 'exploring' = 'all';

function visualizerSVG(type: AICapability['vizType'], isPractice: boolean): string {
  const accent = isPractice ? '#C8FF3E' : '#E25B3D';
  const secondary = '#E8E2D6';

  switch (type) {
    case 'orbit':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <circle cx="140" cy="90" r="68" stroke="rgba(232,226,214,0.14)" stroke-dasharray="4 6"/>
        <circle cx="140" cy="90" r="44" stroke="${accent}" stroke-opacity="0.45" class="svg-flow"/>
        <circle cx="140" cy="90" r="14" fill="${accent}" class="svg-pulse"/>
        <circle cx="208" cy="90" r="6" fill="${secondary}"/>
        <circle cx="96" cy="54" r="5" fill="#E25B3D"/>
        <circle cx="104" cy="134" r="4" fill="${secondary}" opacity="0.7"/>
      </svg>`;
    case 'nodes':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <path d="M52 90L110 48L178 62L228 90L178 128L110 132L52 90Z" stroke="rgba(232,226,214,0.18)"/>
        <path d="M52 90L178 62M110 48L178 128M110 132L228 90" stroke="${accent}" stroke-width="1.5" class="svg-flow"/>
        <circle cx="52" cy="90" r="8" fill="${secondary}"/>
        <circle cx="110" cy="48" r="7" fill="${accent}" class="svg-pulse"/>
        <circle cx="178" cy="62" r="9" fill="${accent}"/>
        <circle cx="228" cy="90" r="8" fill="#E25B3D"/>
        <circle cx="178" cy="128" r="7" fill="${secondary}"/>
        <circle cx="110" cy="132" r="7" fill="${secondary}" opacity="0.8"/>
      </svg>`;
    case 'prompt':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <rect x="34" y="34" width="212" height="112" rx="14" stroke="rgba(232,226,214,0.22)" fill="rgba(7,26,31,0.55)"/>
        <path d="M56 72l14 12-14 12" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="84" y1="84" x2="176" y2="84" stroke="${secondary}" stroke-width="3" stroke-linecap="round"/>
        <line x1="84" y1="106" x2="148" y2="106" stroke="rgba(232,226,214,0.4)" stroke-width="3" stroke-linecap="round"/>
        <rect x="184" y="75" width="8" height="18" rx="2" fill="${accent}" class="svg-pulse"/>
        <circle cx="60" cy="52" r="3" fill="#E25B3D"/><circle cx="72" cy="52" r="3" fill="${accent}"/><circle cx="84" cy="52" r="3" fill="rgba(232,226,214,0.35)"/>
      </svg>`;
    case 'flow':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <rect x="28" y="70" width="52" height="40" rx="10" stroke="${secondary}"/>
        <rect x="114" y="42" width="52" height="40" rx="10" stroke="${accent}" fill="rgba(200,255,62,0.08)"/>
        <rect x="114" y="98" width="52" height="40" rx="10" stroke="#E25B3D"/>
        <rect x="200" y="70" width="52" height="40" rx="10" stroke="${accent}"/>
        <path d="M80 90h16l18-28M96 90l18 28M166 62l18 28h16M166 118l18-28" stroke="${accent}" stroke-width="1.8" class="svg-flow"/>
      </svg>`;
    case 'wave':
    case 'pulse':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <path d="M22 90C54 28 84 152 118 90S182 28 214 90 248 128 260 90" stroke="rgba(232,226,214,0.18)" stroke-width="2"/>
        <path d="M22 90C54 140 84 40 118 90S182 140 214 90 248 64 260 90" stroke="${accent}" stroke-width="2.4" class="svg-flow"/>
        <circle cx="118" cy="90" r="6" fill="${accent}" class="svg-pulse"/>
        <circle cx="214" cy="90" r="5" fill="#E25B3D"/>
      </svg>`;
    case 'frames':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <rect x="38" y="42" width="120" height="90" rx="12" stroke="rgba(232,226,214,0.22)"/>
        <rect x="76" y="54" width="120" height="90" rx="12" stroke="rgba(232,226,214,0.34)" fill="rgba(7,26,31,0.5)"/>
        <rect x="114" y="40" width="126" height="92" rx="12" stroke="${accent}" fill="rgba(12,37,44,0.75)"/>
        <polygon points="168,70 168,102 194,86" fill="${accent}" class="svg-pulse"/>
      </svg>`;
    case 'aperture':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <circle cx="140" cy="90" r="56" stroke="${secondary}" stroke-opacity="0.3"/>
        <circle cx="140" cy="90" r="42" stroke="${accent}" stroke-width="1.6" stroke-dasharray="10 6"/>
        <polygon points="140,56 170,108 110,108" stroke="${accent}" fill="rgba(200,255,62,0.08)" class="svg-pulse"/>
        <circle cx="140" cy="90" r="6" fill="#E25B3D"/>
      </svg>`;
    case 'sync':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <path d="M190 70A54 54 0 0 0 94 58" stroke="${accent}" stroke-width="3" stroke-linecap="round" class="svg-flow"/>
        <path d="M90 110A54 54 0 0 0 186 122" stroke="#E25B3D" stroke-width="3" stroke-linecap="round" class="svg-flow"/>
        <circle cx="140" cy="90" r="18" stroke="${secondary}" fill="rgba(232,226,214,0.06)"/>
        <circle cx="140" cy="90" r="6" fill="${accent}" class="svg-pulse"/>
      </svg>`;
    case 'compass':
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <circle cx="140" cy="90" r="58" stroke="rgba(232,226,214,0.2)"/>
        <circle cx="140" cy="90" r="42" stroke="${accent}" stroke-opacity="0.4" stroke-dasharray="3 5"/>
        <polygon points="140,46 154,90 140,134 126,90" stroke="${secondary}" fill="rgba(232,226,214,0.08)"/>
        <polygon points="140,46 154,90 140,90" fill="${accent}" class="svg-pulse"/>
        <circle cx="140" cy="90" r="5" fill="#E25B3D"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 280 180" width="280" height="180" fill="none">
        <rect x="66" y="34" width="66" height="50" rx="10" stroke="rgba(232,226,214,0.26)"/>
        <rect x="148" y="34" width="66" height="50" rx="10" stroke="${accent}" fill="rgba(200,255,62,0.09)"/>
        <rect x="66" y="96" width="66" height="50" rx="10" stroke="#E25B3D"/>
        <rect x="148" y="96" width="66" height="50" rx="10" stroke="rgba(232,226,214,0.26)"/>
        <circle cx="140" cy="90" r="10" fill="${accent}" class="svg-pulse"/>
      </svg>`;
  }
}

function updateStage(item: AICapability, lang: Lang): void {
  const t = (k: string) => TRANSLATIONS[lang][k] ?? k;
  const idx = document.getElementById('ai-stage-index');
  const status = document.getElementById('ai-stage-status');
  const viz = document.getElementById('ai-visualizer-slot');
  const title = document.getElementById('ai-stage-title');
  const desc = document.getElementById('ai-stage-desc');
  const note = document.getElementById('ai-stage-note');

  if (!idx || !status || !viz || !title || !desc || !note) return;

  const isPractice = item.status === 'practicing';
  idx.textContent = `AI / ${item.index}`;
  status.className = `status-tag ${isPractice ? 'status-practice' : 'status-explore'}`;
  status.textContent = isPractice ? t('ai.badgePractice') : t('ai.badgeExplore');
  viz.innerHTML = visualizerSVG(item.vizType, isPractice);
  title.textContent = lang === 'ar' ? item.titleAr : item.titleEn;
  desc.textContent = item.desc[lang];
  note.textContent = item.note[lang];
}

export function renderAISection(lang: Lang): void {
  const mount = document.getElementById('ai-list-mount');
  if (!mount) return;
  const t = (k: string) => TRANSLATIONS[lang][k] ?? k;

  const filtered =
    activeFilter === 'all'
      ? SITE_CONFIG.aiCapabilities
      : SITE_CONFIG.aiCapabilities.filter((c) => c.status === activeFilter);

  if (!filtered.some((c) => c.id === activeId)) {
    activeId = filtered[0]?.id ?? SITE_CONFIG.aiCapabilities[0].id;
  }

  mount.innerHTML = filtered
    .map((item) => {
      const isPractice = item.status === 'practicing';
      return `
      <button class="ai-row ${item.id === activeId ? 'is-active' : ''}" type="button" data-ai-id="${item.id}">
        <span class="ai-row-icon">${iconSVG(item.icon, 17)}</span>
        <span class="ai-row-title">
          <strong>${lang === 'ar' ? item.titleAr : item.titleEn}</strong>
          <span>${lang === 'ar' ? item.titleEn : item.index}</span>
        </span>
        <span class="status-tag ${isPractice ? 'status-practice' : 'status-explore'}">
          ${isPractice ? t('ai.badgePractice') : t('ai.badgeExplore')}
        </span>
      </button>`;
    })
    .join('');

  const current = SITE_CONFIG.aiCapabilities.find((c) => c.id === activeId) ?? SITE_CONFIG.aiCapabilities[0];
  updateStage(current, lang);

  mount.querySelectorAll<HTMLButtonElement>('[data-ai-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeId = btn.dataset.aiId!;
      mount.querySelectorAll('.ai-row').forEach((r) => r.classList.remove('is-active'));
      btn.classList.add('is-active');
      const next = SITE_CONFIG.aiCapabilities.find((c) => c.id === activeId);
      if (next) updateStage(next, lang);
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-ai-filter]').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.aiFilter === activeFilter);
    chip.onclick = () => {
      activeFilter = chip.dataset.aiFilter as typeof activeFilter;
      renderAISection(lang);
    };
  });
}
