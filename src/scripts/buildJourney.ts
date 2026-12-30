/* Interactive HOW I BUILD 7-stage visual motion journey */
import { SITE_CONFIG, type BuildStep, type Lang } from '../config/siteConfig';
import { iconSVG } from '../icons/icons';

let activeStepIdx = 0;

function stepDiagramSVG(stepIdx: number): string {
  const nodes = 7;
  const startX = 28;
  const gap = 36;
  const points = Array.from({ length: nodes }, (_, i) => {
    const x = startX + i * gap;
    const y = i % 2 === 0 ? 112 : 68;
    return { x, y, i };
  });
  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const activePts = points.slice(0, stepIdx + 1).map((p) => `${p.x},${p.y}`).join(' ');

  return `
  <svg viewBox="0 0 280 180" width="280" height="180" fill="none">
    <polyline points="${polyline}" stroke="rgba(232,226,214,0.16)" stroke-width="2" stroke-dasharray="5 5"/>
    <polyline points="${activePts}" stroke="#C8FF3E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${points
      .map((p) => {
        const isCurrent = p.i === stepIdx;
        const isDone = p.i < stepIdx;
        return `
        <circle cx="${p.x}" cy="${p.y}" r="${isCurrent ? 14 : 7}" fill="${isCurrent ? 'rgba(200,255,62,0.18)' : isDone ? '#C8FF3E' : '#071A1F'}" stroke="${isCurrent || isDone ? '#C8FF3E' : 'rgba(232,226,214,0.3)'}" stroke-width="2" class="${isCurrent ? 'svg-pulse' : ''}"/>
        ${isCurrent ? `<circle cx="${p.x}" cy="${p.y}" r="5" fill="#E25B3D"/>` : ''}
        <text x="${p.x}" y="${p.y + (p.i % 2 === 0 ? 28 : -18)}" text-anchor="middle" fill="${isCurrent ? '#C8FF3E' : '#9C968B'}" font-family="JetBrains Mono, monospace" font-size="9">0${p.i + 1}</text>`;
      })
      .join('')}
  </svg>`;
}

function updateProcessVisual(step: BuildStep, idx: number, lang: Lang): void {
  const code = document.getElementById('process-step-code');
  const en = document.getElementById('process-step-en');
  const slot = document.getElementById('process-svg-slot');
  const title = document.getElementById('process-active-title');
  const desc = document.getElementById('process-active-desc');
  const fill = document.getElementById('timeline-fill');

  if (code) code.textContent = `${step.code} / 07`;
  if (en) en.textContent = step.en;
  if (slot) slot.innerHTML = stepDiagramSVG(idx);
  if (title) title.textContent = `${step.code} — ${step.title[lang]}`;
  if (desc) desc.textContent = step.detail[lang];
  if (fill) fill.style.height = `${Math.round(((idx + 1) / SITE_CONFIG.buildSteps.length) * 100)}%`;
}

export function renderBuildJourney(lang: Lang): void {
  const mount = document.getElementById('process-steps-mount');
  if (!mount) return;

  mount.innerHTML = SITE_CONFIG.buildSteps
    .map(
      (step, idx) => `
      <button class="process-step ${idx === activeStepIdx ? 'is-active' : ''}" type="button" data-step-idx="${idx}">
        <div class="step-row-head">
          <span class="step-code">${step.code} — ${step.en}</span>
          <span style="color:var(--lime-500);">${iconSVG(step.icon, 16)}</span>
        </div>
        <div class="step-title">${step.title[lang]}</div>
        <p class="step-desc">${step.desc[lang]}</p>
      </button>`,
    )
    .join('');

  updateProcessVisual(SITE_CONFIG.buildSteps[activeStepIdx], activeStepIdx, lang);

  mount.querySelectorAll<HTMLButtonElement>('[data-step-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStepIdx = Number(btn.dataset.stepIdx);
      mount.querySelectorAll('.process-step').forEach((el, i) => {
        el.classList.toggle('is-active', i === activeStepIdx);
      });
      updateProcessVisual(SITE_CONFIG.buildSteps[activeStepIdx], activeStepIdx, lang);
    });
  });
}
