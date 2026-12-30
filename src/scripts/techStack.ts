/* Editable / Hideable Tech Stack Manager persisted in localStorage */
import { SITE_CONFIG, type Lang } from '../config/siteConfig';
import { TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'hamiddev_hidden_tools_v1';
let editMode = false;

function loadHiddenTools(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function saveHiddenTools(hidden: Set<string>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...hidden]));
}

export function renderTechStack(lang: Lang): void {
  const mount = document.getElementById('stack-mount');
  const editBtn = document.getElementById('stack-edit-btn');
  const editorBar = document.getElementById('stack-editor-bar');
  const resetBtn = document.getElementById('stack-reset-btn');
  const exportBtn = document.getElementById('stack-export-btn');
  if (!mount || !editBtn || !editorBar) return;

  const t = (k: string) => TRANSLATIONS[lang][k] ?? k;
  const hidden = loadHiddenTools();

  editBtn.textContent = editMode ? t('stack.doneBtn') : t('stack.editBtn');
  editorBar.hidden = !editMode;

  mount.innerHTML = SITE_CONFIG.toolGroups
    .map((group) => {
      const visibleTools = group.tools.filter((tool) => !hidden.has(tool.id));
      const renderedTools = editMode ? group.tools : visibleTools;
      return `
      <div class="stack-group glass-panel reveal-up is-revealed">
        <div class="stack-group-head">
          <div>
            <h3>${group.titleEn}</h3>
            <p>${group.desc[lang]}</p>
          </div>
          <span class="stack-count mono">${visibleTools.length}/${group.tools.length} ${t('stack.visibleSuffix')}</span>
        </div>
        <div class="tool-chips">
          ${renderedTools
            .map((tool) => {
              const isHidden = hidden.has(tool.id);
              if (editMode) {
                return `<button class="tool-chip ${isHidden ? 'is-hidden' : ''}" type="button" data-toggle-tool="${tool.id}">
                  <span>${tool.label}</span>
                  <span class="tool-toggle-mark">${isHidden ? '+' : '×'}</span>
                </button>`;
              }
              return `<span class="tool-chip">${tool.label}</span>`;
            })
            .join('')}
        </div>
      </div>`;
    })
    .join('');

  editBtn.onclick = () => {
    editMode = !editMode;
    renderTechStack(lang);
  };

  if (resetBtn) {
    resetBtn.onclick = () => {
      saveHiddenTools(new Set());
      renderTechStack(lang);
    };
  }

  if (exportBtn) {
    exportBtn.onclick = async () => {
      const payload = JSON.stringify({ hiddenTools: [...loadHiddenTools()] }, null, 2);
      try {
        await navigator.clipboard.writeText(payload);
        exportBtn.textContent = t('stack.copied');
        window.setTimeout(() => {
          exportBtn.textContent = t('stack.exportBtn');
        }, 2000);
      } catch {
        window.prompt('JSON:', payload);
      }
    };
  }

  mount.querySelectorAll<HTMLButtonElement>('[data-toggle-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleTool!;
      const next = loadHiddenTools();
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveHiddenTools(next);
      renderTechStack(lang);
    });
  });
}
