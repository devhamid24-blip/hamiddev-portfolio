/* Subtle dynamic atmospheric background canvas (Deep Petrol / Midnight Plum / Lime / Coral) */

export function initAmbientCanvas(): void {
  const canvas = document.getElementById('ambient-canvas') as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let rafId = 0;
  let pointerX = 0.5;
  let pointerY = 0.35;

  const orbs = [
    { x: 0.18, y: 0.22, r: 0.38, vx: 0.00018, vy: 0.00012, color: 'rgba(17, 74, 86, 0.28)' },
    { x: 0.82, y: 0.18, r: 0.34, vx: -0.00015, vy: 0.00016, color: 'rgba(200, 255, 62, 0.06)' },
    { x: 0.65, y: 0.78, r: 0.42, vx: -0.00012, vy: -0.00014, color: 'rgba(48, 22, 62, 0.38)' },
    { x: 0.25, y: 0.82, r: 0.32, vx: 0.00014, vy: -0.00011, color: 'rgba(226, 91, 61, 0.075)' },
  ];

  function resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas!.width = Math.floor(w * dpr);
    canvas!.height = Math.floor(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function isReduced(): boolean {
    return document.documentElement.getAttribute('data-motion') === 'reduced';
  }

  function draw(): void {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    if (!isReduced()) {
      for (const orb of orbs) {
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < 0.05 || orb.x > 0.95) orb.vx *= -1;
        if (orb.y < 0.05 || orb.y > 0.95) orb.vy *= -1;

        const cx = (orb.x + (pointerX - 0.5) * 0.06) * w;
        const cy = (orb.y + (pointerY - 0.5) * 0.06) * h;
        const radius = orb.r * Math.max(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    (e) => {
      pointerX = e.clientX / Math.max(w, 1);
      pointerY = e.clientY / Math.max(h, 1);
    },
    { passive: true },
  );

  draw();

  window.addEventListener('beforeunload', () => cancelAnimationFrame(rafId));
}
