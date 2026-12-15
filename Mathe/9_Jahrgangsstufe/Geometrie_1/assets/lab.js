/* Mission Pyramide – Lernbausteine: Entdecker-Labor, Schritt-für-Schritt, Lückenbeispiel, Übungstrainer, Vorlesen.
   Wird vor engine.js geladen und stellt window.PYR bereit. Alle Rechnungen mit Toleranz geprüft. */
{
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = v => { const t = String(v == null ? "" : v).trim().replace(/\s+/g, "").replace(/[\u2212\u2013]/g, "-"); return /^[-+]?\d+([.,]\d+)?$/.test(t) ? +t.replace(",", ".") : NaN; };
const fmt = x => { const r = Math.round(x * 100) / 100; return String(r).replace(".", ","); };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Skizze: rechtwinkliges Dreieck mit Beschriftung (nicht maßstäblich) ---------- */
const sketch = (la, lb, lc, sq) => `<svg viewBox="0 0 310 190" class="sk" role="img" aria-label="Skizze eines rechtwinkligen Dreiecks, nicht maßstäblich">
<polygon points="112,160 280,160 112,40" fill="#fbf7ef" stroke="#272640" stroke-width="3"/>
<polygon points="112,160 126,160 126,146 112,146" fill="#ffe08a" stroke="#272640"/>
<g font-family="system-ui,sans-serif" font-size="16" font-weight="700">
<text x="196" y="182" text-anchor="middle" fill="#3f73ab">${esc(la)}</text><text x="104" y="106" text-anchor="end" fill="#3f73ab">${esc(lb)}</text><text x="186" y="88" fill="#c4566c">${esc(lc)}</text></g></svg><p class="skc">Skizze, nicht maßstäblich</p>`;

/* ---------- Aufgaben-Generatoren ---------- */
const TRIPEL = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29]];
const GEN = {
  /* Kammer 5: fehlende Quadratfläche */
  flaechen(lv, k) {
    let a2, b2, miss;
    if (lv === "e") { a2 = rnd(20, 400) / 4; b2 = rnd(20, 400) / 4; miss = pick(["c", "a", "b"]); }
    else { const Q = [4, 9, 16, 25, 36, 49, 64]; a2 = lv === "b" ? pick(Q) : rnd(10, 150); b2 = lv === "b" ? pick(Q) : rnd(10, 150); miss = lv === "b" && k < 3 ? "c" : pick(["c", "a", "b"]); }
    const c2 = a2 + b2, u = lv === "e" ? "dm²" : "cm²";
    const val = { a: a2, b: b2, c: c2 }[miss];
    const show = x => x === miss ? "?" : fmt({ a: a2, b: b2, c: c2 }[x]) + " " + u;
    const ask = miss + "²";
    const giv = ["a", "b", "c"].filter(x => x !== miss).map(x => `${x}² = ${fmt({ a: a2, b: b2, c: c2 }[x])} ${u}`).join(" · ");
    return {
      text: `Gegeben: ${giv}. <b>Berechne ${ask}.</b>`, unit: u, ans: val, tol: 0.001,
      svg: sketch("a² = " + show("a"), "b² = " + show("b"), "c² = " + show("c"), 1),
      diag(x) {
        if (miss === "c" && Math.abs(x - Math.abs(a2 - b2)) < .001) return "Du hast minus gerechnet. c² ist das große Quadrat. Hier rechnest du plus: a² + b².";
        if (miss !== "c" && Math.abs(x - (c2 + (miss === "a" ? b2 : a2))) < .001) return "Du hast plus gerechnet. c² ist schon das große Quadrat. Ziehe ab: c² minus das andere kleine Quadrat.";
        if (Math.abs(x - Math.sqrt(val)) < .01) return "Du hast die Wurzel gezogen. Gesucht ist aber die Fläche, nicht die Seite.";
        return "";
      },
      hints: [miss === "c" ? "Gesucht ist das große Quadrat c² an der Hypotenuse." : `Gesucht ist ein kleines Quadrat (${ask}).`, miss === "c" ? "c² = a² + b²" : `${ask} = c² − ${miss === "a" ? "b²" : "a²"}`, miss === "c" ? `c² = ${fmt(a2)} + ${fmt(b2)}` : `${ask} = ${fmt(c2)} − ${fmt(miss === "a" ? b2 : a2)}`],
      lsg: miss === "c" ? `c² = ${fmt(a2)} + ${fmt(b2)} = ${fmt(c2)} → Das Quadrat hat ${fmt(c2)} ${u}.` : `${ask} = ${fmt(c2)} − ${fmt(miss === "a" ? b2 : a2)} = ${fmt(val)} → Das Quadrat hat ${fmt(val)} ${u}.`
    };
  },
  /* Kammer 6: fehlende Seitenlänge */
  seiten(lv, k) {
    let a, b, c, miss;
    if (lv === "e") { a = rnd(15, 120) / 10; b = rnd(15, 120) / 10; c = Math.sqrt(a * a + b * b); miss = pick(["c", "a", "b"]); if (miss !== "c") c = Math.round(c * 10) / 10; if (miss === "a") a = Math.sqrt(c * c - b * b); if (miss === "b") b = Math.sqrt(c * c - a * a); }
    else { const t = pick(lv === "b" ? TRIPEL.slice(0, 6) : TRIPEL); const f = lv === "m" ? pick([1, 1, 2]) : 1; [a, b, c] = Math.random() < .5 ? [t[0] * f, t[1] * f, t[2] * f] : [t[1] * f, t[0] * f, t[2] * f]; miss = lv === "b" && k < 3 ? "c" : pick(["c", "a", "b"]); }
    const val = { a, b, c }[miss];
    const g = x => fmt({ a, b, c }[x]) + " cm";
    const giv = ["a", "b", "c"].filter(x => x !== miss).map(x => `${x} = ${g(x)}`).join(" · ");
    const o = miss === "a" ? b : a;
    return {
      text: `Gegeben: ${giv}. <b>Berechne ${miss}.</b>${lv === "e" ? " Runde auf zwei Stellen." : ""}`, unit: "cm", ans: val, tol: lv === "e" ? 0.011 : 0.001,
      svg: sketch("a = " + (miss === "a" ? "?" : g("a")), "b = " + (miss === "b" ? "?" : g("b")), "c = " + (miss === "c" ? "?" : g("c"))),
      diag(x) {
        if (Math.abs(x - val * val) < .02) return "Du hast nur " + miss + "² ausgerechnet. Zieh noch die Wurzel!";
        if (miss === "c" && Math.abs(x - (a + b)) < .02) return "Nicht einfach a + b. Erst quadrieren, dann zusammenzählen, dann die Wurzel.";
        if (miss !== "c" && Math.abs(x - Math.sqrt(c * c + o * o)) < .02) return "Du hast plus gerechnet. Gesucht ist eine Kathete: Rechne minus.";
        if (miss !== "c" && Math.abs(x - (c - o)) < .02) return "Nicht einfach c − " + (miss === "a" ? "b" : "a") + ". Erst quadrieren, dann abziehen, dann die Wurzel.";
        return "";
      },
      hints: [miss === "c" ? "Gesucht ist die Hypotenuse c. Hypotenuse gesucht → Quadrate addieren." : `Gesucht ist eine Kathete (${miss}). Kathete gesucht → Quadrate subtrahieren.`, miss === "c" ? "c² = a² + b², dann c = √(…)" : `${miss}² = c² − ${miss === "a" ? "b" : "a"}², dann ${miss} = √(…)`, miss === "c" ? `c² = ${fmt(a)}² + ${fmt(b)}² = ${fmt(a * a)} + ${fmt(b * b)}` : `${miss}² = ${fmt(c)}² − ${fmt(o)}² = ${fmt(c * c)} − ${fmt(o * o)}`],
      lsg: miss === "c" ? `c² = ${fmt(a)}² + ${fmt(b)}² = ${fmt(a * a)} + ${fmt(b * b)} = ${fmt(c * c)} → c = √${fmt(c * c)} ${Number.isInteger(c) ? "=" : "≈"} ${fmt(c)} cm` : `${miss}² = ${fmt(c)}² − ${fmt(o)}² = ${fmt(c * c)} − ${fmt(o * o)} = ${fmt(val * val)} → ${miss} = √${fmt(val * val)} ${Number.isInteger(val) ? "=" : "≈"} ${fmt(val)} cm`
    };
  }
};

GEN.winkel = function (lv, k) {
  const NB = [3, 4, 5, 6, 9, 10, 12], NM = [3, 4, 5, 6, 9, 10, 12, 15, 18, 20], NE = [5, 8, 9, 10, 12, 15, 16, 18, 24];
  const n = pick(lv === "b" ? NB : lv === "m" ? NM : NE), al = 360 / n, be = (180 - al) / 2;
  const typ = lv === "b" ? (k % 2 ? "be" : "al") : pick(lv === "m" ? ["al", "be", "n"] : ["be", "n", "nb"]);
  const T = { al: [`Regelmäßiges ${n}-Eck. <b>Berechne den Mittelpunktswinkel α.</b>`, al, "°"], be: [`Regelmäßiges ${n}-Eck. <b>Berechne den Basiswinkel β.</b>`, be, "°"], n: [`Der Mittelpunktswinkel ist α = ${fmt(al)}°. <b>Wie viele Ecken hat das Vieleck?</b>`, n, "Ecken"], nb: [`Der Basiswinkel ist β = ${fmt(be)}°. <b>Wie viele Ecken hat das Vieleck?</b>`, n, "Ecken"] }[typ];
  return {
    text: T[0], unit: T[2], ans: T[1], tol: 0.001, svg: "",
    diag(x) {
      if (Math.abs(x - T[1]) < 1e-6) return "";
      if (typ === "be" && Math.abs(x - (180 - al)) < .01) return "Du hast vergessen, durch 2 zu teilen. Es gibt zwei gleich große Basiswinkel.";
      if (typ === "be" && Math.abs(x - al) < .01) return "Das ist der Mittelpunktswinkel. Gesucht ist der Basiswinkel β.";
      if (typ === "al" && Math.abs(x - 180 / n) < .01) return "Ein voller Kreis hat 360°, nicht 180°.";
      return "";
    },
    hints: typ === "al" ? ["Der Mittelpunktswinkel teilt den vollen Kreis (360°) in gleich große Teile.", "α = 360° : n", `α = 360° : ${n}`] : typ === "be" ? ["Rechne zuerst den Mittelpunktswinkel α aus.", "β = (180° − α) : 2", `α = 360° : ${n} = ${fmt(al)}° → β = (180° − ${fmt(al)}°) : 2`] : typ === "n" ? ["Wie oft passt α in 360°?", "n = 360° : α", `n = 360° : ${fmt(al)}°`] : ["Rechne zuerst α aus: α = 180° − 2 · β", `α = 180° − 2 · ${fmt(be)}° = ${fmt(al)}°`, `n = 360° : ${fmt(al)}°`],
    lsg: typ === "al" ? `α = 360° : ${n} = ${fmt(al)}°` : typ === "be" ? `α = 360° : ${n} = ${fmt(al)}° → β = (180° − ${fmt(al)}°) : 2 = ${fmt(be)}°` : typ === "n" ? `n = 360° : ${fmt(al)}° = ${n}` : `α = 180° − 2 · ${fmt(be)}° = ${fmt(al)}° → n = 360° : ${fmt(al)}° = ${n}`
  };
};
GEN.vieleck = function (lv, k) {
  const typ = lv === "b" ? (k % 2 ? "A" : "U") : lv === "m" ? pick(["A", "U"]) : pick(["A", "h", "a"]);
  /* h passt immer zum regelmäßigen n-Eck: h = a : (2 · tan(180° : n)), auf 1 Stelle gerundet. Tapfere: Fläche nur beim Quadrat (n = 4, h = a : 2). */
  const n = lv === "b" && typ === "A" ? 4 : pick([5, 6, 8, 10]);
  const a = lv === "b" ? pick([2, 4, 6, 8, 10]) : rnd(15, 90) / 10;
  const h = n === 4 ? a / 2 : Math.round(a / (2 * Math.tan(Math.PI / n)) * 10) / 10;
  const A = a * h / 2 * n, U = a * n;
  const G = n === 4 ? "Quadrat (regelmäßiges 4-Eck)" : `Regelmäßiges ${n}-Eck`;
  const T = { U: [`${G} mit a = ${fmt(a)} cm. <b>Berechne den Umfang u.</b>`, U, "cm"], A: [`${G} mit a = ${fmt(a)} cm und h = ${fmt(h)} cm. <b>Berechne den Flächeninhalt A.</b>${lv === "b" ? "" : " Runde auf zwei Stellen."}`, A, "cm²"], h: [`${G} mit a = ${fmt(a)} cm und A = ${fmt(A)} cm². <b>Berechne die Höhe h des Bestimmungsdreiecks.</b>`, h, "cm"], a: [`${G} mit u = ${fmt(U)} cm. <b>Berechne die Seitenlänge a.</b>`, a, "cm"] }[typ];
  return {
    text: T[0], unit: T[2], ans: T[1], tol: lv === "b" ? 0.001 : 0.006, svg: "",
    diag(x) {
      if (Math.abs(x - T[1]) < 1e-6) return "";
      if (typ === "A" && Math.abs(x - a * h * n) < .02) return "Du hast vergessen, durch 2 zu teilen. Ein Bestimmungsdreieck ist a · h : 2.";
      if (typ === "A" && Math.abs(x - a * h / 2) < .02) return "Das ist erst ein Bestimmungsdreieck. Nimm es noch mal n.";
      if (typ === "A" && Math.abs(x - U) < .02) return "Das ist der Umfang. Gesucht ist der Flächeninhalt.";
      if (typ === "U" && Math.abs(x - a * 4) < .02 && n !== 4) return `Das ${n}-Eck hat ${n} Seiten, nicht 4.`;
      return "";
    },
    hints: typ === "U" ? ["Der Umfang ist der Weg einmal außen herum.", "u = a · n", `u = ${fmt(a)} cm · ${n}`] : typ === "A" ? ["Das Vieleck besteht aus n gleichen Bestimmungsdreiecken.", "A = a · h : 2 · n", `A = ${fmt(a)} cm · ${fmt(h)} cm : 2 · ${n}`] : typ === "h" ? ["Setze in A = a · h : 2 · n ein und rechne rückwärts.", `${fmt(A)} = ${fmt(a)} · h : 2 · ${n}`, `h = ${fmt(A)} · 2 : (${fmt(a)} · ${n})`] : ["u = a · n, also a = u : n", `a = ${fmt(U)} cm : ${n}`, ""].filter(Boolean),
    lsg: typ === "U" ? `u = ${fmt(a)} cm · ${n} = ${fmt(U)} cm` : typ === "A" ? `A = ${fmt(a)} cm · ${fmt(h)} cm : 2 · ${n} = ${fmt(A)} cm²` : typ === "h" ? `h = ${fmt(A)} cm² · 2 : (${fmt(a)} cm · ${n}) = ${fmt(h)} cm` : `a = ${fmt(U)} cm : ${n} = ${fmt(a)} cm`
  };
};

/* ---------- Bausteine als HTML ---------- */
const blocks = {
  steps: k => `<div class="wex">${k.steps.map((s, n) => `<div class="wst"${n ? " hidden" : ""}><div class="wm">${s[0]}</div>${s[1] ? `<div class="why">💡 ${s[1]}</div>` : ""}</div>`).join("")}<button class="wbtn" data-wnext>▶ Nächster Schritt</button></div>`,
  fill: k => `<div class="fill">${k.fill.map((r, n) => `<div class="frow"><span>${r[0]}</span><input data-fa="${esc(r[1])}" inputmode="decimal" autocomplete="off" aria-label="Lücke ${n + 1}"><span>${r[2] || ""}</span></div>`).join("")}<button class="wbtn" data-fcheck>✔ Prüfen</button><div class="ffb"></div></div>`,
  lab: k => k.lab === "vieleck" ? `<div class="labor" data-lab="vieleck" data-fl="${k.flaeche ? 1 : 0}"><svg class="labsvg" viewBox="-6 -6 12 12"></svg><div class="labctl"><div class="labval"></div><label class="labang">Anzahl der Ecken n: <b class="gv">6</b><input type="range" min="3" max="12" step="1" value="6" class="g"></label><p class="labtip">👆 Verändere die Anzahl der Ecken. Schau auf das markierte Bestimmungsdreieck.</p></div></div>`
    : `<div class="labor" data-lab="${k.lab}"><svg class="labsvg" viewBox="-6 -6 22 22"></svg><div class="labctl"><div class="labval"></div><label class="labang">Winkel bei C: <b class="gv">90°</b><input type="range" min="60" max="120" step="5" value="90" class="g"></label><p class="labtip">👆 Ziehe die runden Punkte. Verändere dann den Winkel.</p></div></div>`
};

/* ---------- Entdecker-Labor: Quadrate am Dreieck ---------- */
function initVieleck(el) {
  const svg = el.querySelector("svg"), out = el.querySelector(".labval"), gs = el.querySelector(".g"), gv = el.querySelector(".gv"), fl = el.dataset.fl === "1";
  const r = 4;
  function draw() {
    const n = +gs.value, al = 360 / n, be = (180 - al) / 2;
    const pts = []; for (let k = 0; k < n; k++) { const t = (90 - al / 2 + k * al) * Math.PI / 180; pts.push([r * Math.cos(t), r * Math.sin(t)]); }
    const a = 2 * r * Math.sin(al / 2 * Math.PI / 180), h = r * Math.cos(al / 2 * Math.PI / 180);
    const rays = pts.map(p => `<line x1="0" y1="0" x2="${p[0]}" y2="${p[1]}" class="ray"/>`).join("");
    const arcR = 1.1, a0 = (90 - al / 2) * Math.PI / 180, a1 = (90 + al / 2) * Math.PI / 180;
    const arc = `<path class="arc" d="M ${arcR * Math.cos(a0)} ${arcR * Math.sin(a0)} A ${arcR} ${arcR} 0 0 1 ${arcR * Math.cos(a1)} ${arcR * Math.sin(a1)}"/>`;
    svg.innerHTML = `<circle cx="0" cy="0" r="${r}" class="kreis"/><polygon class="qc" style="fill:rgba(244,166,181,.18)" points="${pts.map(p => p.join(",")).join(" ")}"/>` + rays +
      `<polygon class="bd" points="0,0 ${pts[0].join(",")} ${pts[1].join(",")}"/>` + arc + `<circle cx="0" cy="0" r=".12" fill="#fff"/>`;
    let html = `<div class="lv">n = ${n} Ecken</div><div class="lv"><span class="ka">Mittelpunktswinkel α = 360° : ${n} = ${fmt(al)}°</span></div><div class="lv"><span class="kc">Basiswinkel β = (180° − ${fmt(al)}°) : 2 = ${fmt(be)}°</span></div>`;
    if (fl) html += `<div class="lres">Bei r = 4 cm: a ≈ ${fmt(a)} cm · h ≈ ${fmt(h)} cm<br>A = a · h : 2 · n ≈ ${fmt(a * h / 2 * n)} cm²</div>`;
    else html += `<div class="lres ${n === 6 ? "ok" : ""}">${n === 6 ? "✔ Bei n = 6 sind alle Winkel 60°: gleichseitige Dreiecke!" : "Das gelbe Dreieck ist ein Bestimmungsdreieck."}</div>`;
    out.innerHTML = html;
  }
  gs.addEventListener("input", () => { gv.textContent = gs.value; draw(); });
  draw();
}
function initLab(el) {
  if (el.dataset.lab === "vieleck") return initVieleck(el);
  const svg = el.querySelector("svg"), out = el.querySelector(".labval"), gs = el.querySelector(".g"), gv = el.querySelector(".gv");
  let a = 4, b = 3, g = 90, drag = null;
  const P = () => { const r = g * Math.PI / 180; return { C: [0, 0], B: [a, 0], A: [b * Math.cos(r), b * Math.sin(r)] }; };
  const sq = (p, q, r) => { const dx = q[0] - p[0], dy = q[1] - p[1]; let n = [-dy, dx]; const s = (r[0] - (p[0] + q[0]) / 2) * n[0] + (r[1] - (p[1] + q[1]) / 2) * n[1]; if (s > 0) n = [dy, -dx]; return [p, q, [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]]; };
  const T = ([x, y]) => [x, -y]; // y nach oben
  const poly = (pts, cls) => `<polygon class="${cls}" points="${pts.map(T).map(p => p.join(",")).join(" ")}"/>`;
  function draw() {
    const { A, B, C } = P();
    const a2 = a * a, b2 = b * b, c2 = (A[0] - B[0]) ** 2 + (A[1] - B[1]) ** 2;
    const qa = sq(C, B, A), qb = sq(C, A, B), qc = sq(A, B, C);
    const all = [...qa, ...qb, ...qc].map(T); const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const x0 = Math.min(...xs) - 1, y0 = Math.min(...ys) - 1, w = Math.max(...xs) - x0 + 1, h = Math.max(...ys) - y0 + 1, s = Math.max(w, h);
    svg.setAttribute("viewBox", `${x0} ${y0} ${s} ${s}`);
    let grid = "";
    if (g === 90) { for (let i = 1; i < a; i++) grid += `<line x1="${i}" y1="0" x2="${i}" y2="${a}" /><line x1="0" y1="${i}" x2="${a}" y2="${i}" />`; for (let i = 1; i < b; i++) grid += `<line x1="0" y1="${-i}" x2="${-b}" y2="${-i}" /><line x1="${-i}" y1="0" x2="${-i}" y2="${-b}" />`; }
    const ra = g === 90 ? `<polygon class="ra" points="0,0 .5,0 .5,-.5 0,-.5"/>` : "";
    svg.innerHTML = poly(qa, "qa") + poly(qb, "qa") + poly(qc, "qc") + `<g class="gr">${grid}</g>` + poly([C, B, A], "tri") + ra +
      `<circle class="hd" data-h="B" cx="${B[0]}" cy="0" r=".45"/><circle class="hd" data-h="A" cx="${A[0]}" cy="${-A[1]}" r=".45"/>`;
    const sum = a2 + b2, eq = Math.abs(sum - c2) < 1e-9, cmp = eq ? "=" : sum < c2 ? "<" : ">";
    out.innerHTML = `<div class="lv"><span class="ka">a² = ${a2}</span> + <span class="ka">b² = ${b2}</span> = <b>${sum}</b></div><div class="lv"><span class="kc">c² = ${fmt(c2)}</span></div><div class="lres ${eq ? "ok" : ""}">a² + b² ${cmp} c² ${eq ? "✔ rechter Winkel bei C: Pythagoras gilt." : g > 90 ? "→ Winkel bei C ist stumpf (größer als 90°)." : "→ Winkel bei C ist spitz (kleiner als 90°)."}</div>${eq ? "" : `<div class="lv" style="font-size:14px;opacity:.85">Kein rechter Winkel: a² + b² ist nicht gleich c². Der Satz des Pythagoras gilt hier nicht.</div>`}`;
  }
  const pt = e => { const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; return [vb.x + (e.clientX - r.left) / r.width * vb.width, -(vb.y + (e.clientY - r.top) / r.height * vb.height)]; };
  svg.addEventListener("pointerdown", e => { const h = e.target.dataset && e.target.dataset.h; if (h) { drag = h; svg.setPointerCapture(e.pointerId); } });
  svg.addEventListener("pointermove", e => { if (!drag) return; const [x, y] = pt(e); if (drag === "B") a = Math.max(1, Math.min(8, Math.round(x))); else b = Math.max(1, Math.min(8, Math.round(Math.hypot(x, y)))); draw(); });
  svg.addEventListener("pointerup", () => { drag = null; });
  gs.addEventListener("input", () => { g = +gs.value; gv.textContent = g + "°"; draw(); });
  draw();
}

/* ---------- Übungstrainer ---------- */
function trainerHTML(cfg, lv, st) {
  const ziel = cfg.ziel || 5;
  return `<div class="trn" data-type="${cfg.type}" data-lv="${lv}"><div class="tbar"><span>🎯 Richtig: <b class="tok">${st.tg || 0}</b> / ${ziel}</span><span class="tstreak"></span></div><div class="tq"></div><div class="vrow"><label for="tin">Dein Ergebnis</label><input id="tin" inputmode="decimal" autocomplete="off"></div><div class="tunit"></div><div class="tbtns"><button class="wbtn" data-tcheck>✔ Prüfen</button><button class="wbtn alt" data-thint>💡 Tipp</button><button class="wbtn alt" data-tnew>🔄 Neue Aufgabe</button></div><div class="tfb"></div><p class="foot">✏️ Schreibe jede Aufgabe mit Rechenweg ins Heft.</p></div>`;
}
function initTrainer(el, st, save, cfg) {
  const lv = el.dataset.lv, type = el.dataset.type; let q, hint = 0, tries = 0, k = st.tg || 0;
  const qd = el.querySelector(".tq"), inp = el.querySelector("#tin"), fb = el.querySelector(".tfb"), ok = el.querySelector(".tok"), un = el.querySelector(".tunit");
  const fresh = () => { q = GEN[type](lv, k); hint = 0; tries = 0; qd.innerHTML = q.svg + `<p class="tt">${q.text}</p>`; un.textContent = "Einheit: " + q.unit; inp.value = ""; fb.innerHTML = ""; };
  el.querySelector("[data-tnew]").onclick = fresh;
  el.querySelector("[data-thint]").onclick = () => { if (hint < q.hints.length) hint++; fb.innerHTML = `<div class="fb hint">💡 ${q.hints.slice(0, hint).map(esc).join("<br>")}</div>`; };
  const check = () => {
    const x = num(inp.value); if (isNaN(x)) { fb.innerHTML = `<div class="fb no">Gib eine Zahl ein.</div>`; return; }
    if (Math.abs(x - q.ans) <= q.tol) { k++; st.tg = k; save(); ok.textContent = k; fb.innerHTML = `<div class="fb ok">✅ Richtig! ${esc(q.lsg)}${k >= (cfg.ziel || 5) ? "<br>🏅 Ziel geschafft! Du kannst weitermachen oder noch üben." : ""}</div><button class="wbtn" data-tnext>Nächste Aufgabe ▶</button>`; el.querySelector("[data-tnext]").onclick = fresh; return; }
    tries++; const d = q.diag(x);
    fb.innerHTML = `<div class="fb no">🤔 Noch nicht. ${esc(d || "Prüfe deine Rechnung noch einmal.")}${tries >= 2 ? `<br><b>Lösung:</b> ${esc(q.lsg)}` : ""}</div>`;
  };
  el.querySelector("[data-tcheck]").onclick = check;
  inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
  fresh();
}

/* ---------- Ereignisse für Schritte und Lücken ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.hasAttribute("data-wnext")) { const h = b.parentElement.querySelector(".wst[hidden]"); if (h) h.hidden = false; if (!b.parentElement.querySelector(".wst[hidden]")) { b.textContent = "✔ Alle Schritte gezeigt"; b.disabled = true; } }
  if (b.hasAttribute("data-fcheck")) { const box = b.parentElement; let all = true; box.querySelectorAll("input").forEach(i => { const r = Math.abs(num(i.value) - num(i.dataset.fa)) < 1e-6; i.classList.toggle("good", r); i.classList.toggle("bad", !r); all = all && r; }); box.querySelector(".ffb").innerHTML = all ? `<div class="fb ok">✅ Alles richtig! Du hast das Beispiel geschafft.</div>` : `<div class="fb no">🤔 Die roten Felder stimmen noch nicht. Schau im Beispiel oben nach.</div>`; }
});

/* ---------- Vorlesen ---------- */
function speak(text) { try { const s = window.speechSynthesis; if (!s) return false; s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "de-DE"; u.rate = .9; s.speak(u); return true; } catch (e) { return false; } }

window.PYR = { blocks, initLab, trainerHTML, initTrainer, speak, GEN, fmt };
}
