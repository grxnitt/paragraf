// Рисунки «Трёх дверей»: двери, коридор, персонажи, комнаты учёбы и отдыха.

export const DEFS = `<svg class="dz-defs" width="0" height="0" aria-hidden="true"><defs>
<linearGradient id="g-hi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0f1b" stop-opacity=".16"/></linearGradient>
<linearGradient id="g-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a0f1b" stop-opacity=".2"/><stop offset=".1" stop-color="#2a0f1b" stop-opacity="0"/><stop offset=".85" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient>
<linearGradient id="g-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7b2"/><stop offset=".45" stop-color="#dcae58"/><stop offset="1" stop-color="#a5762c"/></linearGradient>
<linearGradient id="g-glass" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff8e2"/><stop offset=".6" stop-color="#ffe3a6"/><stop offset="1" stop-color="#f6c77c"/></linearGradient>
<linearGradient id="g-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="g-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f1b" stop-opacity="0"/><stop offset="1" stop-color="#2a0f1b" stop-opacity=".45"/></linearGradient>
<radialGradient id="g-glow"><stop offset="0" stop-color="#fff3c9" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe6a8" stop-opacity=".45"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient>
<radialGradient id="g-sun"><stop offset="0" stop-color="#fffdf4"/><stop offset=".5" stop-color="#ffeec2"/><stop offset="1" stop-color="#f9cf8c"/></radialGradient>
</defs></svg>`;

const petals = (r = 5) => Array.from({ length: r }, (_, i) => (360 / r) * i);
export const flower = (x, y, k, fill = '#e9aabd', heart = '#9b3f5e', extra = '') => `<g transform="translate(${x} ${y}) scale(${k})" ${extra}>${petals()
  .map((r) => `<ellipse rx="34" ry="70" cy="-58" transform="rotate(${r})" fill="${fill}"/>`).join('')}<circle r="28" fill="${heart}"/></g>`;

// ───────── двери ─────────
// полотно 200 × 436, коробка 240 × 460

const panel = (x, y, w, h, r = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#2a0f1b" opacity=".2"/>
  <rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${r}" fill="var(--c)"/>
  <rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="${r}" fill="url(#g-hi)"/>
  <rect x="${x + 11}" y="${y + 11}" width="${w - 22}" height="${h - 22}" rx="${r - 1}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.6"/>`;
const HANDLE = `<g class="d-lock"><rect x="166" y="208" width="18" height="64" rx="9" fill="url(#g-brass)"/><rect x="168" y="210" width="6" height="58" rx="3" fill="#fff" opacity=".3"/>
  <circle cx="175" cy="252" r="3.6" fill="#4b2333"/><path d="M173.4 252h3.2l1.8 9.5h-6.8z" fill="#4b2333"/></g>
  <g class="d-handle"><rect x="137" y="218.500" width="42" height="9" rx="4.500" fill="url(#g-brass)"/><rect x="140" y="220" width="30" height="2.500" rx="1.200" fill="#fff" opacity=".5"/><circle cx="175" cy="223" r="8" fill="url(#g-brass)"/><circle cx="173" cy="220.500" r="2.600" fill="#fff" opacity=".6"/></g>`;
const hinge = (y) => `<rect x="-3" y="${y}" width="7" height="30" rx="2.500" fill="url(#g-brass)"/><path d="M-3 ${y + 10}h7M-3 ${y + 20}h7" stroke="#8a5f22" stroke-width="1"/>`;

const DESIGNS = {
  classic: () => panel(24, 24, 70, 150) + panel(106, 24, 70, 150) + panel(24, 292, 70, 118) + panel(106, 292, 70, 118) + panel(24, 188, 130, 90),
  arch: () => `<path d="M24 128a76 76 0 0 1 152 0v14H24z" fill="#2a0f1b" opacity=".22"/><path d="M29 128a71 71 0 0 1 142 0v9H29z" fill="url(#g-glass)"/>
    <path d="M29 128a71 71 0 0 1 142 0" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
    <g fill="none" stroke="var(--c)" stroke-width="6"><path d="M100 137V57M100 137L45 84M100 137L155 84"/><path d="M68 137a32 32 0 0 1 64 0"/></g><path d="M78 137a22 22 0 0 1 44 0z" fill="var(--c)"/>
    ${panel(24, 158, 130, 24, 4)}${panel(24, 290, 70, 122)}${panel(106, 290, 70, 122)}${panel(24, 196, 130, 80)}`,
  porthole: () => `<g stroke="#2a0f1b" stroke-opacity=".2" stroke-width="2.500">${[56, 112, 168, 224, 280, 336, 392].map((y) => `<path d="M0 ${y}h200"/>`).join('')}</g>
    <g stroke="#fff" stroke-opacity=".22" stroke-width="1.500">${[58, 114, 170, 226, 282, 338, 394].map((y) => `<path d="M0 ${y}h200"/>`).join('')}</g>
    <circle cx="100" cy="116" r="58" fill="#2a0f1b" opacity=".2"/><circle cx="100" cy="113" r="56" fill="url(#g-brass)"/><circle cx="100" cy="113" r="43" fill="#7a5320"/><circle cx="100" cy="113" r="41" fill="url(#g-glass)"/>
    <path d="M72 96a34 34 0 0 1 32-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    ${petals(8).map((a) => `<circle cx="${100 + 49.5 * Math.cos((a * Math.PI) / 180)}" cy="${113 + 49.5 * Math.sin((a * Math.PI) / 180)}" r="3" fill="#8a5f22"/>`).join('')}
    <rect x="24" y="352" width="152" height="58" rx="5" fill="url(#g-brass)"/><rect x="29" y="357" width="142" height="48" rx="3" fill="none" stroke="#8a5f22" stroke-opacity=".5" stroke-width="1.500"/>`,
  panes: () => `<rect x="24" y="24" width="152" height="164" rx="5" fill="#2a0f1b" opacity=".22"/><rect x="28" y="28" width="144" height="156" rx="3" fill="url(#g-glass)"/>
    <path d="M28 150L132 28h26L28 180z" fill="#fff" opacity=".35"/>
    <g stroke="var(--c)" stroke-width="8"><path d="M76 26v160M124 26v160M26 80h148M26 132h148"/></g><g stroke="#fff" stroke-opacity=".3" stroke-width="1.200"><path d="M73 28v156M121 28v156M28 77h144M28 129h144"/></g>
    ${panel(24, 292, 152, 118)}${panel(24, 200, 130, 80)}`,
  planks: () => `<g stroke="#2a0f1b" stroke-opacity=".26" stroke-width="2.500">${[40, 80, 120, 160].map((x) => `<path d="M${x} 0v436"/>`).join('')}</g>
    <g stroke="#fff" stroke-opacity=".16" stroke-width="1.500">${[42, 82, 122, 162].map((x) => `<path d="M${x} 0v436"/>`).join('')}</g>
    <g stroke="#2a0f1b" stroke-opacity=".12" stroke-width="1.500" fill="none"><path d="M18 60q6 40 0 90M60 220q-7 50 2 100M100 300q8 40 0 90M140 30q-6 40 2 80M20 330q5 30 0 60M180 120q-6 40 0 70"/></g>
    <path d="M100 152C62 124 60 92 80 84c12-4 18 6 20 13 2-7 8-17 20-13 20 8 18 40-20 68z" fill="#2a0f1b" opacity=".25"/><path d="M100 148C65 122 64 95 82 88c10-3 16 6 18 13 2-7 8-16 18-13 18 7 17 34-18 60z" fill="url(#g-glass)"/>
    ${[46, 356].map((y) => `<path d="M0 ${y}h104q12 0 18 9-6 9-18 9H0z" fill="#4b2f3b"/><path d="M0 ${y + 2}h104" stroke="#fff" stroke-opacity=".2" stroke-width="1.500"/>${[16, 50, 84].map((x) => `<circle cx="${x}" cy="${y + 9}" r="3.200" fill="#8c7280"/>`).join('')}`).join('')}`,
  bloom: () => `${panel(22, 22, 156, 170, 8)}${panel(22, 288, 156, 126, 8)}${panel(22, 204, 132, 72, 6)}
    <g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.400" stroke-linecap="round"><path d="M100 176C70 172 48 150 50 118M100 176c30-4 52-26 50-58M50 118c-10-2-14-14-6-20M150 118c10-2 14-14 6-20M100 176v-34"/></g>
    <g fill="#fff" opacity=".6"><path d="M62 152q-16 0-20-12 16-2 20 12zM138 152q16 0 20-12-16-2-20 12z"/></g>${flower(100, 98, 0.36, '#fff3f6', '#dcae58')}
    ${flower(100, 351, 0.24, '#ffffff', '#dcae58', 'opacity=".75"')}`,
  diamond: () => `<g><path d="M100 40l62 84-62 84-62-84z" fill="#2a0f1b" opacity=".2"/><path d="M100 46l57 78-57 78-57-78z" fill="var(--c)"/><path d="M100 46l57 78-57 78-57-78z" fill="url(#g-hi)"/><path d="M100 72l38 52-38 52-38-52z" fill="url(#g-glass)"/><path d="M100 72v104M62 124h76" stroke="var(--c)" stroke-width="5"/></g>
    <rect x="12" y="12" width="176" height="412" rx="6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>${panel(24, 292, 152, 118)}${panel(24, 220, 130, 60)}`,
};
export const LOOKS = [
  ['#b34b6e', 'classic', 'r'], ['#6f9c86', 'arch', 'g'], ['#6b93b6', 'porthole', 'b'], ['#d98a5f', 'panes', 'o'],
  ['#8a5468', 'planks', 'p'], ['#e08aa3', 'bloom', 'r'], ['#4f7f86', 'diamond', 'g'], ['#d5a13f', 'classic', 'o'], ['#c4675a', 'bloom', 'r'],
];
// три двери рядом всегда разного рисунка и цвета
export function pickLooks() {
  const seen = new Set();
  return LOOKS.map((l, i) => [Math.random(), i, l]).sort((a, b) => a[0] - b[0])
    .filter(([, , [, art, tone]]) => !seen.has(art) && !seen.has(tone) && seen.add(art) && seen.add(tone)).map(([, i]) => i).slice(0, 3);
}
export const leafSvg = (look, back = false) => `<svg viewBox="0 0 200 436" aria-hidden="true"><rect width="200" height="436" rx="2" fill="var(--c)"/>${DESIGNS[LOOKS[look][1]]()}<rect width="200" height="436" rx="2" fill="url(#g-side)"/>${back ? '<rect width="200" height="436" fill="#2a0f1b" opacity=".28"/>' : HANDLE + hinge(48) + hinge(358)}</svg>`;

const frameSvg = (n) => `<svg class="d-frame" viewBox="0 0 240 460" aria-hidden="true">
  <path fill-rule="evenodd" d="M1 2h238v458H1zM20 24v436h200V24z" fill="#fffafb"/>
  <path d="M8 460V11h224v449" fill="none" stroke="#efd0da" stroke-width="2.500"/><path d="M15 460V18.500h210V460" fill="none" stroke="#e5bfcb" stroke-width="1.600"/>
  <path d="M20 460V24h200v436" fill="none" stroke="#7a3d55" stroke-opacity=".45" stroke-width="1.600"/>
  <rect x="-4" y="433" width="25" height="27" rx="2" fill="#fff" stroke="#efd0da" stroke-width="1.500"/><rect x="219" y="433" width="25" height="27" rx="2" fill="#fff" stroke="#efd0da" stroke-width="1.500"/>
  <path d="M-6 6h252l-7 9H1z" fill="#e8c3cf"/><rect x="-10" y="-7" width="260" height="14" rx="4" fill="#fffafb"/><path d="M-6 3h252" stroke="#efd0da" stroke-width="2"/>
  <g class="d-plaque"><ellipse cx="120" cy="1" rx="27" ry="19" fill="url(#g-brass)"/><ellipse cx="120" cy="1" rx="22.500" ry="14.500" fill="#fffafb"/><text x="120" y="7.500" text-anchor="middle" font-size="18" font-weight="700" fill="#9b3f5e">§${n}</text></g></svg>`;

// Дверь целиком. Размер задаёт --w, внутри всё в долях ширины
export const doorHtml = (look, n, room = '') => `<div class="d" style="--c:${LOOKS[look][0]}">
  <div class="d-room">${room}</div>
  <div class="d-hinge"><div class="d-leaf"><div class="d-face">${leafSvg(look)}</div><div class="d-face d-back">${leafSvg(look, true)}</div></div></div>
  ${frameSvg(n)}</div>`;

// ───────── коридор ─────────

// head: где кончается заголовок. Лампы висят под ним, поэтому на низком экране
// пол опускается, шнуры короче, а если всё равно тесно, двери чуть меньше
export function hallGeo(W, H, head = 0) {
  const phone = W < 700;
  let gap = phone ? Math.max(9, W * 0.036) : 62;
  let dw = Math.round(phone ? (W - 34 - gap * 2) / 3 : Math.min(205, (H * 0.47) / 1.917));
  let floor = Math.round(phone ? Math.min(H * 0.635, H - 250) : H * 0.735);
  const need = head + dw * 1.917 * 1.62;
  floor = Math.round(Math.max(floor, Math.min(need, phone ? H - 206 : H * 0.77)));
  const fit = Math.min(1, Math.max(0.68, (floor - head) / (dw * 1.917 * 1.41)));
  gap += dw * (1 - fit) * 0.7;
  dw = Math.round(dw * fit);
  const dh = dw * 1.917;
  const rail = floor - dh * Math.min(1.62, Math.max(1.41, (floor - head) / dh));
  const xs = [-1, 0, 1].map((i) => W / 2 + i * (dw + gap) - dw / 2);
  const low = H < 700;
  const bottom = low ? 204 : 236;
  const bw = Math.round(Math.min(W * 0.75, (H - bottom - (low ? 34 : 60)) / 1.917, 340));
  return { W, H, phone, gap, dw, dh, floor, rail, xs, bw, bh: bw * 1.917, bx: (W - bw) / 2, by: H - bottom - bw * 1.917, k: bw / dw, eye: dh * 0.6, deep: dh * 3 };
}
// точка пола: x по ширине, z от стены к зрителю
const project = (g) => (x, z) => {
  const s = g.deep / (g.deep - z);
  return `${(g.W / 2 + (x - g.W / 2) * s).toFixed(1)} ${(g.floor + g.eye * (s - 1)).toFixed(1)}`;
};
export const quad = (g, x0, x1, z0, z1) => { const p = project(g); return `M${p(x0, z0)}L${p(x1, z0)}L${p(x1, z1)}L${p(x0, z1)}z`; };

export function hallSvg(g) {
  const { W, H, floor, rail, dw, dh, xs, gap } = g;
  const M = Math.round(W * 0.25);
  const sMax = (H + 40 - floor + g.eye) / g.eye;
  const zMax = g.deep * (1 - 1 / sMax);
  const tx = dw * 0.52;
  const tz = dw * 0.62;
  let tiles = '';
  const cols = Math.ceil((W / 2 + M) / tx) + 1;
  for (let r = 0; r * tz < zMax; r++) {
    for (let c = -cols; c < cols; c++) {
      if ((r + c) % 2 === 0) continue;
      tiles += quad(g, W / 2 + c * tx, W / 2 + (c + 1) * tx, r * tz, Math.min((r + 1) * tz, zMax));
    }
  }
  const lampY = rail + (floor - dh * 1.3 - rail) * 0.64;
  const u = dw / 100;
  const pw = dw * 0.62;
  return `<svg class="hall-svg" viewBox="${-M} -30 ${W + 2 * M} ${H + 60}" style="left:${-M}px;width:${W + 2 * M}px;height:${H + 60}px" aria-hidden="true">
    <defs>
      <pattern id="h-paper" width="${pw}" height="${pw * 1.3}" patternUnits="userSpaceOnUse" x="${W / 2 - pw / 4}">
        <rect width="${pw / 2}" height="${pw * 1.3}" fill="#fff" opacity=".3"/>
        ${flower(pw / 4, pw * 0.32, pw / 1500, '#eeb9c8', '#d88aa3', 'opacity=".75"')}${flower(pw * 0.75, pw * 0.97, pw / 1500, '#fff', '#eeb9c8', 'opacity=".7"')}
        <g transform="translate(${pw / 4} ${pw * 0.46}) scale(${pw / 100})" opacity=".7"><path d="M0 0v34" stroke="#eeb9c8" stroke-width="2.400" stroke-linecap="round"/><path d="M0 18Q2 5 15 4 14 17 0 18zM0 28Q-2 15-15 14-14 27 0 28z" fill="#eeb9c8"/></g>
      </pattern>
      <linearGradient id="h-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe3ea"/><stop offset="1" stop-color="#f3c8d4"/></linearGradient>
      <linearGradient id="h-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9748b"/><stop offset=".3" stop-color="#b9748b" stop-opacity=".2"/><stop offset="1" stop-color="#7a3d55" stop-opacity=".18"/></linearGradient>
      <linearGradient id="h-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c9" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient>
    </defs>
    <rect x="${-M}" y="-30" width="${W + 2 * M}" height="${floor + 30}" fill="url(#h-wall)"/><rect x="${-M}" y="${rail}" width="${W + 2 * M}" height="${floor - rail}" fill="url(#h-paper)"/>
    <rect x="${-M}" y="${rail + 7 * u}" width="${W + 2 * M}" height="${5 * u}" fill="#7a3d55" opacity=".09"/><rect x="${-M}" y="${rail}" width="${W + 2 * M}" height="${8 * u}" fill="#fffafb"/><path d="M${-M} ${rail + 5 * u}h${W + 2 * M}" stroke="#efd0da" stroke-width="${1.4 * u}"/>
    <rect x="${-M}" y="${floor - 17 * u}" width="${W + 2 * M}" height="${17 * u}" fill="#fffafb"/><path d="M${-M} ${floor - 12.500 * u}h${W + 2 * M}" stroke="#efd0da" stroke-width="${1.4 * u}"/>
    <rect x="${-M}" y="${floor}" width="${W + 2 * M}" height="${H - floor + 40}" fill="#fff5f6"/><path d="${tiles}" fill="#e3a3b6"/>
    <rect x="${-M}" y="${floor}" width="${W + 2 * M}" height="${H - floor + 40}" fill="url(#h-floor)"/>
    ${xs.map((x, i) => `<g class="h-spot" data-i="${i}">
      <path class="h-spill" d="${quad(g, x + dw * 0.08, x + dw * 0.92, 0, dw * 3.4)}" fill="url(#g-fade)" opacity="0"/>
      <path d="${quad(g, x + dw * 0.08, x + dw * 0.92, dw * 0.14, dw * 0.62)}" fill="#9b3f5e"/><path d="${quad(g, x + dw * 0.14, x + dw * 0.86, dw * 0.2, dw * 0.56)}" fill="none" stroke="#f3cdd8" stroke-width="${1.6 * u}"/>
      <path d="M${x - gap * 0.3} ${floor}q${dw / 2 + gap * 0.3} ${9 * u} ${dw + gap * 0.6} 0z" fill="#4b2333" opacity=".16"/>
      <g class="h-lamp"><path class="h-cone" d="M${x + dw / 2 - 12 * u} ${lampY + 20 * u}L${x - dw * 0.16} ${floor}H${x + dw * 1.16}L${x + dw / 2 + 12 * u} ${lampY + 20 * u}z" fill="url(#h-cone)" opacity="0"/>
        <circle class="h-glow" cx="${x + dw / 2}" cy="${lampY + 16 * u}" r="${46 * u}" fill="url(#g-glow)" opacity="0"/>
        <g transform="translate(${x + dw / 2} ${lampY}) scale(${u})"><path d="M0 ${(rail - lampY) / u + 5}V-8" stroke="#a5762c" stroke-width="1.800"/><circle cy="${(rail - lampY) / u + 4}" r="3.400" fill="url(#g-brass)"/><circle cy="-6" r="4" fill="url(#g-brass)"/>
          <path d="M-5 -4h10c1 9 12 12 14 24-4 4-7 0-9.500 0S4 24 0 24s-7-4-9.500-4-5.500 4-9.500 0C-17 8-6 5-5-4z" fill="#f3b6c6"/><path d="M-2 -3c0 10-9 14-11 23M2-3c0 10 9 14 11 23" fill="none" stroke="#d57f99" stroke-width="1.300" opacity=".8"/>
          <circle class="h-bulb" cy="23" r="4.600" fill="#e8cfae"/></g></g></g>`).join('')}
  </svg>`;
}

// ───────── персонажи ─────────

const INK = '#4b2333';
const eye = (x, y) => `<g class="p-eye"><ellipse cx="${x}" cy="${y}" rx="7.600" ry="8.600" fill="#ffd766"/><g class="p-pupil"><ellipse cx="${x}" cy="${y}" rx="3.500" ry="7" fill="#2a0f1b"/><circle cx="${x + 1.800}" cy="${y - 3.600}" r="1.900" fill="#fff"/></g></g>`;
const catHead = (hat = '') => `<g class="p-head">
  <path d="M28 42C22 28 22 12 25 5c1.500-3 5-2 7 0l17 14z" fill="${INK}"/><path d="M92 42c6-14 6-30 3-37-1.500-3-5-2-7 0L71 19z" fill="${INK}"/><path d="M31 31c-3-8-3-15-2-19l12 11z" fill="#e9aabd"/><path d="M89 31c3-8 3-15 2-19L79 23z" fill="#e9aabd"/>
  <path d="M60 14c24 0 37 14 37 32S82 77 60 77 23 64 23 46s13-32 37-32z" fill="${INK}"/>
  <path d="M60 53c13 0 20 6 20 13 0 8-9 11.500-20 11.500S40 74 40 66c0-7 7-13 20-13z" fill="#fff6f8"/>
  ${eye(44, 45)}${eye(76, 45)}<path d="M55.500 57.500c1-2 8-2 9 0 .8 2-3 5-4.500 5s-5.300-3-4.500-5z" fill="#d96c8a"/><path class="p-mouth" d="M60 62.500c0 5-6 6.500-9 3.500M60 62.500c0 5 6 6.500 9 3.500" fill="none" stroke="${INK}" stroke-width="1.900" stroke-linecap="round"/>
  <path d="M34 60l-19-4M34 65l-18 3M86 60l19-4M86 65l18 3" stroke="#c98ba0" stroke-width="1.300" stroke-linecap="round"/><ellipse cx="33" cy="58" rx="5" ry="3" fill="#d96c8a" opacity=".5"/><ellipse cx="87" cy="58" rx="5" ry="3" fill="#d96c8a" opacity=".5"/>${hat}</g>`;
// кот сидит, 120 × 160
export const cat = ({ hat = '', front = '' } = {}) => `<g class="p-cat"><path class="p-tail" d="M86 146c24 2 34-12 28-26-3-8-12-7-12 0 0 6 6 7 8 3" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M60 66c-25 0-36 30-37 56-1 22 8 32 37 32s38-10 37-32c-1-26-12-56-37-56z" fill="${INK}"/><path d="M60 72c-13 0-18 12-17 26 1 12 8 19 17 19s16-7 17-19c1-14-4-26-17-26z" fill="#fff6f8"/>
  <path d="M46 116v32M74 116v32" stroke="#2a0f1b" stroke-width="1.600" stroke-linecap="round" opacity=".5"/><ellipse cx="44" cy="150" rx="13" ry="7.500" fill="#fff6f8"/><ellipse cx="76" cy="150" rx="13" ry="7.500" fill="#fff6f8"/>
  <path d="M39 147v5M45 147v5M71 147v5M77 147v5" stroke="#d8a9b7" stroke-width="1.300" stroke-linecap="round"/>${catHead(hat)}${front}</g>`;
export const catFace = catHead;

// ───────── сиба-ину ─────────
// Сидит в тех же 120 × 160, что и кот, поэтому костюмы и движения подходят обоим
const FOX = '#e2985a', FOX2 = '#c97c40', MILK = '#fff4e6', NOSE = '#33191f';
const dogEye = (x, y, lid = '') => `<g class="p-eye"><ellipse cx="${x}" cy="${y}" rx="5" ry="5.600" fill="${NOSE}"/><g class="p-pupil"><circle cx="${x + 1.600}" cy="${y - 2}" r="1.700" fill="#fff"/></g>${lid}</g>`;
export const shibaHead = ({ hat = '', sleep = false, tongue = false } = {}) => `<g class="p-head">
  <g class="p-ears"><path d="M25 40C21 26 21 12 24 5c1.500-3.500 5-3 7.500-.5L52 21z" fill="${FOX}"/><path d="M95 40c4-14 4-28 1-35-1.500-3.500-5-3-7.500-.5L68 21z" fill="${FOX}"/><path d="M29 32c-2.500-9-2.500-16-1-20l13 12z" fill="#f3c5a4"/><path d="M91 32c2.500-9 2.500-16 1-20L79 24z" fill="#f3c5a4"/></g>
  <path d="M60 14c19 0 32 9 36 24 7 5 10 13 7 21-5 13-21 21-43 21s-38-8-43-21c-3-8 0-16 7-21 4-15 17-24 36-24z" fill="${FOX}"/>
  <path d="M17 58c5-7 18-9 28-4 2-9 8-15 15-15s13 6 15 15c10-5 23-3 28 4-4 14-21 22-43 22s-39-8-43-22z" fill="${MILK}"/>
  <ellipse cx="45" cy="33" rx="5.500" ry="3.600" transform="rotate(-14 45 33)" fill="${MILK}"/><ellipse cx="75" cy="33" rx="5.500" ry="3.600" transform="rotate(14 75 33)" fill="${MILK}"/>
  ${sleep ? `<path d="M36 46q7 6 14 0M70 46q7 6 14 0" fill="none" stroke="${NOSE}" stroke-width="2.800" stroke-linecap="round"/>` : dogEye(43, 46) + dogEye(77, 46)}
  ${tongue ? '<path d="M54.500 66h11v5.500a5.500 5.500 0 0 1-11 0z" fill="#ee8296"/><path d="M60 67v5" stroke="#c95c74" stroke-width="1.200"/>' : ''}
  <path d="M53 54.500c0-3.500 14-3.500 14 0 0 3-4.500 6.500-7 6.500s-7-3.500-7-6.500z" fill="${NOSE}"/><ellipse cx="57.500" cy="54.600" rx="2" ry="1.100" fill="#fff" opacity=".5"/>
  <path class="p-mouth" d="M60 61v3M49 63.500c3 5 9 4 11 .5 2 3.500 8 4.500 11-.5" fill="none" stroke="${NOSE}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="29" cy="60" rx="5.500" ry="3.200" fill="#f2a08a" opacity=".55"/><ellipse cx="91" cy="60" rx="5.500" ry="3.200" fill="#f2a08a" opacity=".55"/>${hat}</g>`;
export const shiba = ({ hat = '', front = '', back = '', tongue = false } = {}) => `<g class="p-cat p-dog"><g class="p-tail"><path d="M84 142c20 2 32-12 30-28-2-15-21-18-25-6-3 9 7 15 13 9" fill="none" stroke="${FOX}" stroke-width="15" stroke-linecap="round"/><path d="M106 131c5-6 7-12 6-18-2-10-14-12-17-5" fill="none" stroke="${MILK}" stroke-width="5" stroke-linecap="round"/></g>${back}
  <path d="M60 64c-27 0-39 30-40 57-1 23 10 33 40 33s41-10 40-33c-1-27-13-57-40-57z" fill="${FOX}"/><path d="M60 72c-16 0-23 13-22 30 1 18 9 32 22 32s21-14 22-32c1-17-6-30-22-30z" fill="${MILK}"/>
  <path d="M45 118v31M75 118v31" stroke="${FOX2}" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="43" cy="150" rx="14" ry="7.500" fill="${MILK}"/><ellipse cx="77" cy="150" rx="14" ry="7.500" fill="${MILK}"/>
  <path d="M38 147v5M44 147v5M72 147v5M78 147v5" stroke="#dcb893" stroke-width="1.400" stroke-linecap="round"/>${shibaHead({ hat, tongue })}${front}</g>`;
// лежит, 184 × 112: голова на лапах слева, хвост бубликом на спине
export const shibaLie = ({ sleep = false } = {}) => `<g class="s-body"><path d="M56 104C40 60 78 30 122 32c38 2 60 28 56 56-2 12-14 18-60 18s-58 4-62-2z" fill="${FOX}"/><path d="M92 105c18-12 54-16 84-10-6 9-22 11-58 11z" fill="${MILK}"/>
  <path d="M136 104c-14-6-18-24-6-34 10-8 28-6 36 6" fill="none" stroke="${FOX2}" stroke-width="2.200" stroke-linecap="round"/></g>
  <g class="s-tail"><path d="M150 44c18 2 30-12 24-25-6-12-24-9-24 3 0 8 9 11 14 6" fill="none" stroke="${FOX}" stroke-width="15" stroke-linecap="round"/><path d="M170 36c5-5 6-11 4-15-4-8-15-7-17 0" fill="none" stroke="${MILK}" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M18 96c0-7 8-9 16-9h44c8 0 14 4 14 10s-6 9-14 9H32c-8 0-14-3-14-10z" fill="${MILK}"/><path d="M30 92v9M38 92v9" stroke="#dcb893" stroke-width="1.600" stroke-linecap="round"/>
  <g transform="translate(-2 22) scale(.96)">${shibaHead({ sleep })}</g>`;

// мышь, 60 × 56
export const mouse = (hat = '') => `<g class="p-mouse"><path class="p-tail" d="M44 48c12 4 16-6 24-2" fill="none" stroke="#c98ba0" stroke-width="3" stroke-linecap="round"/><path d="M30 18c-14 0-20 14-20 24 0 9 8 12 20 12s20-3 20-12c0-10-6-24-20-24z" fill="#b9a3ad"/><path d="M30 32c-8 0-11 7-11 12 0 6 5 8 11 8s11-2 11-8c0-5-3-12-11-12z" fill="#f4e6ea"/>
  <circle cx="16" cy="12" r="10" fill="#b9a3ad"/><circle cx="44" cy="12" r="10" fill="#b9a3ad"/><circle cx="16" cy="12.500" r="6" fill="#f0b3c3"/><circle cx="44" cy="12.500" r="6" fill="#f0b3c3"/>
  <path d="M30 8c11 0 17 8 17 15s-8 12-17 12-17-5-17-12S19 8 30 8z" fill="#c6b1ba"/><circle cx="23" cy="21" r="2.800" fill="#2a0f1b"/><circle cx="37" cy="21" r="2.800" fill="#2a0f1b"/><circle cx="24" cy="20" r=".9" fill="#fff"/><circle cx="38" cy="20" r=".9" fill="#fff"/><ellipse cx="30" cy="27" rx="3" ry="2.200" fill="#d96c8a"/>
  <path d="M20 27l-10-1M20 29l-9 3M40 27l10-1M40 29l9 3" stroke="#8d7681" stroke-width=".9" stroke-linecap="round"/><ellipse cx="22" cy="54" rx="6" ry="3" fill="#f0b3c3"/><ellipse cx="38" cy="54" rx="6" ry="3" fill="#f0b3c3"/>${hat}</g>`;

// сова-судья, 160 × 170
const curl = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><path d="M${x - r * 0.45} ${y}a${r * 0.45} ${r * 0.45} 0 1 1 ${r * 0.45} ${r * 0.45}" fill="none" stroke="#d9cdd2" stroke-width="1.500" stroke-linecap="round"/>`;
export const owl = (robe = true) => `<g class="p-owl"><path d="M80 34c-42 0-58 36-58 78 0 40 22 58 58 58s58-18 58-58c0-42-16-78-58-78z" fill="#9c6b4c"/><path d="M80 84c-24 0-34 18-34 42 0 26 14 38 34 38s34-12 34-38c0-24-10-42-34-42z" fill="#f0d9bd"/>
  <g fill="none" stroke="#c79a72" stroke-width="2.400" stroke-linecap="round"><path d="M62 112q5 6 10 0M88 112q5 6 10 0M75 124q5 6 10 0M62 136q5 6 10 0M88 136q5 6 10 0"/></g>
  ${robe ? `<path d="M80 92C50 92 24 104 16 140l-4 34h136l-4-34c-8-36-34-48-64-48z" fill="#3d2230"/><path d="M80 94l-13 8 4 34 9 8 9-8 4-34z" fill="#fff"/><path d="M80 98v44M73 104l-2 28M87 104l2 28" stroke="#d9cdd2" stroke-width="1.600"/>` : ''}
  <circle cx="58" cy="66" r="24" fill="#f7e6cf"/><circle cx="102" cy="66" r="24" fill="#f7e6cf"/><g class="p-eye"><circle cx="60" cy="66" r="14" fill="#ffc94d"/><g class="p-pupil"><circle cx="61" cy="66" r="8" fill="#2a0f1b"/><circle cx="64" cy="62.500" r="2.800" fill="#fff"/></g></g><g class="p-eye"><circle cx="100" cy="66" r="14" fill="#ffc94d"/><g class="p-pupil"><circle cx="99" cy="66" r="8" fill="#2a0f1b"/><circle cx="102" cy="62.500" r="2.800" fill="#fff"/></g></g>
  <path class="p-beak" d="M80 70c5 2 8 7 7 11l-7 10-7-10c-1-4 2-9 7-11z" fill="#e2943c"/><path d="M36 48c10-10 24-10 34 0M90 48c10-10 24-10 34 0" fill="none" stroke="#5d3b28" stroke-width="5" stroke-linecap="round"/>
  ${robe ? `<path d="M34 46C36 12 124 12 126 46c-14-16-30-18-46-18s-32 2-46 18z" fill="#fff"/>${[[42, 30], [58, 19], [80, 15], [102, 19], [118, 30], [29, 46], [131, 46], [24, 66], [136, 66], [25, 86], [135, 86], [29, 105], [131, 105]].map(([x, y]) => curl(x, y)).join('')}` : '<path d="M38 44L30 16l26 14zM122 44l8-28-26 14z" fill="#7d5239"/>'}</g>`;

// рыба, 80 × 50, плывёт вправо
export const fish = (c = '#f08a5d', c2 = '#ffd9a8') => `<g class="p-fish"><path class="p-fin" d="M18 25C8 14 2 12 0 12c3 9 3 17 0 26 2 0 8-2 18-13z" fill="${c}"/><path d="M14 25C24 6 44 2 58 6c12 3 20 12 22 19-2 7-10 16-22 19-14 4-34 0-44-19z" fill="${c}"/><path d="M40 4c6 13 6 29 0 42 6 1 12 .5 17-1 7-12 7-28 0-40-5-1-11-2-17-1z" fill="${c2}"/><path d="M34 6c4-8 14-8 20-3" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="20" r="4.500" fill="#fff"/><circle cx="67.500" cy="20" r="2.400" fill="#2a0f1b"/><path d="M72 32q-5 3-9 1" fill="none" stroke="#2a0f1b" stroke-width="1.600" stroke-linecap="round" opacity=".6"/></g>`;

// подпись со временем внутри рисунка
export const num = (x, y, t, size, fill = '#9b3f5e', extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" letter-spacing="-.02em" fill="${fill}" ${extra}>+${t}</text>`;

// ───────── комната учёбы: окно и цветок, который растёт ─────────

export function studySvg({ hour, month, vase }) {
  const night = hour >= 20 || hour < 6;
  const dusk = !night && (hour >= 17 || hour < 8);
  const sky = night ? ['#2f3358', '#6d5c86'] : dusk ? ['#8fa6cf', '#f8c5a8'] : ['#b9ddf0', '#f1f7f5'];
  const snow = month === 11 || month < 2;
  const hill = snow ? ['#e9f0f7', '#ffffff'] : night ? ['#4d5a6d', '#3e4a5a'] : ['#bfd7bb', '#9dc19e'];
  return `<svg class="room-svg" viewBox="0 0 360 380" aria-hidden="true">
    <defs><linearGradient id="r-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
      <clipPath id="r-win"><path d="M58 292V130a122 118 0 0 1 244 0v162z"/></clipPath><linearGradient id="r-pot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d98a5f"/><stop offset="1" stop-color="#b96a45"/></linearGradient></defs>
    <path d="M44 296V130a136 132 0 0 1 272 0v166z" fill="#fffafb"/><path d="M51 296V130a129 125 0 0 1 258 0v166" fill="none" stroke="#efd0da" stroke-width="2.500"/>
    <g clip-path="url(#r-win)"><rect x="58" y="10" width="244" height="284" fill="url(#r-sky)"/>
      ${night ? `<path d="M250.1 57.1A21 21 0 1 1 228.500 85.900A18 18 0 1 0 250.100 57.100z" fill="#fff6dc"/>${[[92, 90], [130, 52], [168, 96], [206, 44], [112, 140], [276, 130], [216, 124], [80, 168]].map(([x, y], i) => `<circle class="r-star" style="--d:${i * 0.4}s" cx="${x}" cy="${y}" r="1.700" fill="#fff"/>`).join('')}` : `<circle cx="244" cy="${dusk ? 176 : 86}" r="22" fill="${dusk ? '#ffe0ae' : '#fff6d8'}"/><g class="r-cloud"><path d="M84 96c0-10 14-14 20-6 5-13 26-11 27 3 13-2 17 15 4 17H92c-10 0-14-10-8-14z" fill="#fff" opacity=".85"/></g><g class="r-cloud r-slow"><path d="M190 140c0-8 11-11 16-5 4-10 20-8 21 3 10-1 13 11 3 13h-34c-8 0-11-8-6-11z" fill="#fff" opacity=".7"/></g>`}
      <path d="M40 262c40-40 84-44 128-22 46-30 100-30 152 14v60H40z" fill="${hill[0]}"/><path d="M40 282c60-28 120-20 160-6 40-14 80-14 120 2v40H40z" fill="${hill[1]}"/>
      ${snow ? Array.from({ length: 22 }, (_, i) => `<circle class="r-snow" style="--d:${(-i * 0.83).toFixed(2)}s;--s:${6 + (i % 5) * 1.3}s;--x:${(i % 3) * 9 - 9}px" cx="${64 + ((i * 47) % 236)}" cy="0" r="${1.4 + (i % 3) * 0.7}" fill="#fff"/>`).join('') : ''}</g>
    <path d="M180 12v282M58 150h244" stroke="#fffafb" stroke-width="8"/><path d="M185 14v280M58 155h244" stroke="#efd0da" stroke-width="1.600"/>
    <g class="r-curtain"><path d="M22 0c10 60 26 130-6 236 24 10 46 4 54-2C64 150 92 70 112 0z" fill="#f3b6c6"/><path d="M44 0c6 70 12 150-6 238M72 0C66 60 54 130 58 236" fill="none" stroke="#dd8da5" stroke-width="2" opacity=".7"/></g>
    <g class="r-curtain r-right"><path d="M338 0c-10 60-26 130 6 236-24 10-46 4-54-2 6-84-22-164-42-234z" fill="#f3b6c6"/><path d="M316 0c-6 70-12 150 6 238M288 0c6 60 18 130 14 236" fill="none" stroke="#dd8da5" stroke-width="2" opacity=".7"/></g>
    <rect x="2" y="-8" width="356" height="8" rx="4" fill="url(#g-brass)"/><circle cx="2" cy="-4" r="8" fill="url(#g-brass)"/><circle cx="358" cy="-4" r="8" fill="url(#g-brass)"/>
    <rect x="20" y="292" width="320" height="18" rx="5" fill="#fffafb"/><rect x="28" y="310" width="304" height="7" fill="#e5bfcb"/><path d="M24 306h312" stroke="#efd0da" stroke-width="2"/>
    ${vaseSvg(vase, 268, 292, 0.62)}
    <g class="grow"><path class="g-stem" pathLength="1" d="M150 250C146 220 158 196 152 168c-4-18 0-34 2-46" fill="none" stroke="#6f9c86" stroke-width="6.500" stroke-linecap="round"/>
      <path class="g-leaf" style="transform-origin:151px 214px" d="M151 214c8-22 28-26 42-24-4 18-20 28-42 24z" fill="#84b39b"/><path class="g-leaf" style="transform-origin:154px 184px" d="M154 184c-10-18-28-20-40-15 5 16 22 22 40 15z" fill="#6f9c86"/><path class="g-leaf" style="transform-origin:151px 154px" d="M151 154c8-16 22-18 32-15-4 13-16 20-32 15z" fill="#84b39b"/>
      <g transform="translate(154 118)"><g class="g-bud"><path d="M0 14C-14 12-15-8 0-22 15-8 14 12 0 14z" fill="#e9aabd"/><path d="M-9 10c2-8 5-12 9-16 4 4 7 8 9 16-5 6-13 6-18 0z" fill="#6f9c86"/></g>
        <g transform="scale(.42)">${petals().map((r) => `<g transform="rotate(${r})"><ellipse class="g-petal" rx="34" ry="70" cy="-58" fill="#e9aabd"/></g>`).join('')}<circle class="g-heart" r="28" fill="#9b3f5e"/></g></g></g>
    <path d="M118 246h66l-8 46h-50z" fill="url(#r-pot)"/><rect x="112" y="240" width="78" height="13" rx="4" fill="#e39a70"/><path d="M118 253h66" stroke="#8f4d2f" stroke-opacity=".35" stroke-width="3"/>
  </svg>`;
}
// ваза с цветами за каждый законченный заход
export function vaseSvg(list, x, y, k) {
  if (!list.length) return '';
  const n = Math.min(list.length, 9);
  const spread = Math.min(26, 90 / n);
  const tints = ['#e9aabd', '#f3b6a0', '#c98bb0', '#f0c27a', '#e58aa3', '#b8c9e8'];
  const st = Array.from({ length: n }, (_, i) => {
    const a = (i - (n - 1) / 2) * spread;
    const len = 96 + ((i * 37) % 3) * 16 - Math.abs(a) * 0.35;
    const size = 0.145 + Math.sqrt(Math.min(90, list[list.length - n + i])) * 0.0225;
    return { a, len, size, c: tints[i % tints.length] };
  });
  return `<g class="vase" transform="translate(${x} ${y}) scale(${k})">${st.map((f, i) => `<g class="v-stem" style="--i:${i}" transform="translate(0 -62) rotate(${f.a})"><g class="v-up"><path d="M0 30V-${f.len}" stroke="#6f9c86" stroke-width="5" stroke-linecap="round"/><path d="M0 -${f.len * 0.4}q14-4 18-18-16 0-18 18z" fill="#84b39b"/>${flower(0, -f.len - 4, f.size, f.c, '#9b3f5e')}</g></g>`).join('')}
    <path d="M-26 -72h52c-2 14 16 24 14 46-1 18-12 26-40 26s-39-8-40-26c-2-22 16-32 14-46z" fill="#a9cbd6"/><path d="M-26 -72h52c-2 14 16 24 14 46-1 18-12 26-40 26s-39-8-40-26c-2-22 16-32 14-46z" fill="url(#g-hi)"/><path d="M-29 -28q-1-16 8-26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><rect x="-30" y="-77" width="60" height="9" rx="4.500" fill="#c4dde5"/></g>`;
}

// ───────── отдых: сиба-ину спит, чай остывает ─────────

export const restSvg = () => `<svg class="room-svg" viewBox="0 0 360 380" aria-hidden="true">
  <defs><clipPath id="r-cup"><path d="M222 262h76c0 34-10 50-24 54h-28c-14-4-24-20-24-54z"/></clipPath></defs>
  <circle class="r-lampglow" cx="78" cy="128" r="130" fill="url(#g-glow)" opacity=".8"/>
  <rect x="75" y="146" width="6" height="168" fill="#c9963f"/><ellipse cx="78" cy="318" rx="34" ry="8" fill="url(#g-brass)"/><path d="M48 84h60l22 62H26z" fill="#f3b6c6"/><path d="M48 84h60l22 62H26z" fill="url(#g-hi)"/><path d="M62 84l-10 62M94 84l10 62M78 84v62" stroke="#dd8da5" stroke-width="1.800" opacity=".7"/><path d="M112 148v26" stroke="#a5762c" stroke-width="1.800"/><circle cx="112" cy="177" r="4" fill="url(#g-brass)"/>
  <g transform="translate(206 34)"><rect width="118" height="86" rx="4" fill="#fffafb"/><rect x="7" y="7" width="104" height="72" rx="2" fill="#f8dfe6"/><path d="M7 66l28-28 20 18 24-30 32 36v17H7z" fill="#e9aabd"/><circle cx="30" cy="26" r="8" fill="#ffe3a6"/></g>
  <ellipse cx="180" cy="338" rx="172" ry="30" fill="#b34b6e" opacity=".3"/><ellipse cx="180" cy="334" rx="160" ry="25" fill="#e9aabd"/><ellipse cx="180" cy="334" rx="142" ry="20" fill="none" stroke="#fffafb" stroke-width="3" stroke-dasharray="7 8"/>
  <path d="M44 318c-6-20 20-26 92-26s96 6 90 26c-4 14-34 18-90 18s-88-4-92-18z" fill="#8fb7a3"/><path d="M52 312c4 14 160 14 166 0" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-dasharray="6 6"/>
  <g class="s-cat"><g transform="translate(40 219) scale(.95)">${shibaLie({ sleep: true })}</g></g>
  <g class="s-zzz" fill="#b34b6e" font-weight="700"><text x="138" y="218" font-size="17">z</text><text x="152" y="200" font-size="22">z</text><text x="170" y="178" font-size="28">z</text></g>
  <ellipse cx="260" cy="322" rx="58" ry="10" fill="#fffafb"/><ellipse cx="260" cy="320" rx="44" ry="6" fill="#f3cdd8"/>
  <path d="M296 270c26-6 28 32-8 30" fill="none" stroke="#fffafb" stroke-width="8"/><path d="M222 262h76c0 34-10 50-24 54h-28c-14-4-24-20-24-54z" fill="#fffafb"/>
  <g clip-path="url(#r-cup)"><g class="tea"><rect x="216" y="268" width="90" height="60" fill="#c9824a"/><ellipse cx="260" cy="268" rx="44" ry="4" fill="#dd9d63"/></g><path d="M222 262h76c0 34-10 50-24 54h-28c-14-4-24-20-24-54z" fill="#fff" opacity=".35"/></g>
  <path d="M222 262h76c0 34-10 50-24 54h-28c-14-4-24-20-24-54z" fill="none" stroke="#e5bfcb" stroke-width="2.500"/>${flower(258, 294, 0.13, '#e9aabd', '#b34b6e')}
  <g class="steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M246 250c-10-14 10-20 0-38"/><path d="M262 250c-10-14 10-20 0-38"/><path d="M278 250c-10-14 10-20 0-38"/></g></svg>`;

// маленькая картинка для плитки на главной
export const tileArt = () => `<svg viewBox="0 0 132 76" aria-hidden="true">${[['#b34b6e', 4], ['#6f9c86', 47], ['#6b93b6', 90]].map(([c, x], i) => `<g transform="translate(${x} 4)"><rect width="38" height="68" rx="3" fill="#f3cdd8"/><rect x="4" y="5" width="30" height="63" fill="#ffe9b8"/>
  <g class="t-leaf" style="--i:${i}"><rect x="4" y="5" width="30" height="63" fill="${c}"/><rect x="9" y="11" width="20" height="22" rx="2" fill="#fff" opacity=".24"/><rect x="9" y="41" width="20" height="20" rx="2" fill="#fff" opacity=".24"/><circle cx="29" cy="37" r="2" fill="#fbe7b2"/></g></g>`).join('')}</svg>`;
