// Genera los SVG del README del perfil (claro/oscuro, escritorio/móvil). Sin dependencias.
// Uso: node scripts/build.mjs   (lee los íconos de scripts/icons/, escribe en assets/)
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ICONS = join(ROOT, 'scripts', 'icons');
const OUT = join(ROOT, 'assets');
mkdirSync(OUT, { recursive: true });

const icon = { globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.9 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.08 16Zm2.95-8H5.08a7.99 7.99 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.03 8ZM12 19.96A14.1 14.1 0 0 1 10.09 16h3.82A14.1 14.1 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4h-3.38Z' };
for (const f of readdirSync(ICONS)) {
  const m = readFileSync(join(ICONS, f), 'utf8').match(/<path d="([^"]+)"/);
  if (m) icon[f.replace('.svg', '')] = m[1];
}

const FONT = `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,system-ui,'Helvetica Neue',Arial,sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace`;

const THEMES = {
  dark: {
    card: '#161b22', border: '#30363d', text: '#e6edf3', muted: '#8b949e', tile: '#21262d',
    accent: '#3fb950', heroA: '#0b2e2a', heroB: '#0d1b3d', heroC: '#1f6feb', dot: '#ffffff',
  },
  light: {
    card: '#f6f8fa', border: '#d0d7de', text: '#1f2328', muted: '#59636e', tile: '#ffffff',
    accent: '#1a7f37', heroA: '#0f4c45', heroB: '#14306b', heroC: '#2f81f7', dot: '#ffffff',
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const CSS = `@media (prefers-reduced-motion:no-preference){.in{animation:in .7s cubic-bezier(.23,1,.32,1) backwards}@keyframes in{from{opacity:.6;transform:translateY(8px)}}.pulse{animation:pulse 2.4s ease-out 1s 6;transform-box:fill-box;transform-origin:center}@keyframes pulse{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(2.6)}}}`;

function svg(w, h, label, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="${FONT}"><title>${esc(label)}</title><style>${CSS}</style>${body}</svg>\n`;
}

function glyph(name, x, y, size, fill) {
  const s = size / 24;
  return `<path transform="translate(${x} ${y}) scale(${s})" d="${icon[name]}" fill="${fill}"/>`;
}

// ---------- Hero ----------
function hero(t, mobile) {
  const W = mobile ? 420 : 846, H = mobile ? 300 : 250;
  const label = 'Garri Figueroa. Ingeniero de software fullstack: Ruby on Rails, React Native, TypeScript y AWS. Software offline-first para operaciones en terreno. Disponible, remoto o híbrido en Santiago.';
  // Malla de puntos: nodos que "sincronizan" (guiño a offline-first)
  let dots = '';
  for (let x = 14; x < W; x += 22) for (let y = 14; y < H; y += 22) {
    const o = (0.05 + 0.10 * (x / W)).toFixed(3);
    dots += `<circle cx="${x}" cy="${y}" r="1.1" fill="${t.dot}" opacity="${o}"/>`;
  }
  const nx = mobile ? 28 : 40;
  const nameSize = mobile ? 40 : 58;
  const nameY = mobile ? 92 : 108;
  const pillW = 300, pillH = 30;
  const pillX = mobile ? nx : W - pillW - 32, pillY = mobile ? 236 : 30;
  const syncX = W - (mobile ? 70 : 150), syncY = mobile ? 70 : 165;
  const body = `
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.heroA}"/><stop offset=".62" stop-color="${t.heroB}"/><stop offset="1" stop-color="${t.heroC}"/></linearGradient>
  <clipPath id="c"><rect width="${W}" height="${H}" rx="14"/></clipPath>
</defs>
<g clip-path="url(#c)">
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  ${dots}
  <g opacity=".55" fill="none" stroke="#7ee2b8" stroke-width="2" stroke-linecap="round">
    <path d="M${syncX - 34} ${syncY} a34 34 0 0 1 58 -24"/><path d="M${syncX + 34} ${syncY} a34 34 0 0 1 -58 24"/>
  </g>
  <path d="M${syncX + 24} ${syncY - 34} l2 10 -10 0z" fill="#7ee2b8" opacity=".55"/>
  <path d="M${syncX - 24} ${syncY + 34} l-2 -10 10 0z" fill="#7ee2b8" opacity=".55"/>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="none" stroke="#ffffff" stroke-opacity=".14"/>
<g class="in">
  <text x="${nx}" y="${nameY}" fill="#ffffff" font-size="${nameSize}" font-weight="800" letter-spacing="-1.5">Garri Figueroa<tspan fill="#7ee2b8">.</tspan></text>
  <text x="${nx + 2}" y="${nameY + (mobile ? 34 : 42)}" fill="#ffffff" font-size="${mobile ? 16 : 19}" font-weight="600">Ingeniero de software fullstack</text>
  <text x="${nx + 2}" y="${nameY + (mobile ? 60 : 70)}" fill="#ffffff" fill-opacity=".82" font-size="${mobile ? 13.5 : 15}">Ruby on Rails · React Native · TypeScript · AWS</text>
  ${mobile
    ? `<text x="${nx + 2}" y="${nameY + 88}" fill="#ffffff" fill-opacity=".66" font-size="13">Software offline-first para operaciones en terreno.</text>
  <text x="${nx + 2}" y="${nameY + 106}" fill="#ffffff" fill-opacity=".66" font-size="13">15+ años · Buin, Región Metropolitana</text>`
    : `<text x="${nx + 2}" y="${nameY + 96}" fill="#ffffff" fill-opacity=".66" font-size="14">Software offline-first para operaciones en terreno · 15+ años · Buin, Región Metropolitana</text>`}
</g>
<g class="in">
  <rect x="${pillX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="15" fill="#000000" fill-opacity=".28" stroke="#ffffff" stroke-opacity=".18"/>
  <circle class="pulse" cx="${pillX + 17}" cy="${pillY + 15}" r="4.5" fill="#3fb950"/>
  <circle cx="${pillX + 17}" cy="${pillY + 15}" r="4.5" fill="#3fb950"/>
  <text x="${pillX + 31}" y="${pillY + 19.5}" fill="#ffffff" font-size="12.5" font-weight="600">Disponible · remoto o híbrido en Santiago</text>
</g>`;
  return svg(W, H, label, body);
}

// ---------- Botón ----------
function button(t, name, title, sub) {
  const W = 236, H = 64;
  const body = `<g class="in">
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="${t.card}" stroke="${t.border}"/>
<rect x="14" y="14" width="36" height="36" rx="9" fill="${t.tile}" stroke="${t.border}"/>
${glyph(name, 22, 22, 20, t.text)}
<text x="62" y="30" fill="${t.text}" font-size="14.5" font-weight="700">${esc(title)}</text>
<text x="62" y="48" fill="${t.muted}" font-size="12">${esc(sub)}</text></g>`;
  return svg(W, H, `${title}. ${sub}`, body);
}

// ---------- Tarjetas ----------
const STACK = [
  ['rubyonrails', 'Rails'], ['ruby', 'Ruby'], ['hotwire', 'Hotwire'], ['react', 'React Native'],
  ['expo', 'Expo'], ['typescript', 'TypeScript'], ['nodedotjs', 'Node.js'], ['php', 'PHP'],
  ['symfony', 'Symfony'], ['go', 'Go'], ['mysql', 'MySQL'], ['postgresql', 'PostgreSQL'],
  ['amazonwebservices', 'AWS'], ['docker', 'Docker'], ['sentry', 'Sentry'], ['claude', 'Claude Code'],
];
const BUILD = [
  ['Offline-first', 'Sincronización y conciliación sin pérdida de datos'],
  ['Plataformas SaaS', 'Rails 8 sobre AWS, de la arquitectura a producción'],
  ['IA aplicada', 'Servidores MCP propios y agentes con revisión humana'],
  ['Sistemas heredados', 'Ingeniería inversa y reescritura sin documentación'],
];

function cards(t, mobile) {
  const W = mobile ? 420 : 846;
  const gap = 12;
  const leftW = mobile ? W : 340, rightW = mobile ? W : W - leftW - gap;
  const buildH = 52 + BUILD.length * 44 + 8;
  const cols = 4;
  const rows = Math.ceil(STACK.length / cols);
  const rowH = mobile ? 70 : 54;
  const stackH = 52 + rows * rowH + 6;
  const rightX = mobile ? 0 : leftW + gap, rightY = mobile ? buildH + gap : 0;
  const H = mobile ? buildH + gap + stackH : Math.max(buildH, stackH);
  const leftH = mobile ? buildH : H, rightH = mobile ? stackH : H;
  const label = 'Lo que construyo: ' + BUILD.map((b) => `${b[0]}, ${b[1]}`).join('. ') + '. Stack: ' + STACK.map((s) => s[1]).join(', ') + '.';

  let left = `<rect x=".5" y=".5" width="${leftW - 1}" height="${leftH - 1}" rx="12" fill="${t.card}" stroke="${t.border}"/>
<circle cx="24" cy="30" r="4" fill="${t.accent}"/><text x="36" y="35" fill="${t.text}" font-size="15" font-weight="700">Lo que construyo</text>`;
  BUILD.forEach(([h, d], i) => {
    const y = 60 + i * 44;
    left += `<rect x="18" y="${y}" width="3" height="32" rx="1.5" fill="${t.accent}" opacity=".8"/>
<text x="32" y="${y + 13}" fill="${t.text}" font-size="13.5" font-weight="700">${esc(h)}</text>
<text x="32" y="${y + 30}" fill="${t.muted}" font-size="12">${esc(d)}</text>`;
  });

  let right = `<rect x=".5" y=".5" width="${rightW - 1}" height="${rightH - 1}" rx="12" fill="${t.card}" stroke="${t.border}"/>
<circle cx="24" cy="30" r="4" fill="${t.accent}"/><text x="36" y="35" fill="${t.text}" font-size="15" font-weight="700">Stack</text>`;
  const cellW = (rightW - 24) / cols;
  STACK.forEach(([n, name], i) => {
    const cx = 12 + (i % cols) * cellW, cy = 52 + Math.floor(i / cols) * rowH;
    if (mobile) {
      const mx = cx + cellW / 2;
      right += `<rect x="${mx - 17}" y="${cy}" width="34" height="34" rx="8" fill="${t.tile}" stroke="${t.border}"/>
${glyph(n, mx - 9, cy + 8, 18, t.text)}
<text x="${mx}" y="${cy + 52}" text-anchor="middle" fill="${t.text}" font-size="11.5">${esc(name)}</text>`;
    } else {
      right += `<rect x="${cx + 6}" y="${cy}" width="34" height="34" rx="8" fill="${t.tile}" stroke="${t.border}"/>
${glyph(n, cx + 14, cy + 8, 18, t.text)}
<text x="${cx + 46}" y="${cy + 21.5}" fill="${t.text}" font-size="12">${esc(name)}</text>`;
    }
  });

  const body = `<g class="in">${left}</g><g transform="translate(${rightX} ${rightY})"><g class="in">${right}</g></g>`;
  return svg(W, H, label, body);
}

for (const [name, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `hero-${name}.svg`), hero(t, false));
  writeFileSync(join(OUT, `hero-m-${name}.svg`), hero(t, true));
  writeFileSync(join(OUT, `cards-${name}.svg`), cards(t, false));
  writeFileSync(join(OUT, `cards-m-${name}.svg`), cards(t, true));
  writeFileSync(join(OUT, `linkedin-${name}.svg`), button(t, 'linkedin', 'LinkedIn', 'Conectemos'));
  writeFileSync(join(OUT, `sitio-${name}.svg`), button(t, 'globe', 'Sitio y CV', 'gfiguero.github.io/vitrina'));
}
console.log('ok');
