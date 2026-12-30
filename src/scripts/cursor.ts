/* Custom Magnetic Cursor with Contextual Labels (desktop fine pointer only) */

export function initCustomCursor(): void {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const dot = cursor.querySelector('.cursor-dot') as HTMLElement | null;
  const ring = cursor.querySelector('.cursor-ring') as HTMLElement | null;
  const label = cursor.querySelector('.cursor-label') as HTMLElement | null;
  if (!dot || !ring || !label) return;

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let rx = tx;
  let ry = ty;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (document.documentElement.getAttribute('data-motion') === 'reduced') return;
      tx = e.clientX;
      ty = e.clientY;
      dot.style.left = `${tx}px`;
      dot.style.top = `${ty}px`;
      cursor.classList.add('is-visible');

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button') as HTMLElement | null;
      const customLabel = target?.getAttribute('data-cursor');
      if (customLabel) {
        label.textContent = customLabel;
        cursor.classList.add('is-labeled');
        cursor.classList.remove('is-hover');
      } else if (target) {
        cursor.classList.add('is-hover');
        cursor.classList.remove('is-labeled');
      } else {
        cursor.classList.remove('is-hover', 'is-labeled');
      }
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));

  function loop(): void {
    rx += (tx - rx) * 0.16;
    ry += (ty - ry) * 0.16;
    ring!.style.left = `${rx}px`;
    ring!.style.top = `${ry}px`;
    requestAnimationFrame(loop);
  }
  loop();
}
