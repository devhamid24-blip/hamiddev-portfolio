/* Exclusive HAMIDDEV Logo Mark & Custom Geometric SVG Icon System */

export function logoMarkSVG(animated = false): string {
  return `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M10 17L24 9V55L10 47V17Z" fill="#C8FF3E" class="${animated ? 'pop-fill' : ''}"/>
    <path d="M29 18L54 9V40L29 55V18Z" stroke="#E8E2D6" stroke-width="3.6" stroke-linejoin="round" class="${animated ? 'draw-stroke' : ''}"/>
    <circle cx="41.5" cy="29" r="5" fill="#E25B3D" class="${animated ? 'pop-fill' : ''}"/>
    <path d="M24 31H29" stroke="#E8E2D6" stroke-width="3.2" stroke-linecap="round"/>
  </svg>`;
}

const ICONS: Record<string, string> = {
  spark: `<path d="M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`,
  code: `<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  terminal: `<path d="M4 7l5 5-5 5M11 17h9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  layers: `<path d="M12 4l8 4.5-8 4.5-8-4.5L12 4zM4 13l8 4.5 8-4.5M4 17l8 4.5 8-4.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  cube: `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  pulse: `<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  wave: `<path d="M3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
  film: `<rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" stroke-width="1.5"/><path d="M10 9.5l5 2.5-5 2.5v-5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  aperture: `<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.5"/><path d="M12 3.5l3 5.2M19.4 7.8l-6 0M19.4 16.2l-3-5.2M12 20.5l-3-5.2M4.6 16.2h6M4.6 7.8l3 5.2" stroke="currentColor" stroke-width="1.35"/>`,
  sync: `<path d="M19 8a7.5 7.5 0 0 0-12.7-2.2L4 8m0 0V4m0 4h4M5 16a7.5 7.5 0 0 0 12.7 2.2L20 16m0 0v4m0-4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  compass: `<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.5"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  info: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 10.5v5.5M12 7.5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
};

export function iconSVG(name: string, size = 18): string {
  const path = ICONS[name] || ICONS.spark;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${path}</svg>`;
}
