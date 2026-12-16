/* Pop-Art-Studio – Lernwelt. Läuft ohne Server und ohne externe Bibliotheken. Daten nur lokal im Browser. */
(function () {
'use strict';
const KEY = 'popstudio-v1';
let S = {};
let storageOK = true;
try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { storageOK = false; S = {}; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOK = false; } try { checkBadges(); } catch (e) {} }
S.steps = S.steps || {}; S.done = S.done || {}; S.mat = S.mat || {};

const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => Array.from(el.querySelectorAll(q));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const A = id => ARTISTS.find(a => a.id === id);
const linkBtn = k => `<a class="btn" href="${LINKS[k].url}" target="_blank" rel="noopener">${LINKS[k].label} ↗</a>`;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }

/* ===== Grafik ===== */
const PAL = [['Rot', '#e63946'], ['Orange', '#ff8c1a'], ['Gelb', '#ffd60a'], ['Grün', '#2bb673'], ['Türkis', '#00b8d9'], ['Blau', '#1d4ed8'], ['Violett', '#7b2cbf'], ['Pink', '#ff4fa3'], ['Schwarz', '#111111'], ['Weiß', '#ffffff'], ['Grau', '#8a8a8a'], ['Braun', '#8b5a2b']];
const COMP = [['#e63946', '#2bb673'], ['#1d4ed8', '#ff8c1a'], ['#ffd60a', '#7b2cbf']];
function motifSVG(key, c = {}, extra = '', st = '#111', sw = 6) {
  const m = MOTIFS[key]; if (!m) return '';
  const a = c.a || '#ff4fa3', b = c.b || '#ffd60a', cc = c.c || '#1d4ed8';
  return `<g stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" style="--a:${a}">${m.svg.replace(/class="a"/g, `fill="${a}"`).replace(/class="b"/g, `fill="${b}"`).replace(/class="c"/g, `fill="${cc}"`).replace(/class="bs"/g, `stroke="${b}"`)}${extra}</g>`;
}
function dotsPattern(id, color = '#111', op = .25, size = 14, r = 3.2) {
  return `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="${color}" opacity="${op}"/></pattern>`;
}
function burst(cx, cy, r, fill, text, fs = 40, rot = -8) {
  let p = []; for (let i = 0; i < 24; i++) { const a = Math.PI * 2 * i / 24, rr = i % 2 ? r * .7 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a) * .8).toFixed(1)); }
  return `<g transform="rotate(${rot} ${cx} ${cy})"><polygon points="${p.join(' ')}" fill="${fill}" stroke="#111" stroke-width="5" stroke-linejoin="round"/><text x="${cx}" y="${cy + fs * .35}" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="${fs}" fill="#111">${text}</text></g>`;
}
function bubble(x, y, w, h, text, fs = 32) {
  return `<g><path d="M${x + w * .25} ${y + h * .85} L${x + w * .12} ${y + h * 1.25} L${x + w * .45} ${y + h * .92} Z" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/><ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#fff" stroke="#111" stroke-width="5"/><path d="M${x + w * .3} ${y + h * .86} L${x + w * .43} ${y + h * .9}" stroke="#fff" stroke-width="8"/><text x="${x + w / 2}" y="${y + h / 2 + fs * .35}" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="${fs}" fill="#111">${text}</text></g>`;
}
const place = (key, x, y, s, c, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-100 -100)">${motifSVG(key, c)}</g>`;
function frame(x, y, w, h, inner, bg) { return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}" stroke="#111" stroke-width="6"/>${inner}<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" fill="none" stroke="#111" stroke-width="4"/></g>`; }

function heroArt(n) {
  const V = (body, defs = '') => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
  switch (n) {
    case 0: return V(`<rect width="400" height="300" fill="#ff4fa3"/><rect width="400" height="300" fill="url(#d0)"/>${place('dose', 120, 170, 1.05, { a: '#1d4ed8', b: '#ffd60a', c: '#e9e7e2' }, -12)}${place('kopfhoerer', 290, 95, .7, { a: '#ffd60a', b: '#111', c: '#00b8d9' }, 10)}${place('sneaker', 300, 230, .8, { a: '#fff', b: '#e63946', c: '#111' }, -6)}${burst(240, 160, 58, '#ffd60a', 'POP!', 44)}`, dotsPattern('d0', '#fff', .35, 16, 4));
    case 1: return V(`<rect width="400" height="300" fill="#111"/><rect width="400" height="300" fill="url(#d1)"/>${place('dose', 160, 160, 1.2, { a: '#e63946', b: '#fff', c: '#ffd60a' }, 8)}${burst(300, 90, 62, '#ffd60a', 'POP!', 46, 10)}${bubble(250, 190, 130, 70, 'KUNST?', 30)}`, dotsPattern('d1', '#ffd60a', .35, 18, 4));
    case 2: return V(`<rect width="400" height="300" fill="#00b8d9"/><rect width="400" height="300" fill="url(#d2)"/>${frame(30, 60, 100, 130, `<rect x="30" y="60" width="100" height="130" fill="url(#d2b)"/>${bubble(42, 85, 76, 44, 'WOW', 22)}`, '#ffd60a')}${frame(150, 40, 100, 130, place('dose', 200, 105, .55, { a: '#e63946', b: '#fff', c: '#ccc' }), '#fff')}${frame(270, 70, 100, 130, place('eis', 320, 135, .55, { a: '#d9a066', b: '#ff4fa3', c: '#fff' }), '#7b2cbf')}<text x="200" y="270" text-anchor="middle" font-family="Anton, Impact" font-size="34" fill="#111">HALL OF FAME</text>`, dotsPattern('d2', '#fff', .3, 14, 3) + dotsPattern('d2b', '#e63946', .9, 10, 3.2));
    case 3: return V(`<rect width="400" height="300" fill="#fff"/><rect width="400" height="300" fill="url(#d3)"/><circle cx="210" cy="140" r="90" fill="#fff" stroke="#111" stroke-width="10"/><circle cx="210" cy="140" r="84" fill="url(#d3b)"/><line x1="275" y1="205" x2="350" y2="280" stroke="#111" stroke-width="26" stroke-linecap="round"/><line x1="275" y1="205" x2="350" y2="280" stroke="#e63946" stroke-width="14" stroke-linecap="round"/>${bubble(20, 30, 120, 60, 'HMM?', 30)}`, dotsPattern('d3', '#1d4ed8', .5, 12, 2.4) + dotsPattern('d3b', '#e63946', 1, 22, 7));
    case 4: { const c = [{ a: '#ff4fa3', b: '#ffd60a', c: '#111' }, { a: '#2bb673', b: '#e63946', c: '#fff' }, { a: '#ffd60a', b: '#7b2cbf', c: '#1d4ed8' }, { a: '#1d4ed8', b: '#ff8c1a', c: '#fff' }], bg = ['#1d4ed8', '#ffd60a', '#7b2cbf', '#ff8c1a'];
      let t = ''; c.forEach((cc, i) => { const x = 60 + (i % 2) * 140, y = 20 + Math.floor(i / 2) * 140; t += `<rect x="${x}" y="${y}" width="130" height="130" fill="${bg[i]}" stroke="#111" stroke-width="6"/>${place('sneaker', x + 65, y + 70, .6, cc)}`; });
      return V(`<rect width="400" height="300" fill="#ffd60a"/>${t}`); }
    case 5: return V(`<rect width="400" height="300" fill="#e9e7e2"/><rect x="70" y="30" width="230" height="250" fill="#fff" stroke="#111" stroke-width="6" transform="rotate(-4 185 155)"/><g opacity=".55" transform="rotate(-4 185 155)">${place('kopfhoerer', 185, 160, .95, { a: 'none', b: 'none', c: 'none' })}</g><g transform="rotate(35 320 120)"><rect x="300" y="20" width="22" height="190" rx="6" fill="#ffd60a" stroke="#111" stroke-width="5"/><path d="M300 210 L311 250 L322 210 Z" fill="#f1c27d" stroke="#111" stroke-width="5"/></g><rect x="20" y="230" width="90" height="40" rx="8" fill="#39ff88" stroke="#111" stroke-width="5"/><text x="65" y="258" text-anchor="middle" font-family="Bangers" font-size="22">STEP 1</text>`);
    case 6: return V(`<rect width="400" height="300" fill="#333"/><rect width="400" height="300" fill="url(#d6)"/>${place('kopfhoerer', 170, 160, 1.25, { a: '#ff4fa3', b: '#ffd60a', c: '#00b8d9' })}${burst(320, 80, 56, '#39ff88', 'BOOM!', 34, 12)}`, dotsPattern('d6', '#ff4fa3', .6, 16, 4.5));
    case 7: return V(`<rect width="400" height="300" fill="#00e5ff"/><rect width="400" height="300" fill="url(#d7)"/>${place('controller', 180, 170, 1.2, { a: '#111', b: '#ffd60a', c: '#ff4fa3' }, -8)}${bubble(230, 20, 150, 80, 'WOW!', 42)}<path d="M60 60 l10 -30 l10 30 l30 10 l-30 10 l-10 30 l-10 -30 l-30 -10 z" fill="#fff" stroke="#111" stroke-width="4"/>`, dotsPattern('d7', '#111', .25, 14, 3));
    case 8: return V(`<rect width="400" height="300" fill="#fff"/><path d="M60 0 L20 300 H140 Z M200 0 L160 300 H280 Z M340 0 L300 300 H400 Z" fill="#f5c542" opacity=".25"/>${frame(30, 80, 100, 120, place('donut', 80, 140, .5, { a: '#d9a066', b: '#ff4fa3', c: '#00b8d9' }), '#ffd60a')}${frame(150, 60, 100, 140, place('controller', 200, 130, .5, { a: '#1d4ed8', b: '#ffd60a', c: '#e63946' }), '#ff4fa3')}${frame(270, 80, 100, 120, place('dose', 320, 140, .5, { a: '#2bb673', b: '#fff', c: '#ccc' }), '#1d4ed8')}<rect y="250" width="400" height="50" fill="#111"/><text x="200" y="285" text-anchor="middle" font-family="Anton, Impact" font-size="30" fill="#f5c542">VERNISSAGE</text>`);
  }
  return '';
}
/* Bild-Anleitungen: Zwischenstände, Rastermethode, Labor */
function stageArt(k) {
  const pen = '#9a9a9a', head = (c, st, sw) => `<g transform="translate(105 165) scale(.72) translate(-100 -100)">${motifSVG('kopfhoerer', c, '', st, sw)}</g>`;
  const white = { a: '#fff', b: '#fff', c: '#fff' }, col = { a: '#ff4fa3', b: '#ffd60a', c: '#00b8d9' };
  const bg = k >= 2 ? `<rect x="6" y="6" width="198" height="285" fill="#1d4ed8"/><path d="M6 6 L204 6 L204 120 L6 200 Z" fill="#ffd60a"/>` : '';
  const dots = k >= 3 ? `<defs>${dotsPattern('sd', '#e63946', 1, 10, 3)}</defs><path d="M6 6 L204 6 L204 120 L6 200 Z" fill="url(#sd)" opacity=".9"/>` : '';
  const marks = k === 1 ? `<rect x="128" y="22" width="66" height="38" fill="none" stroke="${pen}" stroke-width="1.5" stroke-dasharray="4 3"/><text x="161" y="45" font-size="11" text-anchor="middle" fill="${pen}">Schrift</text><text x="40" y="270" font-size="11" fill="${pen}">Punkte oben</text>` : '';
  const bub = k >= 4 ? bubble(118, 16, 82, 46, 'WOW!', 24) : '';
  const motif = k === 1 ? head(white, pen, 2) : k === 2 ? head(white, pen, 2) : k === 3 ? head(col, 'none', 0) : head(col, '#111', 6);
  const cap = ['', 'Motiv mit Bleistift, Plätze markiert', 'Hintergrund flächig gemalt', 'Punkte auf trockenem Hintergrund, Motiv gemalt', 'Konturen und Schriftzug: fertig!'][k];
  return `<figure class="stage"><svg viewBox="0 0 210 297" role="img" aria-label="${cap}"><rect x="2" y="2" width="206" height="293" fill="#fff" stroke="#111" stroke-width="4"/>${bg}${dots}${marks}${motif}${bub}</svg><figcaption>✏️ Beispiel – Zwischenstand ${k}: ${cap}</figcaption></figure>`;
}
function stageStrip(k) { return `<div class="stages">${[1, 2, 3, 4].map(i => i <= k ? stageArt(i) : '').join('')}</div>`; }
const rasterHowFn = () => {
  const grid = (x, y, cs, cols, rows, lab) => { let g = ''; for (let c = 0; c <= cols; c++) g += `<line x1="${x + c * cs}" y1="${y}" x2="${x + c * cs}" y2="${y + rows * cs}" stroke="#7aa7ff" stroke-width="1"/>`; for (let r0 = 0; r0 <= rows; r0++) g += `<line x1="${x}" y1="${y + r0 * cs}" x2="${x + cols * cs}" y2="${y + r0 * cs}" stroke="#7aa7ff" stroke-width="1"/>`; if (lab) { for (let c = 0; c < cols; c++) g += `<text x="${x + c * cs + cs / 2}" y="${y - 4}" font-size="${cs * .45}" text-anchor="middle">${'ABCDEFG'[c]}</text>`; for (let r0 = 0; r0 < rows; r0++) g += `<text x="${x - 4}" y="${y + r0 * cs + cs * .65}" font-size="${cs * .45}" text-anchor="end">${r0 + 1}</text>`; } return g; };
  const hp = (x, y, s0) => `<g transform="translate(${x} ${y}) scale(${s0}) translate(-100 -100)">${motifSVG('kopfhoerer', { a: '#fff', b: '#fff', c: '#fff' }, '', '#333', 5)}</g>`;
  return `<figure class="rasterfig"><svg viewBox="0 0 420 270" role="img" aria-label="Rastermethode: gleiches Raster, doppelt so große Kästchen"><text x="55" y="16" font-size="12" font-weight="700" text-anchor="middle">Entwurf</text><rect x="20" y="30" width="70" height="100" fill="#fff" stroke="#111" stroke-width="2"/><rect x="30" y="90" width="10" height="10" fill="#ffd60a"/>${hp(55, 82, .33)}${grid(20, 30, 10, 7, 10, true)}<text x="55" y="148" font-size="10" text-anchor="middle">7 × 10 Kästchen à 2 cm</text><text x="55" y="161" font-size="10" text-anchor="middle">= 14 × 20 cm</text><path d="M100 80 L150 80" stroke="#111" stroke-width="4" marker-end="url(#ar)"/><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#111"/></marker></defs><text x="125" y="72" font-size="11" text-anchor="middle">× 2</text><text x="235" y="16" font-size="12" font-weight="700" text-anchor="middle">A3-Blatt</text><rect x="165" y="30" width="140" height="200" fill="#fff" stroke="#111" stroke-width="2"/><rect x="185" y="150" width="20" height="20" fill="#ffd60a"/>${hp(235, 134, .66)}${grid(165, 30, 20, 7, 10, true)}<text x="235" y="248" font-size="10" text-anchor="middle">7 × 10 Kästchen à 4 cm = 28 × 40 cm</text><text x="320" y="110" font-size="11">Gelb = Kästchen B7:</text><text x="320" y="125" font-size="11">klein abzeichnen,</text><text x="320" y="140" font-size="11">groß übertragen.</text></svg><figcaption>✏️ Beispiel: gleich viele Kästchen – auf A3 doppelt so groß. So bleibt alles im richtigen Verhältnis.</figcaption></figure>`;
};
const labHowFn = () => `<figure class="labhow"><svg viewBox="0 0 440 130" role="img" aria-label="Anleitung Rasterpunkte tupfen">
  <g><rect x="5" y="5" width="100" height="100" rx="10" fill="#fff" stroke="#111" stroke-width="3"/><rect x="15" y="70" width="80" height="12" fill="#ffd60a" stroke="#111" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<line x1="${20 + i * 20}" y1="70" x2="${20 + i * 20}" y2="76" stroke="#111"/>`).join('')}${[0, 1, 2, 3].map(i => [0, 1, 2].map(j => `<circle cx="${20 + i * 20}" cy="${22 + j * 15}" r="1.6" fill="#555"/>`).join('')).join('')}<text x="55" y="122" font-size="10" text-anchor="middle">1 Punkte vorzeichnen</text></g>
  <g transform="translate(110 0)"><rect x="5" y="5" width="100" height="100" rx="10" fill="#fff" stroke="#111" stroke-width="3"/><rect x="20" y="45" width="70" height="40" rx="6" fill="#ddd" stroke="#111" stroke-width="2"/><ellipse cx="45" cy="65" rx="12" ry="9" fill="#e63946" stroke="#111"/><path d="M60 20 q5 10 0 14 q-5 -4 0 -14z" fill="#00b8d9" stroke="#111"/><text x="55" y="122" font-size="10" text-anchor="middle">2 Farbe anfeuchten</text><text x="55" y="134" font-size="0"> </text></g>
  <g transform="translate(220 0)"><rect x="5" y="5" width="100" height="100" rx="10" fill="#fff" stroke="#111" stroke-width="3"/><line x1="40" y1="20" x2="62" y2="72" stroke="#eee" stroke-width="5"/><line x1="40" y1="20" x2="62" y2="72" stroke="#111" stroke-width="1"/><ellipse cx="63" cy="76" rx="5" ry="7" fill="#e63946" stroke="#111"/><circle cx="64" cy="90" r="5" fill="#e63946"/><text x="55" y="122" font-size="10" text-anchor="middle">3 Tupfen</text></g>
  <g transform="translate(330 0)"><rect x="5" y="5" width="100" height="100" rx="10" fill="#fff" stroke="#111" stroke-width="3"/>${[0, 1, 2].map(i => [0, 1, 2].map(j => `<circle cx="${18 + i * 12}" cy="${30 + j * 12}" r="2.5" fill="#e63946"/><circle cx="${64 + i * 12}" cy="${30 + j * 12}" r="5" fill="#e63946"/>`).join('')).join('')}<text x="30" y="80" font-size="10" text-anchor="middle">A1</text><text x="76" y="80" font-size="10" text-anchor="middle">A2</text><text x="55" y="122" font-size="10" text-anchor="middle">4 Vergleichen</text></g></svg>
  <figcaption>✏️ So geht’s: 1. Mit Lineal und Bleistift leichte Punkte im Abstand laut Feld vorzeichnen. 2. Rote Farbe mit 1–2 Tropfen Wasser anfeuchten. 3. Wattestäbchen eintauchen und auf jeden Punkt tupfen. 4. Vergleichen: gleiche Farbe, gleicher Abstand – in A1 und A2 ändert sich nur die Punktgröße, in B1 und B2 nur der Abstand. Nach 3–4 Tupfern neu eintauchen.</figcaption></figure>`;
function artistPic(a) {
  const V = b => `<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
  switch (a.motif) {
    case 'dots': return V(`<defs>${dotsPattern('pd', '#e63946', 1, 14, 4.5)}</defs><rect width="300" height="120" fill="url(#pd)"/>${bubble(90, 22, 120, 60, 'WHAM!', 30)}`);
    case 'dose': { let t = ''; for (let i = 0; i < 5; i++) t += place('dose', 30 + i * 60, 62, .42, { a: '#e63946', b: '#fff', c: '#ccc' }); return V(t); }
    case 'eis': return V(`<rect y="95" width="300" height="25" fill="#555"/><rect x="40" y="55" width="60" height="40" fill="#999" stroke="#111" stroke-width="3"/><rect x="190" y="35" width="80" height="60" fill="#aaa" stroke="#111" stroke-width="3"/>${place('eis', 150, 55, .55, { a: '#d9a066', b: '#ff4fa3', c: '#fff' }, 180)}`);
    case 'collage': return V(`<rect x="20" y="15" width="90" height="70" fill="#fff" stroke="#111" stroke-width="3" transform="rotate(-6 65 50)"/><rect x="120" y="30" width="80" height="60" fill="#ffd60a" stroke="#111" stroke-width="3" transform="rotate(5 160 60)"/><rect x="200" y="10" width="80" height="80" fill="#ff4fa3" stroke="#111" stroke-width="3" transform="rotate(-3 240 50)"/><text x="160" y="70" text-anchor="middle" font-family="Bangers" font-size="30" transform="rotate(5 160 60)">POP!</text>`);
    case 'combine': return V(`<rect x="40" y="10" width="220" height="100" fill="#fff" stroke="#111" stroke-width="3"/><rect x="60" y="20" width="80" height="30" rx="10" fill="#fff" stroke="#111" stroke-width="3"/><path d="M40 60 H260 V110 H40Z" fill="#e63946" opacity=".8"/><path d="M150 30 q30 40 80 10 M90 70 q40 30 120 0" stroke="#1d4ed8" stroke-width="8" fill="none"/>`);
    case 'flag': { let s = ''; for (let i = 0; i < 7; i++) s += `<rect x="60" y="${10 + i * 14}" width="180" height="7" fill="#e63946"/>`; return V(`<rect x="60" y="10" width="180" height="98" fill="#fff" stroke="#111" stroke-width="3"/>${s}<rect x="60" y="10" width="76" height="53" fill="#1d4ed8"/>`); }
    case 'figure': return V(`<rect width="300" height="120" fill="#111"/><g stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"><circle cx="150" cy="30" r="14"/><path d="M150 44 V80 M150 55 L120 40 M150 55 L182 40 M150 80 L128 108 M150 80 L172 108"/><path d="M100 20 l-10 -8 M200 20 l10 -8 M95 45 h-14 M205 45 h14"/></g>`);
    case 'pattern': return V(`<rect width="300" height="120" fill="#ffd60a"/><g stroke="#111" stroke-width="5"><path d="M0 60 L300 60 M100 0 V120 M200 0 V120" /><rect x="100" y="0" width="100" height="60" fill="#ff4fa3"/><rect x="200" y="60" width="100" height="60" fill="#00b8d9"/><circle cx="50" cy="90" r="18" fill="#2bb673"/><path d="M220 20 h60 M220 35 h60" /></g>`);
  }
  return '';
}

/* ===== Vorlesen ===== */
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
if (!canSpeak) document.documentElement.classList.add('nospeak');
const strip = h => String(h).replace(/<[^>]+>/g, '').replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u200D]/gu, '').replace(/→|–/g, ', ').replace(/\s+/g, ' ').trim();
const sayBtn = txt => `<button type="button" class="say" data-say="${esc(strip(txt))}" aria-label="Vorlesen" title="Vorlesen">🔊</button>`;
function speak(text, btn) {
  if (!canSpeak) return; const ss = window.speechSynthesis;
  if (ss.speaking || ss.pending) { ss.cancel(); if (speak.btn) speak.btn.classList.remove('on'); if (speak.btn === btn) { speak.btn = null; return; } }
  const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE'; u.rate = 0.9;
  const v = (ss.getVoices() || []).find(x => /^de/i.test(x.lang)); if (v) u.voice = v;
  u.onend = u.onerror = () => { if (speak.u !== u) return; if (btn) btn.classList.remove('on'); speak.btn = null; speak.u = null; };
  speak.u = u; speak.btn = btn; if (btn) btn.classList.add('on'); ss.speak(u);
}
/* ===== Klickbare Fachwörter ===== */
const GL_RE = new RegExp('(^|[^A-Za-zÄÖÜäöüß\\-])(' + GLOSS.map(g => g[0]).join('|') + ')(?![A-Za-zÄÖÜäöüß])', 'g');
const GL_ONE = GLOSS.map(g => new RegExp('^(?:' + g[0] + ')$'));
function gloss(html) {
  const seen = new Set();
  return String(html).split(/(<[^>]+>)/).map(part => part.startsWith('<') ? part : part.replace(GL_RE, (m, pre, w) => {
    const i = GL_ONE.findIndex(re => re.test(w)); if (i < 0 || seen.has(i)) return m; seen.add(i);
    return pre + `<button type="button" class="gl" data-gl="${i}">${w}</button>`;
  })).join('');
}
function showGloss(btn) {
  const g = GLOSS[+btn.dataset.gl], pop = $('#glpop');
  if (pop.classList.contains('on') && pop.dataset.i === btn.dataset.gl) { pop.classList.remove('on'); return; }
  pop.dataset.i = btn.dataset.gl;
  pop.innerHTML = `<div class="gi">${g[4]}</div><div><b>${g[1]}</b> ${sayBtn(g[1] + '. ' + g[2])}<p>${g[2]}</p><p class="note">Englisch: <i>${g[3]}</i></p></div><button type="button" class="x" aria-label="Schließen">✕</button>`;
  pop.classList.add('on');
  const r0 = btn.getBoundingClientRect(), w = Math.min(340, window.innerWidth - 20);
  pop.style.width = w + 'px'; pop.style.left = Math.max(10, Math.min(r0.left, window.innerWidth - w - 10)) + 'px';
  const h = pop.offsetHeight; pop.style.top = (r0.bottom + h + 12 < window.innerHeight ? r0.bottom + 8 : Math.max(10, r0.top - h - 8)) + 'px';
}
/* ===== Aufstieg & Abzeichen ===== */
const LEVELS = [[0, 'Praktikant/in'], [2, 'Junior-Designer/in'], [4, 'Designer/in'], [6, 'Senior-Designer/in'], [8, 'Art Director']];
function level() { const d = LESSONS.filter(l => lessonDone(l.n)).length; let t = LEVELS[0][1]; LEVELS.forEach(([m, n]) => { if (d >= m) t = n; }); return t; }
const quizAll = () => { const t = S.test || {}; return SELFTEST.every((q, i) => +t[i] === q[2]); };
const BADGES = [
  ['sofort', '📸', 'Sofortbild-Profi', 'Pop-Art-Sofortbild gemacht', () => S.sb],
  ['detektiv', '🕵️', 'Kunstdetektiv/in', 'alle 10 Werke richtig zugeordnet', () => S.whoAll],
  ['punkte', '🔴', 'Punkte-Profi', 'beide Labor-Fragen richtig beantwortet', () => S.labA === 'dunkler' && S.labB === 'dunkler'],
  ['kontrast', '🌓', 'Kontrast-König/in', 'im Farblabor einen starken Kontrast gefunden', () => S.contrastFound],
  ['plan', '✏️', 'Planer/in', 'Entwurf-Check komplett', () => S.ec && Object.values(S.ec).filter(Boolean).length === 7],
  ['quali', '🧠', 'Quali-Ass', 'alle Fragen im Quali-Check richtig', quizAll],
  ['meinung', '🤔', 'Meinungsmacher/in', 'zweimal im Meinungsbarometer abgestimmt', () => S.baro1 && S.baro2],
];
function checkBadges() { S.badges = S.badges || {}; BADGES.forEach(b => { if (!S.badges[b[0]] && b[4]()) { S.badges[b[0]] = true; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} toast('🏅 Neues Abzeichen: ' + b[2]); } }); }

/* ===== Fortschritt ===== */
function totalSteps() { return LESSONS.reduce((s, l) => s + l.steps.length, 0); }
function doneSteps() { return Object.values(S.steps).filter(Boolean).length; }
function lessonDone(n) { return !!S.done[n]; }
function updateTop() {
  const p = Math.round(100 * doneSteps() / totalSteps());
  $('#barFill').style.width = p + '%'; $('#barTxt').textContent = p + ' %'; const lv = $('#lvl'); if (lv) lv.textContent = '🎖️ ' + level();
  $$('.nav a[data-n]').forEach(a => a.classList.toggle('ok', lessonDone(+a.dataset.n)));
}

/* ===== Timer ===== */
let tInt = null;
function startTimer(min, label) {
  clearInterval(tInt); let rest = Math.round(min * 60); const el = $('#timer'); el.className = 'timer on';
  const show = () => { el.querySelector('span').textContent = `⏱ ${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`; };
  el.querySelector('small').textContent = label; show();
  tInt = setInterval(() => { rest--; if (rest <= 0) { clearInterval(tInt); el.querySelector('span').textContent = '⏰ Zeit um!'; el.classList.add('end'); return; } show(); }, 1000);
}

/* ===== HELP BOX ===== */
const HELP = {
  stuck: () => `<section style="background:#fff3c4"><h3>🧭 Ich komme nicht weiter – was tue ich?</h3><ol><li>🔊 Lass dir den Schritt vorlesen.</li><li>👆 Tippe auf unterstrichene Wörter.</li><li>🆘 Öffne beim Schritt „Hilfe zu diesem Schritt“.</li><li>📘 Schau im Lernskript nach (QUALI HUB).</li><li>👥 Frag einen Mitschüler: „Kannst du mir kurz helfen?“</li><li>🙋 Immer noch nicht? Melde dich bei deiner Lehrkraft. Während du wartest: Lies im Lernskript oder übe die Lernkarten.</li></ol>${sayBtn('Ich komme nicht weiter. Erstens: Lass dir den Schritt vorlesen. Zweitens: Tippe auf unterstrichene Wörter. Drittens: Öffne Hilfe zu diesem Schritt. Viertens: Schau im Lernskript nach. Fünftens: Frag einen Mitschüler. Sechstens: Melde dich bei deiner Lehrkraft.')}</section>`,
  words: () => `<section><h3>📚 Wortliste</h3><p class="note">Schreibe das Wort in deiner Sprache in dein Heft.</p><table class="wl">${WORDS.map(w => `<tr><td>${w[0]}</td><td><b>${w[1]}</b></td><td>${w[2]}</td></tr>`).join('')}</table></section>`,
  sentences: () => `<section><h3>✍️ Satzanfänge</h3><ul>${SENTENCES.map(s => `<li>${s}</li>`).join('')}</ul></section>`,
  easy0: () => `<section><h3>🗣️ Kapitel 1 in einfacher Sprache</h3><p class="easy">${gloss(SKRIPT[0].easy)} ${sayBtn(SKRIPT[0].easy)}</p><p>${linkBtn('easy')}</p><p class="note">Das PDF ist von einem Museum (Ludwig Forum Aachen) und in Einfacher Sprache.</p></section>`,
  easyArtists: () => `<section><h3>🗣️ Künstler in einfacher Sprache</h3><ul>${ARTISTS.map(a => `<li><b>${a.name}:</b> ${a.easy}</li>`).join('')}</ul></section>`,
  easy3: () => `<section><h3>🗣️ Wörter für die Detektiv-Fragen</h3><ul><li><b>Kontur</b> = Umrisslinie</li><li><b>flächig</b> = Farbe überall gleich, ohne Schatten</li><li><b>Ben-Day-Dots</b> = viele gleich große Punkte</li><li><b>Sprechblase</b> = hier steht, was die Figur sagt</li></ul></section>`,
  vorlagen: () => `<section><h3>✂️ Motivvorlagen</h3><p>Du darfst eine Vorlage benutzen. Das wird nicht schlechter bewertet. Verändere sie mit eigenen Ideen.</p><div class="vorl">${Object.entries(MOTIFS).map(([k, m]) => `<figure><svg viewBox="0 0 200 200">${motifSVG(k, { a: '#fff', b: '#fff', c: '#fff' })}</svg><figcaption>${m.name}</figcaption></figure>`).join('')}</div><p><a class="btn" href="druck/13_Vorlagen_Motive_Sprechblasen_Schilder.pdf" target="_blank">📄 Vorlagen drucken (PDF)</a></p><p class="note">Eine Mickey-Mouse-Vorlage bekommst du bei deiner Lehrkraft.</p></section>`,
  palettes: () => `<section><h3>🎨 Farbpaletten mit Kontrast</h3><p><b>Komplementärkontrast</b> (Gegenfarben im Farbkreis):</p>${COMP.map(p => `<span class="swatch"><i style="background:${p[0]}"></i>+<i style="background:${p[1]}"></i></span>`).join('')}<p><b>Hell-Dunkel-Kontrast:</b></p><span class="swatch"><i style="background:#ffd60a"></i>+<i style="background:#111"></i></span><span class="swatch"><i style="background:#fff"></i>+<i style="background:#1d4ed8"></i></span></section>`,
  flaechig: () => `<section><h3>🖌️ Tipp: flächig malen</h3><ol><li>Wenig Wasser, viel Farbe.</li><li>Erst die Ränder mit dem feinen Pinsel, dann die Fläche mit dem breiten.</li><li>Immer in eine Richtung malen.</li><li>Warten, bis es trocken ist – dann daneben malen.</li></ol></section>`,
  raster: () => `<section><h3>🔴 Tipp: Rasterpunkte</h3><ol><li>Zeichne mit Bleistift leichte Punkte im gleichen Abstand (Lineal).</li><li>Tupfe mit Wattestäbchen oder Radiergummi am Bleistift genau darauf.</li><li>Nach jedem Tupfen neu in die Farbe tauchen.</li></ol><p><b>Rastermethode zum Vergrößern:</b> Kästchen über den Entwurf (2 cm), auf A3 genauso viele Kästchen, aber doppelt so groß (4 cm). Kästchen für Kästchen übertragen.</p></section>`,
  bubbles: () => `<section><h3>💬 Sprechblasen</h3><p>rund = sprechen · Wolke = denken · Zacken = laut rufen</p><svg viewBox="0 0 400 140" style="width:100%">${bubble(10, 20, 120, 70, 'HI!', 28)}<g>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return `<ellipse cx="${200 + 45 * Math.cos(a)}" cy="${55 + 28 * Math.sin(a)}" rx="24" ry="18" fill="#fff" stroke="#111" stroke-width="4"/>`; }).join('')}<ellipse cx="200" cy="55" rx="48" ry="30" fill="#fff"/><text x="200" y="64" text-anchor="middle" font-family="Bangers" font-size="22">HMM…</text></g>${burst(330, 60, 55, '#ffd60a', 'BOOM!', 24, -5)}</svg><p>Lautwörter: WOW! POW! BOOM! ZACK! YES! WHAAM! – oder ein eigener Satz.</p><p><a class="btn" href="druck/13_Vorlagen_Motive_Sprechblasen_Schilder.pdf" target="_blank">📄 Schablonen drucken</a></p></section>`,
  checkq: () => `<section><h3>🔎 Prüffragen (ohne Partner)</h3><ul><li>Ist alles flächig gemalt?</li><li>Haben die wichtigen Formen kräftige Konturen?</li><li>Hebt sich mein Motiv vom Hintergrund ab?</li><li>Sind die Rasterpunkte sorgfältig?</li><li>Ist mein Schriftzug gut lesbar?</li><li>Ist alles sauber (keine Kleckse, sauber geklebt)?</li></ul></section>`,
};
function openHelp(keys) {
  const all = Array.from(new Set(['stuck', ...(keys || []), 'words', 'sentences']));
  $('#helpBody').innerHTML = all.map(k => HELP[k] ? HELP[k]() : '').join('');
  $('#drawer').classList.add('open'); $('#drawer .panel').focus();
}

/* ===== Widgets ===== */
const W = {};
W.rasterHow = rasterHowFn; W.labHow = labHowFn;
function sol(title, html) { return `<details class="sol"><summary>✅ ${title}</summary><div>${html}</div></details>`; }
const SOL = {
  artists: () => `<table class="tbl"><tr><th>Künstler</th><th>Land</th><th>Markenzeichen</th><th>Werk</th></tr>${['lichtenstein', 'warhol', 'oldenburg'].map(i => { const a = A(i); return `<tr><td>${a.name}</td><td>${a.land}</td><td>${a.mark}</td><td>${a.works[0]}</td></tr>`; }).join('')}</table><p><b>Vorher und nachher:</b></p><table class="tbl"><tr><th>Name</th><th>Gruppe</th><th>Stichwort</th></tr>${['paolozzi', 'hamilton', 'smithson', 'rauschenberg', 'johns', 'haring', 'britto'].map(i => { const a = A(i); return `<tr><td>${a.name}</td><td>${{ ig: 'Independent Group London', weg: 'Wegbereiter New York', spaeter: 'später' }[a.group]}</td><td>${a.mark}</td></tr>`; }).join('')}</table>`,
  detektiv: () => `<p class="note">Quelle der Bildbeschreibung: National Gallery of Art, Washington.</p><table class="tbl">${DETEKTIV.map(d => `<tr><td><b>${d[0]}</b></td><td>${d[1]}</td></tr>`).join('')}</table>`,
  lab: () => `<ul><li><b>Vergleich A</b> (gleicher Abstand): Die großen Punkte wirken dunkler und farbkräftiger – mehr Fläche ist mit Farbe bedeckt.</li><li><b>Vergleich B</b> (gleiche Punktgröße): Der enge Abstand wirkt dunkler und dichter – weniger Weiß ist zu sehen.</li><li><b>Aus 2 m Abstand:</b> Kleine, enge Punkte verschmelzen eher zu einer Farbfläche.</li></ul>`,
};
function stepCheck(c) {
  if (c.skript !== undefined) { const ch = SKRIPT[c.skript]; return sol('Lösung zeigen: Teste dich, ' + ch.t, `<ol>${ch.q.map(q => `<li><b>${q[0]}</b><br>${q[1]}</li>`).join('')}</ol>`); }
  if (c.solution) return sol('Lösung zeigen', SOL[c.solution]());
  return '';
}

W.sofortbild = () => `<div class="sofort"><div class="links"><label class="btn primary">📸 Foto machen oder wählen<input type="file" accept="image/*" capture="environment" id="sbFile" class="vh"></label><button type="button" data-act="sbDemo">Beispiel ohne Foto</button><button type="button" data-act="sbSave">💾 Bild speichern</button></div><canvas id="sbOut" width="480" height="480" aria-label="Dein Pop-Art-Sofortbild"></canvas><p class="note" id="sbMsg">Dein Foto bleibt auf diesem Gerät. Es wird nicht hochgeladen. <b>Nur Gegenstände fotografieren, keine Personen.</b></p></div>`;
const SB_PALS = [['#ffd60a', '#ff4fa3', '#1d4ed8'], ['#00b8d9', '#ffd60a', '#111111'], ['#ff4fa3', '#ffffff', '#7b2cbf'], ['#2bb673', '#ff8c1a', '#111111']];
function sbProcess(img) {
  const out = $('#sbOut'); if (!out) return;
  try {
    const N = 120, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d');
    const sz = Math.min(img.width, img.height); x.fillStyle = '#fff'; x.fillRect(0, 0, N, N);
    x.drawImage(img, (img.width - sz) / 2, (img.height - sz) / 2, sz, sz, 0, 0, N, N);
    const d = x.getImageData(0, 0, N, N).data, L = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) L[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
    const so = Array.from(L).sort((a, b) => a - b), t1 = so[Math.floor(N * N * .33)], t2 = so[Math.floor(N * N * .66)];
    const o = out.getContext('2d'), T = out.width / 2, k = T / N;
    SB_PALS.forEach((p, q) => {
      const ox = (q % 2) * T, oy = Math.floor(q / 2) * T;
      o.fillStyle = p[0]; o.fillRect(ox, oy, T, T);
      o.fillStyle = p[2];
      for (let yy = 0; yy < N; yy++) for (let xx = 0; xx < N; xx++) if (L[yy * N + xx] < t1) o.fillRect(ox + xx * k, oy + yy * k, k + .5, k + .5);
      o.fillStyle = p[1];
      for (let yy = 1; yy < N; yy += 3) for (let xx = 1; xx < N; xx += 3) { const v = L[yy * N + xx]; if (v >= t1 && v < t2) { o.beginPath(); o.arc(ox + xx * k, oy + yy * k, k * 1.35, 0, Math.PI * 2); o.fill(); } }
    });
    o.strokeStyle = '#111'; o.lineWidth = 8; o.strokeRect(4, 4, out.width - 8, out.height - 8); o.beginPath(); o.moveTo(T, 0); o.lineTo(T, out.height); o.moveTo(0, T); o.lineTo(out.width, T); o.stroke();
    S.sb = true; save(); $('#sbMsg').innerHTML = '✨ Fertig! Was hat sich verändert? Achte auf <b>Farben</b>, <b>Punkte</b> und <b>Wiederholung</b>. Schreibe 2 Dinge in den Pop-Pass. (Digitaler Effekt – kein echter Siebdruck.) Dein Foto wird nicht gespeichert.';
  } catch (e) { $('#sbMsg').textContent = 'Das hat leider nicht geklappt. Versuche ein anderes Foto oder „Beispiel ohne Foto“.'; }
}
function sbLoad(src) { const img = new Image(); img.onload = () => { sbProcess(img); if (src.startsWith('blob:')) URL.revokeObjectURL(src); }; img.onerror = () => { const m = $('#sbMsg'); if (m) m.textContent = 'Das ist kein passendes Bild. Wähle ein Foto (JPG oder PNG) oder tippe auf „Beispiel ohne Foto“.'; if (src.startsWith('blob:')) URL.revokeObjectURL(src); }; img.src = src; }
W.barometer1 = () => baro('baro1');
W.barometer2 = () => { const o = S.baro1 ? `<p class="note">In Stunde 1 hast du gewählt: <b>${esc(S.baro1)}</b>.</p>` : ''; return o + baro('baro2') + `<div id="baroCmp"></div>`; };
function baro(k) {
  return `<div class="baro" data-baro="${k}">${['Ja', 'Nein', 'Vielleicht'].map(v => `<button aria-pressed="${S[k] === v}" data-v="${v}">${v === 'Ja' ? '👍' : v === 'Nein' ? '👎' : '🤔'} ${v}</button>`).join('')}</div><p class="note">Deine Wahl wird nur auf diesem Gerät gespeichert.</p>`;
}
W.cards1 = () => cards(TERMS.slice(1, 5));
function cards(list) { return `<div class="cards">${list.map(t => `<div class="flip" tabindex="0" role="button" aria-label="Lernkarte ${esc(t[0])} umdrehen"><div class="in"><div class="f"><span>${t[2]}</span>${t[0]}</div><div class="b">${t[1]}</div></div></div>`).join('')}</div>`; }
function artistCard(a, compact) {
  const main = compact ? `<p class="easy">${gloss(a.easy)} ${sayBtn(a.name + '. ' + a.mark + '. ' + a.easy)}</p><details class="help more"><summary>Mehr lesen</summary><div><p>${gloss(a.text)} ${sayBtn(a.text)}</p></div></details>` : `<p>${gloss(a.text)} ${sayBtn(a.name + '. ' + a.text)}</p>`;
  return `<article class="artist g-${a.group}"><div class="ph">${artistPic(a)}<span class="credit">✏️ Illustration</span></div><div class="tx"><h3>${a.name}</h3><div class="note">${a.life} · ${a.land}</div><div class="mk">${a.mark}</div>${main}${a.works ? `<p><b>Werke:</b> ${a.works.join(', ')}</p>` : ''}${a.fun ? `<p>🤩 ${a.fun}</p>` : ''}${compact ? '' : `<details class="help"><summary>Einfache Sprache</summary><div><p class="easy">${a.easy}</p></div></details>`}${(a.links || []).map(linkBtn).join(' ')}</div></article>`;
}
const legend = () => `<div class="legend"><span style="background:var(--pink)">die großen Drei</span><span style="background:#9ad0ff">Independent Group London</span><span style="background:#ffd29a">Wegbereiter New York</span><span style="background:#b7f0c8">später, beeinflusst</span></div>`;
W['gallery-haupt'] = () => `<div class="cards">${ARTISTS.filter(a => a.group === 'haupt').map(a => artistCard(a)).join('')}</div>`;
const mcHTML = () => `<div id="mc">${SELFTEST.map((q, i) => `<div class="q mc" data-q="${i}"><p><b>${i + 1}. ${q[0]}</b></p>${q[1].map((o, j) => `<button data-mc="${i}-${j}">${o}</button>`).join('')}<p class="r" id="mcR${i}"></p></div>`).join('')}</div><p id="mcScore" class="tag">0 von ${SELFTEST.length} richtig</p>`;
W.selftest = () => mcHTML();
W['gallery-rest'] = () => legend() + `<div class="cards">${ARTISTS.filter(a => a.group !== 'haupt').map(a => artistCard(a, true)).join('')}</div>`;
W.who = () => `<ol class="who">${WHO.map((w, i) => `<li>${w[0]}<br><select data-who="${i}" aria-label="Künstler wählen"><option value="">– Künstler wählen –</option>${WHO_OPTIONS.map(o => `<option value="${o}" ${(S.who || {})[i] === o ? 'selected' : ''}>${A(o).name}</option>`).join('')}</select><span class="r" id="whoR${i}"></span></li>`).join('')}</ol><button class="primary" data-act="whoCheck">Prüfen</button> <span id="whoScore" class="r"></span>`;
W.detektivQ = () => `<ol>${DETEKTIV.map(d => `<li>${gloss(d[0])}</li>`).join('')}</ol>`;
W.lab = () => `<div class="lab" id="lab">
  <div class="labbox"><h3>Vergleich A: nur die Größe ändert sich</h3><p class="note">gleich: Abstand ${'20'} px · gleiche Farbe</p><div class="pair"><figure><canvas width="300" height="300" data-c="A1"></canvas><figcaption>A1: klein</figcaption></figure><figure><canvas width="300" height="300" data-c="A2"></canvas><figcaption>A2: <span id="aSz"></span></figcaption></figure></div><label>Punktgröße A2 <input type="range" min="2" max="10" step="1" value="8" id="aRange"></label><p id="aCov" class="note"></p></div>
  <div class="labbox"><h3>Vergleich B: nur der Abstand ändert sich</h3><p class="note">gleich: Punktgröße · gleiche Farbe</p><div class="pair"><figure><canvas width="300" height="300" data-c="B1"></canvas><figcaption>B1: eng</figcaption></figure><figure><canvas width="300" height="300" data-c="B2"></canvas><figcaption>B2: <span id="bSp"></span></figcaption></figure></div><label>Abstand B2 <input type="range" min="12" max="40" step="2" value="34" id="bRange"></label><p id="bCov" class="note"></p></div>
  </div><p><button data-act="far">🔭 Aus der Ferne ansehen</button></p><p class="note">Die Prozentzahl zeigt, wie viel der Fläche mit Farbe bedeckt ist.</p><div class="labq"><p><b>Was hast du herausgefunden?</b></p><p>A: Bei gleichem Abstand wirken <b>größere</b> Punkte … <button data-labq="A" data-v="dunkler">dunkler</button> <button data-labq="A" data-v="heller">heller</button> <span class="r" id="labA"></span></p><p>B: Bei gleicher Punktgröße wirkt ein <b>engerer</b> Abstand … <button data-labq="B" data-v="dunkler">dunkler</button> <button data-labq="B" data-v="heller">heller</button> <span class="r" id="labB"></span></p></div>`;
function drawDots(cv, r, sp) {
  const x = cv.getContext('2d'); const W2 = cv.width; x.fillStyle = '#fff'; x.fillRect(0, 0, W2, W2); x.fillStyle = '#e63946';
  for (let yy = sp / 2; yy < W2; yy += sp) for (let xx = sp / 2; xx < W2; xx += sp) { x.beginPath(); x.arc(xx, yy, r, 0, Math.PI * 2); x.fill(); }
}
const cov = (r, sp) => Math.min(100, Math.round(100 * Math.PI * r * r / (sp * sp)));
function labDraw() {
  const lab = $('#lab'); if (!lab) return; const k = 2; // Canvas 300px = Anzeige 150px
  const aR = +$('#aRange').value, bS = +$('#bRange').value;
  drawDots($('canvas[data-c=A1]', lab), 3 * k, 20 * k); drawDots($('canvas[data-c=A2]', lab), aR * k, 20 * k);
  drawDots($('canvas[data-c=B1]', lab), 4 * k, 14 * k); drawDots($('canvas[data-c=B2]', lab), 4 * k, bS * k);
  $('#aSz').textContent = aR > 3 ? 'größer' : aR < 3 ? 'kleiner' : 'gleich groß';
  $('#bSp').textContent = bS > 14 ? 'weiter' : bS < 14 ? 'enger' : 'gleich';
  $('#aCov').textContent = `Farbanteil A1: ${cov(3, 20)} % · A2: ${cov(aR, 20)} %`;
  $('#bCov').textContent = `Farbanteil B1: ${cov(4, 14)} % · B2: ${cov(4, bS)} %`;
}
W.oldenburg = () => { const o = S.old || { obj: 'eis', place: 'platz', h: 12 };
  return `<div class="grid2"><div><label>Gegenstand <select id="oObj">${Object.entries(MOTIFS).map(([k, m]) => `<option value="${k}" ${o.obj === k ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label><br><label>Ort <select id="oPlace"><option value="platz" ${o.place === 'platz' ? 'selected' : ''}>auf einem Platz</option><option value="dach" ${o.place === 'dach' ? 'selected' : ''}>auf einem Dach</option><option value="park" ${o.place === 'park' ? 'selected' : ''}>im Park</option></select></label><br><label>Höhe: <span id="oH">${o.h}</span> m <input type="range" id="oRange" min="1" max="20" value="${o.h}"></label><p id="oTxt" class="easy"></p></div><div class="city" id="oScene"></div></div>`; };
function oldDraw() {
  const sc = $('#oScene'); if (!sc) return; const obj = $('#oObj').value, pl = $('#oPlace').value, h = +$('#oRange').value; S.old = { obj, place: pl, h }; save();
  $('#oH').textContent = h; const ppm = 14, ground = 330; // 1 m = 14 px
  const roof = 330 - 9 * ppm; const baseY = pl === 'dach' ? roof : ground; const cx = pl === 'dach' ? 420 : 250;
  const s = h * ppm / 180; // Motiv ~180 von 200 Einheiten hoch
  const person = (x) => `<g transform="translate(${x} ${ground})"><circle cx="0" cy="${-1.75 * ppm + 4}" r="4" fill="#111"/><path d="M0 ${-1.75 * ppm + 8} V${-0.9 * ppm} M0 ${-0.9 * ppm} L-4 0 M0 ${-0.9 * ppm} L4 0 M-6 ${-1.3 * ppm} H6" stroke="#111" stroke-width="3"/></g>`;
  const trees = pl === 'park' ? [60, 120, 520, 580].map(x => `<rect x="${x - 4}" y="${ground - 50}" width="8" height="50" fill="#8b5a2b"/><circle cx="${x}" cy="${ground - 62}" r="26" fill="#2bb673" stroke="#111" stroke-width="3"/>`).join('') : '';
  const bld = `<rect x="350" y="${roof}" width="140" height="${9 * ppm}" fill="#c9c9c9" stroke="#111" stroke-width="4"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${362 + c * 32}" y="${roof + 14 + r * 38}" width="18" height="22" fill="#9ad0ff" stroke="#111" stroke-width="2"/>`).join('')).join('')}<rect x="40" y="${ground - 6 * ppm}" width="90" height="${6 * ppm}" fill="#e9e7e2" stroke="#111" stroke-width="4"/>`;
  sc.innerHTML = `<svg viewBox="0 0 600 360" role="img" aria-label="Stadt mit riesigem Gegenstand"><rect width="600" height="360" fill="#bfe9ff"/><rect y="${ground}" width="600" height="30" fill="#777"/>${bld}${trees}<g transform="translate(${cx} ${baseY}) scale(${s}) translate(-100 -190)">${motifSVG(obj, { a: '#ff4fa3', b: '#ffd60a', c: '#1d4ed8' })}</g>${person(180)}<text x="180" y="${ground + 22}" text-anchor="middle" font-size="14" font-family="Atkinson">Mensch 1,75 m</text></svg>`;
  $('#oTxt').innerHTML = `Dein(e) <b>${MOTIFS[obj].name}</b> ist <b>${h} m</b> hoch – etwa <b>${Math.max(1, Math.round(h / 1.75))}-mal</b> so hoch wie ein Mensch. Wie wirkt ein Alltagsgegenstand, wenn er so groß ist?`;
}
W.planner1 = () => { const p = S.plan || {};
  return `<div class="grid2"><label>Mein Motiv <select id="pMotif">${['', 'Mickey Mouse', 'eigene Comicfigur', 'Sneaker', 'Kopfhörer', 'Gaming-Controller', 'Getränkedose', 'Donut', 'Eistüte', 'anderes Essen', 'anderer Gegenstand'].map(m => `<option ${p.motif === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label><label>Genauer (optional) <input id="pDetail" value="${esc(p.detail || '')}" placeholder="z. B. mein Lieblings-Sneaker"></label><label>Text oder Lautwort <input id="pText" value="${esc(p.text || '')}" placeholder="z. B. WOW!"></label><label>Rasterpunkte kommen … <select id="pDots">${['', 'auf den Hintergrund', 'ins Motiv', 'auf beides'].map(m => `<option ${p.dots === m ? 'selected' : ''}>${m}</option>`).join('')}</select></label></div><label>Meine eigene Idee <input id="pIdea" value="${esc(p.idea || '')}" placeholder="z. B. Strahlen im Hintergrund, Motiv mit Sonnenbrille"></label><p class="note">Wird automatisch gespeichert.</p><button data-act="printPlan">🖨️ Gestaltungsplan drucken</button>`; };
W.contrast = () => `<div class="grid2"><div><h3>Komplementärkontrast</h3><p>Zwei Farben, die sich im Farbkreis gegenüberliegen. Nebeneinander leuchten sie besonders stark.</p>${COMP.map(p => `<span class="swatch"><i style="background:${p[0]}"></i> + <i style="background:${p[1]}"></i></span>`).join('')}<p class="note">Rot–Grün · Blau–Orange · Gelb–Violett</p></div><div><h3>Hell-Dunkel-Kontrast</h3><p>Eine helle Farbe neben einer dunklen. So hebt sich dein Motiv klar ab.</p><span class="swatch"><i style="background:#ffd60a"></i> + <i style="background:#111"></i></span><span class="swatch"><i style="background:#fff"></i> + <i style="background:#1d4ed8"></i></span><p class="note">Auch dunkle Farben können gut sein – wenn du sie bewusst einsetzt.</p></div></div>`;
W.farblabor = () => { const F = S.farb || (S.farb = { motif: 'sneaker', sel: 0, target: 'bg', fav: null, tiles: [{ bg: '#1d4ed8', a: '#ff8c1a', b: '#ffffff', c: '#111111' }, { bg: '#ffd60a', a: '#7b2cbf', b: '#ffffff', c: '#111111' }, { bg: '#e63946', a: '#2bb673', b: '#ffffff', c: '#111111' }, { bg: '#ffffff', a: '#111111', b: '#ffd60a', c: '#e63946' }] });
  return `<div class="grid2"><div><label>Motiv <select id="fMotif">${Object.entries(MOTIFS).map(([k, m]) => `<option value="${k}" ${F.motif === k ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label><p><b>1. Tippe ein Feld an.</b> <b>2. Wähle, was du färben willst.</b> <b>3. Tippe eine Farbe.</b></p><div class="targets">${[['bg', 'Hintergrund'], ['a', 'Farbe 1'], ['b', 'Farbe 2'], ['c', 'Farbe 3']].map(t => `<button data-target="${t[0]}" aria-pressed="${F.target === t[0]}">${t[1]}</button>`).join('')}</div><div class="pal">${PAL.map(p => `<button data-col="${p[1]}" style="background:${p[1]}" aria-label="${p[0]}" title="${p[0]}"></button>`).join('')}</div><div id="fBadges" class="badges"></div><button data-act="fav">⭐ Dieses Feld ist mein Favorit</button></div><div class="tiles" id="fTiles"></div></div>`; };
function lum(h) { const v = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4)); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }
const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05); };
const isComp = (a, b) => COMP.some(p => (p[0] === a && p[1] === b) || (p[1] === a && p[0] === b));
function farbDraw() {
  const box = $('#fTiles'); if (!box) return; const F = S.farb;
  box.innerHTML = F.tiles.map((t, i) => `<div class="tile ${F.sel === i ? 'sel' : ''}" data-tile="${i}" style="background:${t.bg}" role="button" aria-label="Feld ${i + 1}" tabindex="0"><svg viewBox="0 0 200 200">${motifSVG(F.motif, t)}</svg>${F.fav === i ? '<span class="fav">⭐</span>' : ''}</div>`).join('');
  const t = F.tiles[F.sel], r = ratio(t.bg, t.a), comp = isComp(t.bg, t.a);
  $('#fBadges').innerHTML = `<span class="badge ${comp ? 'yes' : ''}">${comp ? '✔' : '–'} Komplementärkontrast (Hintergrund/Farbe 1)</span><span class="badge ${r >= 3 ? 'yes' : ''}">${r >= 3 ? '✔ starker' : r >= 1.8 ? '◐ mittlerer' : '✘ schwacher'} Hell-Dunkel-Kontrast</span>`;
  $$('.targets button').forEach(b => b.setAttribute('aria-pressed', b.dataset.target === F.target));
  if ((comp || r >= 4.5) && !S.contrastFound && F.touched) S.contrastFound = true;
  save();
}
const CHECK7 = ['Hauptmotiv groß und deutlich', 'Kräftige Farben und ein bewusster Kontrast', 'Kräftige Konturen geplant', 'Rasterpunkte an einer bestimmten Stelle', 'Schriftzug oder Sprechblase', 'Hintergrund geplant', 'Eine eigene Idee'];
W.entwurfcheck = () => `<div class="checks">${CHECK7.map((c, i) => `<label><input type="checkbox" data-ec="${i}" ${(S.ec || {})[i] ? 'checked' : ''}> ${c}</label>`).join('')}</div>`;
W.rubricView = () => RUBRIC.map((r, i) => `<details class="rub"><summary>${i + 1}. ${r[0]} (0–5 Punkte)</summary><ol reversed start="5">${r[1].map(d => `<li>${d}</li>`).join('')}</ol></details>`).join('') + `<p class="note">Erlaubte Hilfen und Vorlagen führen nicht zu Punktabzug.</p><a class="btn" href="druck/14_Bewertungsbogen_MAKE_IT_POP.pdf" target="_blank">📄 Bewertungsbogen (PDF)</a>`;
W.certificate = () => { const miss = LESSONS.filter(l => l.n < 8 && !lessonDone(l.n)).map(l => l.n);
  return miss.length ? `<p class="easy">Noch offen: Stunde ${miss.join(', ')}. Schließe sie ab, dann bekommst du deine Urkunde.</p>` : `<div class="cert" id="cert"><div class="pow">POP!</div><h2>Urkunde</h2><p>Das Pop-Art-Studio bestätigt:</p><div class="nm">${esc(S.name || 'Dein Name')}</div><p>ist jetzt <b>Pop-Art-Profi</b>.</p><p class="note">${new Date().toLocaleDateString('de-DE')}</p></div><p><label>Dein Name <input id="certName" value="${esc(S.name || '')}"></label></p><button data-act="printCert">🖨️ Urkunde drucken</button>`; };

/* ===== Fortschritt an Ergebnisse binden ===== */
const REQ = { sb: () => S.sb, who: () => S.whoAll, lab: () => S.labA === 'dunkler' && S.labB === 'dunkler', plan: () => S.plan && S.plan.motif && S.plan.text, fav: () => S.farb && S.farb.fav !== null && S.farb.fav !== undefined, ec: () => S.ec && Object.values(S.ec).filter(Boolean).length === 7, baro2: () => !!S.baro2, quiz: () => quizAll(), sol: k => S.sol && S.sol[k] };
const REQMSG = { sb: 'Mach zuerst dein Sofortbild (oder „Beispiel ohne Foto“).', who: 'Ordne zuerst alle 10 Werke richtig zu und tippe auf „Prüfen“.', lab: 'Beantworte zuerst die beiden Fragen unter dem Labor richtig.', plan: 'Trage zuerst dein Motiv und deinen Text im Gestaltungsplaner ein.', fav: 'Markiere zuerst einen Favoriten im Farblabor (⭐).', ec: 'Hake zuerst alle 7 Punkte im Entwurf-Check ab.', baro2: 'Stimme zuerst im Meinungsbarometer ab.', quiz: 'Beantworte zuerst alle Fragen richtig.', sol: 'Öffne zuerst die Lösung und vergleiche.' };
function stepOf(k) { const [n, i] = k.split('-').map(Number); return LESSONS[n - 1].steps[i]; }
function markStep(k, val, sec) { S.steps[k] = val; save(); sec.classList.toggle('done', val); const b = $('.donebtn', sec); b.setAttribute('aria-pressed', val); b.textContent = val ? '✔ Erledigt' : '☐ Erledigt'; $('.confirm', sec).hidden = true; updateTop(); if (val) { const nx = sec.nextElementSibling; if (nx) nx.scrollIntoView({ behavior: 'smooth', block: 'start' }); toast('Super! Weiter geht’s.'); } }

const GUIMG = {"pass": "<svg viewBox=\"0 0 80 60\"><rect x=\"14\" y=\"6\" width=\"52\" height=\"48\" rx=\"4\" fill=\"#ffd60a\" stroke=\"#111\" stroke-width=\"3\"/><text x=\"40\" y=\"26\" font-size=\"10\" text-anchor=\"middle\" font-family=\"Anton,Impact\">POP-PASS</text><text x=\"40\" y=\"44\" font-size=\"14\" text-anchor=\"middle\">★★★</text></svg>", "skript": "<svg viewBox=\"0 0 80 60\"><path d=\"M10 10 h28 v42 h-28z M42 10 h28 v42 h-28z\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"3\"/><path d=\"M16 20h16M16 28h16M16 36h12M48 20h16M48 28h16M48 36h12\" stroke=\"#1d4ed8\" stroke-width=\"2\"/></svg>", "help": "<svg viewBox=\"0 0 80 60\"><rect x=\"6\" y=\"16\" width=\"68\" height=\"28\" rx=\"14\" fill=\"#ffd60a\" stroke=\"#111\" stroke-width=\"3\"/><text x=\"40\" y=\"35\" font-size=\"11\" text-anchor=\"middle\" font-family=\"Bangers,Impact\">🆘 HELP BOX</text></svg>", "check": "<svg viewBox=\"0 0 80 60\"><rect x=\"6\" y=\"14\" width=\"68\" height=\"24\" rx=\"8\" fill=\"#e8f8ef\" stroke=\"#111\" stroke-width=\"2.5\"/><text x=\"40\" y=\"30\" font-size=\"9\" text-anchor=\"middle\" font-weight=\"700\">✅ Lösung zeigen</text><rect x=\"20\" y=\"44\" width=\"40\" height=\"6\" rx=\"3\" fill=\"#2bb673\" stroke=\"#111\"/></svg>", "prog": "<svg viewBox=\"0 0 80 60\"><rect x=\"6\" y=\"10\" width=\"68\" height=\"10\" rx=\"5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2\"/><rect x=\"7\" y=\"11\" width=\"34\" height=\"8\" rx=\"4\" fill=\"#ff4fa3\"/><rect x=\"6\" y=\"30\" width=\"40\" height=\"18\" rx=\"6\" fill=\"#2bb673\" stroke=\"#111\" stroke-width=\"2\"/><text x=\"26\" y=\"43\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">✔ Erledigt</text><circle cx=\"62\" cy=\"40\" r=\"10\" fill=\"none\" stroke=\"#e63946\" stroke-width=\"3\"/><text x=\"62\" y=\"44\" font-size=\"10\" text-anchor=\"middle\" fill=\"#e63946\">★</text></svg>"};
const GUIDE = [['pass', 'Pop-Pass', 'Dein Heft auf Papier. Hier schreibst und zeichnest du deine Ergebnisse. Immer mitbringen!'], ['skript', 'Lernskript', 'Hier steht das Wissen für den Quali. Auf Papier und im QUALI HUB – auch zum Vorlesen.'], ['help', 'HELP BOX', 'Unten rechts. Hier findest du Hilfe, Wörter, Vorlagen und was du tust, wenn du nicht weiterkommst.'], ['check', 'Selbstkontrolle', 'Öffne „Lösung zeigen“. Vergleiche. Verbessere mit dem grünen Stift.'], ['prog', 'Lernfortschritt', 'Tippe „Erledigt“, wenn dein Ergebnis fertig ist. Der Balken oben wächst. Für jede Stunde gibt es einen Stempel.']];
function armed(btn) { if (btn.dataset.armed) { delete btn.dataset.armed; return true; } btn.dataset.armed = '1'; const old = btn.textContent; btn.textContent = '⚠️ Wirklich? Zum Löschen noch einmal tippen'; setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = old; } }, 6000); return false; }
/* ===== Seiten ===== */
function pageStart() {
  const name = S.name || '';
  return `<div class="t0"><section class="hero"><div class="txt"><span class="num">KUNST · 9. KLASSE · 8 STUNDEN</span><h1>POP ART STUDIO</h1><p class="sub">Willkommen im Team, Nachwuchsdesigner! Hier lernst du die Pop Art kennen – und gestaltest dein eigenes Pop-Art-Kunstwerk: <b>MAKE IT POP!</b></p><div class="meta"><span class="tag">🎯 gleicher Weg für alle</span><span class="tag">🆘 HELP BOX bei Bedarf</span><span class="tag">📘 QUALI HUB</span></div></div><div class="art">${heroArt(0)}<span class="credit">✏️ Illustration des Pop-Art-Studios</span></div></section>
  <section class="card"><h2>📖 So arbeitest du im Pop-Art-Studio ${sayBtn('So arbeitest du im Pop-Art-Studio. ' + GUIDE.map(g => g[1] + ': ' + g[2]).join(' '))}</h2><div class="guide">${GUIDE.map(g => `<div class="gitem">${GUIMG[g[0]]}<b>${g[1]}</b><p>${g[2]}</p></div>`).join('')}</div><h3 style="margin-top:14px">So läuft jede Stunde</h3><ol class="flow"><li>🎯 Ziel lesen</li><li>🧰 Material holen</li><li>1️⃣ Schritte der Reihe nach machen</li><li>✅ „Fertig, wenn …“ prüfen</li><li>☐ „Erledigt“ tippen</li><li>🏁 Stunde abschließen</li></ol><p class="easy">🔊 = vorlesen lassen (Kopfhörer!) · <button type="button" class="gl" data-gl="6">unterstrichene Wörter</button> antippen = Erklärung · 🆘 HELP BOX unten rechts = Hilfe, wenn du nicht weiterkommst.</p><p><label>Dein Vorname (bleibt nur auf diesem Gerät) <input id="nameIn" value="${esc(name)}" autocomplete="off"></label></p><p><button type="button" data-act="newStudent">🔄 Neue Person an diesem iPad (alles löschen)</button> <span class="note">Nur benutzen, wenn ein anderer Schüler dieses iPad bekommt.</span></p>${storageOK ? '' : '<p class="easy">⚠️ Dieser Browser speichert nichts. Schreibe deine Ergebnisse im Pop-Pass auf Papier – das ist sowieso dein Nachweis.</p>'}</section>
  <section class="card"><h2>Die 8 Stunden</h2><div class="tiles8">${LESSONS.map(l => `<a class="ltile ${l.theme}" href="#s${l.n}"><div class="ph" style="background:var(--c1)">${heroArt(l.n)}</div><div class="tx"><b>${l.n} · ${l.title}</b><span class="st">${lessonDone(l.n) ? '✅ abgeschlossen' : `${l.steps.filter((s, i) => S.steps[l.n + '-' + i]).length}/${l.steps.length} Schritte`}</span></div></a>`).join('')}</div></section>
  <section class="card"><h2>🎫 Mein Pop-Pass</h2><p class="tag" style="font-size:18px">🎖️ Dein Rang im Studio: <b>&nbsp;${level()}</b></p><p>Für jede abgeschlossene Stunde bekommst du einen Stempel und steigst auf: Praktikant/in → Junior-Designer/in → Designer/in → Senior-Designer/in → Art Director. Den Pop-Pass auf Papier füllst du nebenbei aus.</p><div class="stamps">${LESSONS.map(l => `<a href="#s${l.n}" class="${lessonDone(l.n) ? 'ok' : ''}"><span class="s">${lessonDone(l.n) ? '★' : l.n}</span>${l.title}</a>`).join('')}</div><h3 style="margin-top:18px">🏅 Meine Abzeichen</h3><div class="badgegrid">${BADGES.map(b => `<div class="bdg ${(S.badges || {})[b[0]] ? 'got' : ''}"><span>${b[1]}</span><b>${b[2]}</b><small>${b[3]}</small></div>`).join('')}</div><p><a class="btn" href="druck/12_PopPass_Portfolio.pdf" target="_blank">📄 Pop-Pass zum Drucken</a></p></section>
  <section class="card" style="background:var(--yel)"><h2>🌍 Pop Art ist überall ${sayBtn('Pop Art ist überall. ' + EVERYWHERE.join('. '))}</h2><p>Die Ideen der Pop Art findest du heute noch in deinem Alltag:</p><ul>${EVERYWHERE.map(e => `<li>${gloss(e)}</li>`).join('')}</ul><p class="note" style="color:#111">Halte Ausschau: Wo siehst du diese Woche Pop Art?</p></section>
  <section class="card"><h2>Bilder in dieser Lernwelt</h2><p class="orig">🏛️ <b>Original-Kunstwerke</b> siehst du nur über Links zu Museen. Sie sind urheberrechtlich geschützt.<br>✏️ <b>Illustrationen</b> sind Gestaltungsbeispiele des Pop-Art-Studios – keine Original-Kunstwerke.</p></section></div>`;
}
function prevOpen(n) {
  if (n < 2) return ''; const P = LESSONS[n - 2]; const open = P.steps.map((s0, i) => S.steps[(n - 1) + '-' + i] ? null : i + 1).filter(Boolean);
  if (!open.length) return '';
  return `<section class="card" style="background:#fff3c4"><h3>⚠️ Aus Stunde ${n - 1} ist noch etwas offen: Schritt ${open.join(', ')}</h3><p>${gloss(P.notdone || '')} ${sayBtn(P.notdone || '')}</p><a class="btn" href="#s${n - 1}">← Zu Stunde ${n - 1}</a></section>`;
}
function pageLesson(n) {
  const L = LESSONS[n - 1]; const sum = L.intro.min + L.steps.reduce((s, x) => s + x.min, 0) + L.end.min;
  const steps = L.steps.map((st, i) => { const k = n + '-' + i, d = !!S.steps[k];
    return `<section class="card step ${d ? 'done' : ''}" id="st${i}" data-k="${k}"><div class="head"><div class="no">${i + 1}</div><h3>${st.icon} ${st.title}</h3><span class="time">⏱ ${st.min} Min.</span></div><div class="body"><p>${gloss(st.text)} ${sayBtn(st.text + ' Fertig, wenn: ' + st.done)}</p>${st.links ? `<div class="links">${st.links.map(linkBtn).join('')}</div>` : ''}${st.skript !== undefined ? `<details class="help"><summary>Lernskript Kapitel ${SKRIPT[st.skript].t} hier lesen</summary><div>${SKRIPT[st.skript].p.map(p => `<p>${gloss(p)}</p>`).join('')}${sayBtn(SKRIPT[st.skript].p.join(' '))}</div></details>` : ''}${st.widget ? `<div class="widget" data-w="${st.widget}">${W[st.widget]()}</div>` : ''}${st.stage ? `<details class="help more" open><summary>So kann es nach diesem Schritt aussehen</summary><div>${stageStrip(st.stage)}</div></details>` : ''}<div class="facts"><div class="fact"><b>📍 Ergebnis festhalten</b>${st.where}</div><div class="fact"><b>✅ Fertig, wenn …</b>${st.done}</div></div>${st.check ? stepCheck(st.check) : ''}${st.help ? `<details class="help"><summary>Hilfe zu diesem Schritt</summary><div><ul>${st.help.map(h => `<li>${gloss(h)}</li>`).join('')}</ul></div></details>` : ''}<div class="confirm" hidden><p>✅ <b>Prüfe kurz:</b> ${st.done} – stimmt das?</p><button class="primary" data-confirm="${k}">Ja, fertig</button> <button data-unconfirm>Noch nicht</button></div><div class="foot"><button class="donebtn" aria-pressed="${d}" data-step="${k}">${d ? '✔ Erledigt' : '☐ Erledigt'}</button><button data-timer="${st.min}" data-label="Schritt ${i + 1}">⏱ Timer ${st.min} Min.</button>${i < L.steps.length - 1 ? `<span class="note">Danach: Schritt ${i + 2}</span>` : '<span class="note">Danach: Abschluss</span>'}</div></div></section>`; }).join('');
  const allDone = L.steps.every((s, i) => S.steps[n + '-' + i]);
  return `<div class="${L.theme}"><section class="hero"><div class="txt"><span class="num">STUNDE ${n} VON 8</span><h1>${L.title}</h1><p class="sub">${L.sub}</p><div class="meta"><span class="tag">⏱ ${sum} Minuten</span><span class="tag">🧩 ${L.steps.length} Schritte</span></div></div><div class="art">${heroArt(n)}<span class="credit">✏️ Illustration</span></div></section>
  ${prevOpen(n)}<div class="grid2"><section class="card why"><h3>🎯 Darum geht’s heute ${sayBtn(L.goal + ' Warum? ' + L.why)}</h3><p>${gloss(L.goal)}</p><p><b>Warum?</b> ${gloss(L.why)}</p></section><section class="card mat"><h3>🧰 Das brauchst du</h3><ul>${L.material.map((m, i) => `<li><label><input type="checkbox" data-mat="${n}-${i}" ${S.mat[n + '-' + i] ? 'checked' : ''}> ${m}</label></li>`).join('')}</ul></section></div>
  ${n >= 4 && n <= 7 ? `<section class="card" style="background:var(--c2);color:${n === 4 ? '#111' : '#111'}"><h3>🎯 Dein Auftrag: ${AUFTRAG.title}</h3><p>${gloss(AUFTRAG.text)} ${sayBtn(AUFTRAG.text + ' ' + AUFTRAG.crit.join(', '))}</p><ul style="columns:2;column-gap:28px">${AUFTRAG.crit.map(c => `<li>${gloss(c)}</li>`).join('')}</ul><p class="note" style="color:#111">Genau diese Punkte stehen im Bewertungsbogen. Hilfen aus der HELP BOX sind erlaubt.</p></section>` : ''}
  <section class="card"><div class="head" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><h2 style="flex:1">🚀 Einstieg</h2><span class="tag">⏱ ${L.intro.min} Min.</span></div><p>${gloss(L.intro.text)} ${sayBtn(L.intro.text)}</p>${L.intro.links ? `<div class="links">${L.intro.links.map(linkBtn).join('')}</div>` : ''}${L.intro.widget ? `<div class="widget">${W[L.intro.widget]()}</div>` : ''}</section>
  ${steps}
  <section class="card" id="ende"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><h2 style="flex:1">🏁 Abschluss</h2><span class="tag">⏱ ${L.end.min} Min.</span></div><p>${gloss(L.end.text)} ${sayBtn(L.end.text)}</p>${L.end.check ? stepCheck(L.end.check) : ''}${L.end.widget ? `<div class="widget">${W[L.end.widget]()}</div>` : ''}<p>${allDone ? '' : '<span class="note">Noch nicht alle Schritte sind erledigt. „Stunde abschließen“ geht erst, wenn alle Schritte erledigt sind.</span>'}</p>${L.notdone ? `<details class="help"><summary>Nicht fertig geworden? So geht es weiter</summary><div><p>${gloss(L.notdone)} ${sayBtn(L.notdone)}</p></div></details>` : ''}<p><button class="primary" data-finish="${n}">${lessonDone(n) ? '★ Stunde abgeschlossen' : '🏁 Stunde abschließen'}</button> ${n < 8 ? `<a class="btn" href="#s${n + 1}">Weiter: Stunde ${n + 1} →</a>` : '<a class="btn" href="#start">Zur Startseite</a>'} ${n > 1 ? `<a class="btn" href="#s${n - 1}">← Stunde ${n - 1}</a>` : '<a class="btn" href="#start">← Startseite</a>'}</p>${L.more ? `<details class="help"><summary>Schon fertig? (freiwillig, ohne Bewertung)</summary><div><p>${L.more}</p>${L.endWidget ? W[L.endWidget]() : ''}</div></details>` : ''}</section></div>`;
}
function pageQuali(tab) {
  tab = tab || 'skript';
  const T = { skript: '📘 Lernskript', kuenstler: '⭐ Künstler', karten: '🃏 Lernkarten', who: '🕵️ Wer hat’s gemacht?', test: '🏆 Selbsttest', werke: '🏛️ Originale' };
  let body = '';
  if (tab === 'skript') body = `<p><a class="btn" href="druck/10_Quali_Lernskript_PopArt.pdf" target="_blank">📄 Lernskript als PDF</a></p>` + SKRIPT.map((c, i) => `<details class="chap"><summary>${c.t}</summary><div><p>${sayBtn(c.t + '. ' + c.p.join(' '))} <span class="note">Vorlesen</span></p>${c.p.map(p => `<p>${gloss(p)}</p>`).join('')}<details class="help"><summary>Einfache Sprache</summary><div><p class="easy">${gloss(c.easy)} ${sayBtn(c.easy)}</p></div></details><h3 style="margin-top:12px">🧠 Teste dich</h3>${c.q.map(q => `<div class="q"><p><b>${q[0]}</b></p><details class="sol"><summary>Lösung zeigen</summary><div><p>${q[1]}</p></div></details></div>`).join('')}</div></details>`).join('');
  if (tab === 'kuenstler') body = legend() + `<div class="cards">${ARTISTS.map(a => artistCard(a)).join('')}</div>`;
  if (tab === 'karten') body = cards(TERMS);
  if (tab === 'who') body = `<div class="widget" data-w="who">${W.who()}</div>`;
  if (tab === 'test') body = mcHTML();
  if (tab === 'werke') body = `<p class="orig">Diese Werke sind urheberrechtlich geschützt. Deshalb siehst du sie nur über Links auf den Seiten der Museen.</p><div class="links" style="flex-direction:column;align-items:flex-start">${['zoom', 'nga', 'soup', 'store', 'paolozzi'].map(linkBtn).join('')}</div><p class="note">Hamilton „Just what is it …?“ (1956) hängt in der Kunsthalle Tübingen.</p>`;
  return `<div class="t2"><section class="hero" style="min-height:200px"><div class="txt"><span class="num">IMMER ERREICHBAR</span><h1>QUALI HUB</h1><p class="sub">Alles, was du für die Prüfung wissen musst.</p></div><div class="art">${heroArt(2)}</div></section><div class="tabs" role="tablist">${Object.entries(T).map(([k, v]) => `<button role="tab" aria-selected="${k === tab}" data-tab="${k}">${v}</button>`).join('')}</div><section class="card">${body}</section></div>`;
}
function pageTeacher() {
  if (!S.teacherOK) return `<section class="card"><h2>👩‍🏫 Lehrkraftbereich</h2><p>Bitte Zugangswort eingeben (siehe README). <span class="note">Hinweis: Dies ist kein Datenschutz-Schutz, nur eine Hürde für Schüler.</span></p><input id="tPw" type="password" autocomplete="off"><p><button class="primary" data-act="tLogin">Öffnen</button></p></section>`;
  const rub = S.rub || {};
  return `<section class="card"><h2>👩‍🏫 Lehrkraftbereich</h2><p><button data-act="tLogout">Abmelden</button></p></section>
  <section class="card"><h2>Stundenübersicht</h2><div style="overflow-x:auto"><table class="tbl"><tr><th>Std.</th><th>Thema</th><th>Min.</th><th>Hinweis</th></tr>${LESSONS.map(l => `<tr><td>${l.n}</td><td>${l.title}</td><td>${l.intro.min + l.steps.reduce((s, x) => s + x.min, 0) + l.end.min}</td><td>${l.teacher}</td></tr>`).join('')}</table></div></section>
  <section class="card"><h2>Bewertungsrechner MAKE IT POP!</h2><label>Name <input id="rName" value="${esc(rub.name || '')}"></label>${RUBRIC.map((r, i) => `<div class="rub" style="padding:10px 14px"><b>${i + 1}. ${r[0]}</b><select data-rub="${i}">${[5, 4, 3, 2, 1, 0].map((p, j) => `<option value="${p}" ${+(rub[i] ?? -1) === p ? 'selected' : ''}>${p} P. – ${r[1][j]}</option>`).join('')}<option value="" ${rub[i] === undefined ? 'selected' : ''}>– noch nicht bewertet –</option></select></div>`).join('')}<p class="tag" id="rSum">Summe: – / 35</p> <button data-act="rReset">Neue Bewertung</button> <button data-act="printRub">🖨️ Drucken</button></section>
  <section class="card"><h2>Musterlösungen</h2>${sol('Lernskript – Teste dich', SKRIPT.map(c => `<p><b>${c.t}</b></p><ol>${c.q.map(q => `<li>${q[0]} – <i>${q[1]}</i></li>`).join('')}</ol>`).join(''))}${sol('Künstlertabellen (Std. 2)', SOL.artists())}${sol('Wer hat’s gemacht?', `<ol>${WHO.map(w => `<li>${w[0]} → <b>${A(w[1]).name}</b></li>`).join('')}</ol>`)}${sol('Detektiv-Fragen (Std. 3)', SOL.detektiv())}${sol('Rasterpunkt-Labor (Std. 3)', SOL.lab())}${sol('Selbsttest', `<ol>${SELFTEST.map(q => `<li>${q[0]} <b>${q[1][q[2]]}</b></li>`).join('')}</ol>`)}</section>
  <section class="card"><h2>Druckmaterialien</h2><div class="links" style="flex-direction:column;align-items:flex-start">${[['10_Quali_Lernskript_PopArt', 'Quali-Lernskript'], ['11_Musterloesungen_Lernskript_und_PopPass', 'Musterlösungen Lernskript und Pop-Pass'], ['12_PopPass_Portfolio', 'Pop-Pass mit Entwurfsblatt'], ['13_Vorlagen_Motive_Sprechblasen_Schilder', 'Vorlagen und Ausstellungsschilder'], ['14_Bewertungsbogen_MAKE_IT_POP', 'Bewertungsbogen']].map(d => `<span><a class="btn" href="druck/${d[0]}.pdf" target="_blank">📄 ${d[1]} (PDF)</a> <a class="btn" href="druck/${d[0]}.docx">Word</a></span>`).join('')}</div></section>
  <section class="card"><h2>Daten auf diesem Gerät</h2><p>Alle Eingaben liegen nur im Browser dieses Geräts (localStorage). Es werden keine Daten übertragen.</p><button data-act="reset">🗑️ Alle Daten auf diesem Gerät löschen</button></section>`;
}

/* ===== Render & Routing ===== */
function render() {
  const h = location.hash.replace('#', '') || 'start'; let html = '', n = 0, help = null;
  if (/^s[1-8]$/.test(h)) { n = +h[1]; html = pageLesson(n); help = LESSONS[n - 1].helpbox; }
  else if (h.startsWith('quali')) { html = pageQuali(h.split('-')[1]); help = ['easyArtists', 'words']; }
  else if (h === 'lehrkraft') html = pageTeacher();
  else html = pageStart();
  $('#main').innerHTML = html; window.scrollTo(0, 0);
  $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h || (h.startsWith('quali') && a.getAttribute('href') === '#quali')));
  $('#helpFab').style.display = ''; $('#helpFab').onclick = () => openHelp(help || []);
  const th = n ? LESSONS[n - 1].theme : (h.startsWith('quali') ? 't2' : 't0'); document.querySelector('.top').className = 'top ' + th;
  updateTop(); afterRender();
  document.title = (n ? `Stunde ${n}: ${LESSONS[n - 1].title} – ` : h.startsWith('quali') ? 'QUALI HUB – ' : '') + 'Pop-Art-Studio';
}
function afterRender() { labDraw(); oldDraw(); farbDraw(); mcRestore(); rubSum(); }
function mcRestore() { const t = S.test || {}; Object.entries(t).forEach(([i, j]) => markMC(+i, +j, false)); mcScore(); }
function markMC(i, j) { const q = SELFTEST[i], box = $(`.mc[data-q="${i}"]`); if (!box) return; $$('button', box).forEach((b, k) => { b.classList.remove('right', 'wrong'); if (k === q[2] && j === q[2]) b.classList.add('right'); if (k === j && j !== q[2]) b.classList.add('wrong'); }); $('#mcR' + i).textContent = j === q[2] ? '✔ Richtig!' : '✘ Noch nicht – versuche es noch einmal. Tipp: QUALI HUB → Lernskript.'; }
function mcScore() { const t = S.test || {}; const r = Object.entries(t).filter(([i, j]) => SELFTEST[i][2] === +j).length; const el = $('#mcScore'); if (el) el.textContent = `${r} von ${SELFTEST.length} richtig`; }
function rubSum() { const el = $('#rSum'); if (!el) return; const r = S.rub || {}; const v = [0, 1, 2, 3, 4, 5, 6].map(i => r[i]).filter(x => x !== undefined && x !== ''); el.textContent = v.length === 7 ? `Summe: ${v.reduce((a, b) => a + +b, 0)} / 35` : `Summe: – / 35 (${v.length} von 7 Kriterien bewertet)`; }
function printNode(html) { const pa = $('#printarea'); pa.innerHTML = html; document.body.classList.add('printing'); try { window.print(); } catch (e) {} setTimeout(() => document.body.classList.remove('printing'), 500); toast('Kein Druckfenster? Dann nutze die PDF-Vorlage oder mach ein Bildschirmfoto.'); }

/* ===== Ereignisse ===== */
document.addEventListener('click', e => {
  if (!e.target.closest('#glpop,.gl')) $('#glpop').classList.remove('on');
  const t = e.target.closest('button,[data-tile],.flip'); if (!t) return;
  if (t.classList.contains('gl')) { showGloss(t); return; }
  if (t.classList.contains('x') && t.closest('#glpop')) { $('#glpop').classList.remove('on'); return; }
  if (t.dataset.say !== undefined) { speak(t.dataset.say, t); return; }
  if (t.classList.contains('flip')) { t.classList.toggle('on'); return; }
  if (t.dataset.step) { const k = t.dataset.step, sec = t.closest('.step'), st = stepOf(k); if (S.steps[k]) { markStep(k, false, sec); return; } if (st.req && !REQ[st.req](k)) { toast(REQMSG[st.req]); return; } if (st.req) { markStep(k, true, sec); return; } const c = $('.confirm', sec); c.hidden = false; c.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  if (t.dataset.confirm) { markStep(t.dataset.confirm, true, t.closest('.step')); return; }
  if (t.dataset.unconfirm !== undefined) { t.closest('.confirm').hidden = true; toast('Kein Problem – mach in Ruhe weiter.'); return; }
  if (t.dataset.labq) { const q = t.dataset.labq, v = t.dataset.v; S['lab' + q] = v; save(); $('#lab' + q).textContent = v === 'dunkler' ? '✔ Richtig! Mehr Farbe, weniger Weiß.' : '✘ Schau noch einmal auf die Prozentzahl.'; return; }
  if (t.dataset.timer) { startTimer(+t.dataset.timer, t.dataset.label); return; }
  if (t.dataset.finish) { const n = +t.dataset.finish; const open = LESSONS[n - 1].steps.map((x, i) => S.steps[n + '-' + i] ? null : i + 1).filter(Boolean); if (open.length && !S.done[n]) { toast('Noch offen: Schritt ' + open.join(', ')); return; } S.done[n] = true; save(); toast('★ Stempel für Stunde ' + n + '!'); render(); location.hash = '#s' + n; setTimeout(() => $('#ende') && $('#ende').scrollIntoView(), 50); return; }
  if (t.closest('[data-baro]')) { const k = t.closest('[data-baro]').dataset.baro; S[k] = t.dataset.v; save(); $$('button', t.parentElement).forEach(b => b.setAttribute('aria-pressed', b === t)); const c = $('#baroCmp'); if (c && S.baro1) c.innerHTML = `<p class="easy">${S.baro1 === S.baro2 ? 'Deine Meinung ist gleich geblieben.' : `Deine Meinung hat sich geändert: von <b>${esc(S.baro1)}</b> zu <b>${esc(S.baro2)}</b>.`} Begründe im Pop-Pass.</p>`; return; }
  if (t.dataset.tab) { location.hash = '#quali-' + t.dataset.tab; return; }
  if (t.dataset.mc) { const [i, j] = t.dataset.mc.split('-').map(Number); S.test = S.test || {}; S.test[i] = j; save(); markMC(i, j); mcScore(); return; }
  if (t.dataset.target) { S.farb.target = t.dataset.target; farbDraw(); return; }
  if (t.dataset.col) { const F = S.farb; F.tiles[F.sel][F.target] = t.dataset.col; F.touched = true; farbDraw(); return; }
  if (t.dataset.tile !== undefined) { S.farb.sel = +t.dataset.tile; farbDraw(); return; }
  const act = t.dataset.act;
  if (act === 'sbDemo') { const sv = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400"><rect width="200" height="200" fill="#ffffff"/>${motifSVG('sneaker', { a: '#9a9a9a', b: '#d0d0d0', c: '#333333' })}</svg>`; sbLoad('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sv)); return; }
  if (act === 'sbSave') { const c = $('#sbOut'); try { const a = document.createElement('a'); a.download = 'mein-pop-art-sofortbild.png'; a.href = c.toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); toast('Nicht gespeichert? Dann mach ein Bildschirmfoto.'); } catch (er) { toast('Speichern ist hier nicht möglich – mach ein Bildschirmfoto.'); } return; }
  if (act === 'whoCheck') { let r = 0; WHO.forEach((w, i) => { const v = (S.who || {})[i]; const ok = v === w[1]; if (ok) r++; $('#whoR' + i).textContent = v ? (ok ? '✔' : '✘') : '?'; }); $('#whoScore').textContent = `${r} von 10 richtig${r === 10 ? ' – super!' : ''}`; if (r === 10) { S.whoAll = true; save(); } return; }
  if (act === 'far') { $('#lab').classList.toggle('far'); t.textContent = $('#lab').classList.contains('far') ? '🔍 Wieder nah ansehen' : '🔭 Aus der Ferne ansehen'; return; }
  if (act === 'fav') { S.farb.fav = S.farb.sel; farbDraw(); toast('⭐ Favorit gespeichert'); return; }
  if (act === 'printPlan') { const p = S.plan || {}, F = S.farb; const fav = F && F.fav !== null && F.fav !== undefined ? F.tiles[F.fav] : null; printNode(`<h1>Mein Gestaltungsplan – MAKE IT POP!</h1><p>Name: ${esc(S.name || '________')}</p><table class="tbl"><tr><td>Motiv</td><td>${esc(p.motif || '')} ${esc(p.detail || '')}</td></tr><tr><td>Text / Lautwort</td><td>${esc(p.text || '')}</td></tr><tr><td>Rasterpunkte</td><td>${esc(p.dots || '')}</td></tr><tr><td>Eigene Idee</td><td>${esc(p.idea || '')}</td></tr></table>${fav ? `<p>Favorit aus dem Farblabor:</p><div style="width:220px;height:220px;border:3px solid #111;background:${fav.bg}"><svg viewBox="0 0 200 200">${motifSVG(F.motif, fav)}</svg></div>` : ''}<h3>Entwurf-Check</h3><ul>${CHECK7.map((c, i) => `<li>${(S.ec || {})[i] ? '☑' : '☐'} ${c}</li>`).join('')}</ul>`); return; }
  if (act === 'printCert') { printNode($('#cert').outerHTML); return; }
  if (act === 'printRub') { const r = S.rub || {}; printNode(`<h1>Bewertung MAKE IT POP!</h1><p>Name: ${esc(r.name || '')}</p><table class="tbl">${RUBRIC.map((x, i) => `<tr><td>${i + 1}. ${x[0]}</td><td>${r[i] ?? '–'} / 5</td></tr>`).join('')}</table><p>${$('#rSum').textContent}</p>`); return; }
  if (act === 'rReset') { S.rub = {}; save(); render(); return; }
  if (act === 'tLogin') { if (($('#tPw').value || '').trim().toUpperCase() === 'POPSTUDIO') { S.teacherOK = true; save(); render(); } else toast('Falsches Zugangswort'); return; }
  if (act === 'tLogout') { S.teacherOK = false; save(); render(); return; }
  if (act === 'newStudent') { if (armed(t)) { S = { steps: {}, done: {}, mat: {} }; save(); render(); toast('Gelöscht. Das iPad ist frei.'); } return; }
  if (act === 'reset') { if (armed(t)) { S = { steps: {}, done: {}, mat: {} }; save(); render(); } return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#glpop').classList.remove('on'); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.flip,[data-tile]')) { e.preventDefault(); e.target.click(); } if (e.key === 'Escape') $('#drawer').classList.remove('open'); });
document.addEventListener('change', e => { const t = e.target;
  if (t.id === 'sbFile' && t.files && t.files[0]) { const url = URL.createObjectURL(t.files[0]); sbLoad(url); }
  if (t.dataset.mat) { S.mat[t.dataset.mat] = t.checked; save(); }
  if (t.dataset.who !== undefined) { S.who = S.who || {}; S.who[t.dataset.who] = t.value; save(); $('#whoR' + t.dataset.who).textContent = ''; }
  if (t.dataset.ec !== undefined) { S.ec = S.ec || {}; S.ec[t.dataset.ec] = t.checked; save(); }
  if (t.id === 'fMotif') { S.farb.motif = t.value; farbDraw(); }
  if (['oObj', 'oPlace'].includes(t.id)) oldDraw();
  if (t.dataset.rub !== undefined) { S.rub = S.rub || {}; if (t.value === '') delete S.rub[t.dataset.rub]; else S.rub[t.dataset.rub] = +t.value; save(); rubSum(); }
  if (['pMotif', 'pDots'].includes(t.id)) planSave();
});
document.addEventListener('input', e => { const t = e.target;
  if (t.id === 'aRange' || t.id === 'bRange') { labDraw(); if (!S.labUsed) { S.labUsed = true; save(); } }
  if (t.id === 'oRange') oldDraw();
  if (t.id === 'nameIn' || t.id === 'certName') { S.name = t.value; save(); const nm = $('.cert .nm'); if (nm) nm.textContent = t.value || 'Dein Name'; }
  if (['pDetail', 'pText', 'pIdea'].includes(t.id)) planSave();
  if (t.id === 'rName') { S.rub = S.rub || {}; S.rub.name = t.value; save(); }
});
function planSave() { S.plan = { motif: $('#pMotif').value, detail: $('#pDetail').value, text: $('#pText').value, dots: $('#pDots').value, idea: $('#pIdea').value }; save(); }
$('#drawer .bg').addEventListener('click', () => $('#drawer').classList.remove('open'));
$('#helpClose').addEventListener('click', () => $('#drawer').classList.remove('open'));
$('#timer button').addEventListener('click', () => { clearInterval(tInt); $('#timer').className = 'timer'; });
document.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('details.sol') && d.open) { const sec = d.closest('[data-k]'); if (sec) { S.sol = S.sol || {}; S.sol[sec.dataset.k] = true; save(); } } }, true);
window.addEventListener('hashchange', () => { if (canSpeak) window.speechSynthesis.cancel(); $('#glpop').classList.remove('on'); render(); });
render();
window.POP = { LESSONS, S: () => S };
})();
