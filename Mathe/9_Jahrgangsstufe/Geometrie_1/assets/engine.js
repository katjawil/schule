/* Mission Pyramide – gemeinsamer Stunden-Motor (aufgebaut auf der Argumentieren-Lernwelt).
   Jede Stundenseite definiert window.S und bindet diese Datei ein. */
{
const S = window.S;
const KEY = "pyr-" + S.id;
const LV = { b: ["🦁", "Mathe für Tapfere", "P"], m: ["🧱", "Basis", "B"], e: ["🚀", "Experten", "L"] };
const WHO = { b: "Rechnen fällt mir schwer. Ich will in kleinen Schritten arbeiten und brauche Beispiele.", m: "Ich kann gut allein arbeiten. Manchmal brauche ich eine Hilfe.", e: "Das fällt mir leicht. Ich will schwierigere Aufgaben." };
const STP = ["Start", "Wissen", "Aufgabe", "Tresor", "Quiz", "Heft"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const run = r => { if (typeof r === "string") return esc(r).replace(/\n/g, "<br>"); const [t, o = {}] = r; let h = esc(t).replace(/\n/g, "<br>"); if (o.b) h = "<b>" + h + "</b>"; if (o.i) h = "<i>" + h + "</i>"; return h; };
const R = p => (Array.isArray(p) ? p : [p]).map(run).join("");
const cv = c => `--c:var(--${c});--o:var(--${c}o)`;
const table = t => `<div style="overflow-x:auto"><table class="tb"><thead><tr>${t.head.map(h => `<th>${R(h)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${R(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const card = k => k.table ? table(k.table)
  : k.img ? `<figure class="fig"><img src="${esc(k.img)}" alt="${esc(k.alt || "")}" loading="lazy">${k.cap ? `<figcaption>${esc(k.cap)}</figcaption>` : ""}</figure>`
  : k.video ? `<video controls playsinline preload="metadata" src="${esc(k.video)}"></video>`
  : k.svg ? `<figure class="fig">${k.svg}${k.cap ? `<figcaption>${esc(k.cap)}</figcaption>` : ""}</figure>`
  : k.link ? `<a class="lnk" href="${esc(k.link)}" target="_blank" rel="noopener"><span class="le">${k.yt ? "▶️" : "🔗"}</span><span><b>${esc(k.t)}</b><small>${esc(k.src)} · öffnet sich in einem neuen Fenster</small></span></a>`
  : k.sol ? `<details class="sold"><summary>🔍 ${esc(k.t || "Lösung zum Vergleichen")}</summary>${k.sol.map(x => x.startsWith("<svg") ? `<figure class="fig">${x}</figure>` : `<p>${esc(x)}</p>`).join("")}</details>`
  : k.bk ? buchHTML(S.buch[k.bk])
  : k.steps ? PYR.blocks.steps(k) : k.fill ? PYR.blocks.fill(k) : k.lab ? PYR.blocks.lab(k)
  : `<div class="card stud" style="${cv(k.c || "L")}">${R(k.p)}</div>`;
const cards = a => a.map(card).join("");
function buchHTML(b) {
  return `<div class="bk"><div class="bkh">📘 Buch ${esc(b.s)} · <b>${esc(b.nr)}</b></div><div class="bkt">${R(b.text)}</div><div class="bkh2">${({ zeichne: "✏️ Zeichne ins Heft.", begruende: "✏️ Schreibe deine Antwort ins Heft.", lege: "✋ Lege zuerst. Zeichne dann ins Heft.", zaehle: "✏️ Zähle und schreibe ins Heft." })[b.art] || "✏️ Rechne im Heft. Schreibe den Rechenweg auf."}</div><button class="wbtn" data-bk>✅ Fertig – Musterlösung zeigen</button><div class="bkl" hidden>${b.lsg ? `<div class="bklh">Musterlösung</div>${b.lsg.map(l => `<div class="bkm">${R(l)}</div>`).join("")}<p class="foot">🔍 Vergleiche mit deinem Heft. Verbessere Fehler mit einer anderen Farbe.</p>` : `<p>Zu dieser Aufgabe gibt es hier keine Musterlösung. Vergleiche mit deinem Nachbarn oder lass deine Lehrkraft kontrollieren.</p>`}</div></div>`;
}

let st = { at: null, lvl: null, q: {}, self: null, tr: {} };
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) st = Object.assign(st, s); } catch (e) {}
if (!st.tr || typeof st.tr !== "object") st.tr = st.tr === true && st.lvl ? { [st.lvl]: true } : {}; /* Tresor je Lernweg */
const trOpen = () => !!(st.lvl && st.tr[st.lvl]);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

function seq() {
  const a = [{ id: "titel", k: "titel", s: 0 }, { id: "plan", k: "plan", s: 0 }];
  if (S.kopf) a.push({ id: "kopf", k: "kopf", s: 0 });
  if (S.einstieg) a.push({ id: "ein", k: "task", d: S.einstieg, s: 0 });
  a.push({ id: "ziele", k: "ziele", s: 0 });
  (S.wissen || []).forEach((w, n) => a.push({ id: "w" + n, k: "wissen", d: w, s: 1 }));
  a.push({ id: "wahl", k: "wahl", s: 2 });
  if (st.lvl) S.tracks[st.lvl].forEach((t, n) => a.push({ id: "t" + st.lvl + n, k: "task", d: t, lv: st.lvl, tn: n, s: 2 }));
  if (st.lvl && S.trainer) a.push({ id: "trn", k: "trainer", s: 2 });
  if (st.lvl) a.push({ id: "tresor", k: "tresor", s: 3 });
  (S.quiz || []).forEach((q, n) => a.push({ id: "q" + n, k: "quiz", d: q, n, s: 4 }));
  a.push({ id: "heft", k: "heft", s: 5 }, { id: "ende", k: "ende", s: 5 });
  (S.lsg || []).forEach((l, n) => a.push({ id: "l" + n, k: "lsg", d: l, s: 5 }));
  return a;
}
let A = seq(), i = Math.max(0, A.findIndex(x => x.id === st.at));
const app = document.getElementById("app");
/* Oben auf einen Abschnitt tippen: zurück immer, vorwärts nur bis zum weitesten erreichten Abschnitt (Lehrkraft: überall hin) */
let TEACH = false; try { TEACH = localStorage.getItem("pyr-key") === "1"; } catch (e) {}
const canJump = n => TEACH || n <= (st.far || 0);
const jumpTo = n => { A = seq(); let j = A.findIndex(y => y.s === n); if (n === 2 && st.lvl) { const t = A.findIndex(y => y.k === "task" && y.lv); if (t >= 0) j = t; } if (j >= 0) { i = j; draw(); window.scrollTo(0, 0); } };
document.getElementById("steps").addEventListener("click", e => { const b = e.target.closest("button.st.jump"); if (b) jumpTo(+b.dataset.s); });
const go = id => { A = seq(); const j = A.findIndex(x => x.id === id); if (j >= 0) { i = j; draw(); } };
/* ---------- Antwortprüfung: Zahlen, Text, Buchstabenmengen, Türcodes getrennt ---------- */
const toNum = v => { const t = String(v == null ? "" : v).trim().replace(/\s+/g, "").replace(/[\u2212\u2013]/g, "-");
  if (!/^[-+]?\d+([.,]\d+)?$/.test(t)) return NaN; return +t.replace(",", "."); };
const isNumAns = a => a.every(x => !isNaN(toNum(x)));
const txt = v => String(v == null ? "" : v).trim().toUpperCase().replace(/Ä/g, "AE").replace(/Ö/g, "OE").replace(/Ü/g, "UE").replace(/ß/g, "SS").replace(/[\s,;.]+/g, "");
const norm = txt; /* Türcodes, Lehrer-Schlüssel */
/* answers: Liste richtiger Antworten; opt: "set" (Reihenfolge egal), "exact" (Groß-/Kleinschreibung zählt) oder {tol: Zahl} (nur wo die Aufgabe es verlangt) */
function matchAns(input, answers, opt) {
  if (String(input == null ? "" : input).trim() === "") return false;
  if (isNumAns(answers)) { const x = toNum(input); if (isNaN(x)) return false; const tol = opt && opt.tol ? opt.tol : 1e-9; return answers.some(a => Math.abs(toNum(a) - x) <= tol + 1e-12); }
  if (opt === "exact") { const x = String(input).trim(); return answers.some(a => a === x); } /* Groß/klein zählt (Seitenname vs. Eckname) */
  if (opt === "set") { const f = v => txt(v).replace(/[^A-Z]/g, "").split("").sort().join(""); const x = f(input); return x !== "" && answers.some(a => f(a) === x); }
  const x = txt(input); return x !== "" && answers.some(a => txt(a) === x);
}
window.PYR_CHECK = { toNum, matchAns, norm };

const V = {
  titel: () => `<section class="hero" style="background-image:url('${esc(S.bild)}')"><div class="in"><p class="kick">${esc(S.kammer)}</p><h1>${esc(S.titel)}</h1><p class="q">${esc(S.frage)}</p><div class="pills">${S.pills.map(p => `<span class="pill">${esc(p)}</span>`).join("")}</div></div></section>${card({ c: "L", p: S.story })}<div class="start">👉 Tippe unten auf <b>Weiter</b>. Arbeite Schritt für Schritt.<br>✏️ Lege bereit: ${esc(S.material)}</div>`,
  plan: () => { const it = [["🚀", "Start", S.kopf ? "kopf" : "ziele", "P"], ["💡", "Wissen", "w0", "G"], ["✏️", "Aufgabe", "wahl", "Y"], ["🔐", "Tresor", st.lvl ? "tresor" : "wahl", "L"], ["🧠", "Quiz", "q0", "R"], ["📒", "Heft", "heft", "B"]];
    return `<h2>Dein Plan für die Kammer 🗺️</h2><div class="plan">${it.map(([e, l, id, c]) => `<button data-go="${id}" style="${cv(c)}"><span>${e}</span>${l}</button>`).join("")}</div>${card({ c: "L", p: ["👉 Tippe auf ", ["Weiter", { b: 1 }], " und arbeite Schritt für Schritt.\n✏️ Alles, was du rechnest und zeichnest, kommt in dein ", ["Heft", { b: 1 }], ".\n🔐 Am Ende öffnest du den Tresor mit einem Code.\n🏠 bringt dich zur Übersicht mit allen Kammern."] })}`; },
  kopf: () => { const K = S.kopf, it = K.items;
    if (!it) return `<h2>🧠 Kopfgeometrie</h2><div class="chips"><span class="chip heft">✏️ Schreibe nur die Antwort ins Heft</span><span class="chip">⏱️ 5 Min.</span></div>${card({ c: "Y", p: [[K.text, { b: 1 }]] })}${K.img ? card({ img: K.img, alt: K.alt, cap: K.cap }) : ""}<details class="sol"><summary>🔍 Lösung zeigen (erst nach dem Lösen!)</summary>${R(K.lsg)}</details>`;
    return `<h2>🧠 Kopfgeometrie</h2><div class="chips"><span class="chip">🧠 Löse im Kopf</span><span class="chip">⏱️ 5 Min.</span></div>${card({ c: "Y", p: [[K.text, { b: 1 }]] })}${K.img ? card({ img: K.img, alt: K.alt, cap: K.cap }) : ""}<div class="kg">${it.map((q, n) => `<div class="kq" data-k="${n}"><div class="kt"><b>${esc(q.nr || "Nr. " + (n + 1))}</b> ${esc(q.f)}</div><div class="ka">${q.o ? q.o.map((o, m) => `<button class="kc" data-kc="${m}">${esc(o)}</button>`).join("") : `<input class="kin" inputmode="${q.t || "decimal"}" autocomplete="off" aria-label="Antwort ${n + 1}">${q.u ? `<span class="ku">${esc(q.u)}</span>` : ""}`}</div><div class="kf"></div></div>`).join("")}</div><button class="vbtn" id="kok">✔ Prüfen</button><div id="kres"></div>`; },
  task: (t, x) => `<h2>${x.lv ? LV[x.lv][0] + " " : ""}${esc(t.title)}</h2>${x.lv ? (x.tn === 0 ? `<div class="pflicht muss">🔑 <b>Muss</b> · Das schaffst du in jedem Fall. Danach darfst du den Tresor öffnen.</div>` : `<div class="pflicht weiter">➕ <b>Weiter</b> · Mach weiter, wenn du mit dem Muss fertig bist.</div>`) : ""}<div class="chips"><span class="chip heft">✏️ ${esc(t.heft || "Arbeite im Heft")}</span>${t.time ? `<button class="chip tm" data-timer="${parseInt(t.time) || 0}">⏱️ ${esc(t.time)} · Start</button>` : ""}${x.lv ? `<button class="chip" data-go="wahl">Lernweg wechseln</button>` : ""}</div>${cards(t.cards)}<div class="done">✅ <span><b>Fertig, wenn:</b> ${esc(t.done || "")}</span></div>`,
  ziele: () => `<h2>Am Ende kannst du … 🎯</h2>${S.ziele.map(([e, t], n) => `<div class="card goal" style="${cv(["G", "B", "Y"][n % 3])}"><span class="e">${e}</span><span>${esc(t)}</span></div>`).join("")}`,
  wissen: w => `<h2>${esc(w.title)}</h2>${cards(w.cards)}`,
  trainer: () => `<h2>🎯 Extra-Training</h2><div class="chips"><span class="chip heft">✏️ Rechenweg ins Heft</span><button class="chip" data-go="wahl">Lernweg wechseln</button></div>${card({ c: "L", p: S.trainer.info })}${PYR.trainerHTML(S.trainer, st.lvl, st)}<div class="done">⭐ <span><b>Für alle, die fertig sind:</b> Übe, solange du Zeit hast. Du kannst auch gleich zum Tresor weitergehen.</span></div>`,
  wahl: () => `<h2>✏️ Wähle deinen Lernweg</h2><p style="margin:0 0 4px">Alle lernen dasselbe. Die Wege sind verschieden schwer. <b>Lies und tippe auf den Weg, der zu dir passt.</b></p><div class="lvl">${["b", "m", "e"].map(l => `<button data-lvl="${l}" class="${st.lvl === l ? "on" : ""}" style="${cv(LV[l][2])}"><span class="e">${LV[l][0]}</span><b>${LV[l][1]}</b><span style="display:block;margin:6px 0">„${esc(WHO[l])}“</span><span style="display:block;font-size:15px;opacity:.8">Heute: ${esc(S.wahlText[l])}</span></button>`).join("")}</div>${card({ c: "Y", p: [["💡 Du darfst jederzeit wechseln. ", { b: 1 }], "Zu schwer? Nimm einen leichteren Weg. Zu leicht? Nimm einen schwereren.\n", ["🔑 Muss", { b: 1 }], " schafft jeder. ", ["➕ Weiter", { b: 1 }], " und ", ["⭐ Extra", { b: 1 }], " machst du, wenn du noch Zeit hast. Nach 35 Minuten schreiben alle den Merkhefteintrag."] })}`,
  tresor: () => { const t = S.tresor[st.lvl];
    if (trOpen()) return `<h2>🔓 Kammer geöffnet!</h2><div class="vault" style="text-align:center"><div class="seal">${S.siegel[0]}</div><p class="q"><b>Du hast das Siegel „${esc(S.siegel[1])}“ gefunden.</b></p>${(() => { const nx = "Std" + String(+S.id.slice(3) + 1).padStart(2, "0"); const c = (window.PYR_TUER || {})[nx]; return c ? `<p class="q">🗝️ Türcode für die nächste Kammer:</p><div class="code">${esc(c)}</div><p class="q"><b>✏️ Schreibe den Code jetzt in dein Heft!</b></p>` : ""; })()}</div>${card({ c: "G", p: ["Weiter geht es mit dem ", ["Quiz", { b: 1 }], ". Tippe auf Weiter."] })}`;
    return `<h2>🔐 Der Tresor der Kammer</h2><div class="vault"><p class="q">${t.frage}</p>${t.felder.map((f, n) => `<div class="vrow"><label for="v${n}">${esc(f[0])}</label><input id="v${n}" inputmode="${f[2] || "numeric"}" autocomplete="off" maxlength="6"></div>`).join("")}<button class="vbtn" id="vok">🔑 Tresor öffnen</button><div id="vfb"></div></div><p class="foot">Den Code findest du in deinen Ergebnissen im Heft.</p>`; },
  quiz: (q, x) => { const a = st.q[x.n]; const tried = (a && a.t) || [];
    return `<h2>🧠 Quiz ${x.n + 1}/${S.quiz.length}</h2><p style="font-size:20px;font-weight:600">${esc(q.f)}</p><div class="opts">${q.o.map((o, n) => `<button class="opt${tried.includes(n) ? (n === q.ok ? " ok" : " no") : ""}" data-opt="${n}">${"ABC"[n]}&nbsp; ${esc(o)}</button>`).join("")}</div>${tried.includes(q.ok) ? `<div class="fb ok">✅ ${esc(q.r)}</div>` : tried.length ? `<div class="fb no">🤔 Noch nicht. ${esc(q.tip)} Versuch es noch einmal!</div>` : `<p class="foot">👆 Tippe auf deine Antwort.</p>`}`; },
  heft: () => `<h2>📒 Dein Merkhefteintrag</h2><div class="chips"><span class="chip heft">✏️ Schreibe schön und ordentlich ab. Datum dazu.</span><span class="chip">⏱️ 7 Min.</span></div>${S.heftHTML ? `<div class="heftl">${S.heftHTML}</div>` : `<div class="heft"><img src="${esc(S.heft)}" alt="${esc(S.heftAlt)}"></div>`}<div class="done">✅ <span><b>Fertig, wenn:</b> Der Eintrag steht vollständig in deinem Merkheft.</span></div>`,
  ende: () => { const n = S.quiz.length, r = S.quiz.filter((q, k) => st.q[k] && st.q[k].t[0] === q.ok).length;
    return `<h2>🎉 Kammer geschafft!</h2>${card({ c: "G", p: [["🧠 Quiz: ", { b: 1 }], r + " von " + n + " Fragen beim ersten Versuch richtig."] })}<p><b>Wie gut kannst du das?</b></p><div class="self">${["😀 Das kann ich sicher", "🙂 Das kann ich meistens", "😐 Das übe ich noch"].map((t, k) => `<button data-self="${k}" class="${st.self === k ? "on" : ""}">${t}</button>`).join("")}</div>${card({ c: "B", p: [["🔍 Kontrolliere dich: ", { b: 1 }], "Vergleiche deine Lösungen im Heft. Verbessere mit einer anderen Farbe."] })}${card({ c: "Y", p: [["📓 Noch Zeit? ", { b: 1 }], S.arbeitsheft] })}<button class="big" data-go="l0">🔍 Lösungen ansehen</button><a class="big" href="index.html" style="background:var(--L);border-color:var(--Lo)">🏠 Pyramiden-Plan</a>${S.next ? `<p class="foot">➡️ ${esc(S.next)}</p>` : ""}`; },
  lsg: l => `<h2>${esc(l.title)}</h2>${cards(l.cards)}`,
};

function draw() {
  const x = A[i]; st.at = x.id; save();
  document.getElementById("sec").textContent = S.kammer + " · " + S.titel;
  st.far = Math.max(st.far || 0, x.s); save();
  document.getElementById("steps").innerHTML = STP.map((t, n) => { const ok = n !== x.s && canJump(n); return `<button type="button" class="st${n === x.s ? " on" : n < x.s ? " dn" : ""}${ok ? " jump" : ""}" data-s="${n}"${ok ? ` title="Springe zu: ${t}"` : " disabled"}>${t}</button>`; }).join("");
  app.innerHTML = V[x.k](x.d, x);
  app.querySelectorAll(".labor").forEach(PYR.initLab);
  const tr = app.querySelector(".trn"); if (tr) PYR.initTrainer(tr, st, save, S.trainer);
  document.getElementById("prev").disabled = i === 0;
  const nx = document.getElementById("next");
  const lock = (x.k === "wahl" && !st.lvl) || (x.k === "quiz" && !(st.q[x.n] && st.q[x.n].t.includes(x.d.ok))) || (x.k === "tresor" && !trOpen());
  nx.disabled = lock || i === A.length - 1;
  nx.textContent = x.k === "wahl" && !st.lvl ? "Wähle einen Weg" : x.k === "quiz" && lock ? "Erst antworten" : x.k === "tresor" && lock ? "Erst Tresor öffnen" : x.k === "ende" ? "Lösungen ▶" : "Weiter ▶";
  document.getElementById("cnt").innerHTML = (i + 1) + " / " + A.length + ' · <span id="uhr"></span>'; uhr();
  window.scrollTo(0, 0);
}

function openVault() {
  const t = S.tresor[st.lvl];
  const ok = t.felder.every((f, n) => matchAns(document.getElementById("v" + n).value, f[1], f[3]));
  if (ok) { st.tr[st.lvl] = true; save(); try { const s = JSON.parse(localStorage.getItem("pyr-siegel") || "{}"); s[S.id] = true; localStorage.setItem("pyr-siegel", JSON.stringify(s)); } catch (e) {} draw(); }
  else document.getElementById("vfb").innerHTML = `<div class="fb no">🤔 Der Tresor bleibt zu. ${esc(t.tipp)}</div>`;
}

function checkKopf() {
  let r = 0; const it = S.kopf.items;
  document.querySelectorAll(".kq").forEach(box => { const q = it[+box.dataset.k]; let ok;
    if (q.o) { const sel = [...box.querySelectorAll(".kc.on")].map(x => +x.dataset.kc).sort().join(","); ok = sel === [].concat(q.ok).sort().join(","); }
    else ok = matchAns(box.querySelector(".kin").value, q.a, q.tol ? { tol: q.tol } : null);
    if (ok) r++;
    box.classList.toggle("good", ok); box.classList.toggle("bad", !ok);
    box.querySelector(".kf").textContent = ok ? "✅ richtig" : "❌ Richtig ist: " + (q.o ? [].concat(q.ok).map(m => q.o[m]).join(", ") : q.a[0] + (q.u ? " " + q.u : "")) + (q.w ? " · " + q.w : ""); });
  document.getElementById("kres").innerHTML = `<div class="fb ${r === it.length ? "ok" : "no"}">${r} von ${it.length} richtig. ${r === it.length ? "Super! 🎉" : "Schau dir die roten Aufgaben noch einmal an."}</div>`;
}
/* ---------- Stundenuhr: nach 35 Minuten Hinweis auf den Merkhefteintrag ---------- */
const UHR_MIN = 35;
let t0 = Date.now(); try { const k = "pyr-t0-" + S.id, v = +sessionStorage.getItem(k); if (v && Date.now() - v < 50 * 60000) t0 = v; else sessionStorage.setItem(k, String(t0)); } catch (e) {}
let uhrAus = false;
function uhr() {
  const m = Math.floor((Date.now() - t0) / 60000), c = document.getElementById("uhr"); if (c) c.textContent = "⏱️ " + m + " Min.";
  const x = A[i], spaet = m >= UHR_MIN && !uhrAus && x && !["heft", "ende", "lsg"].includes(x.k);
  let b = document.getElementById("uhrb");
  if (spaet && !b) { b = document.createElement("div"); b.id = "uhrb"; b.className = "uhrb"; b.innerHTML = `⏰ <b>${UHR_MIN} Minuten sind um.</b> Schreibe jetzt den Merkhefteintrag ab. <button class="wbtn" id="uhrgo">📒 Zum Merkhefteintrag</button><button class="wbtn alt" id="uhrx">Später</button>`; document.body.appendChild(b); document.getElementById("uhrgo").onclick = () => { uhrAus = true; b.remove(); go("heft"); }; document.getElementById("uhrx").onclick = () => { uhrAus = true; b.remove(); }; }
  if (!spaet && b) b.remove();
}
setInterval(uhr, 20000);
let timer = null;
const modal = document.getElementById("modal"), mp = document.getElementById("mpane");
const show = (title, html) => { mp.innerHTML = `<div class="dhead"><h2 style="margin:0">${title}</h2><button class="ib" id="mclose">✕ Schließen</button></div>${html}`; modal.hidden = false; };
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (b.id === "vok") return openVault();
  if (b.hasAttribute("data-bk")) { const l = b.nextElementSibling; l.hidden = !l.hidden; b.textContent = l.hidden ? "✅ Fertig – Musterlösung zeigen" : "🙈 Musterlösung verbergen"; return; }
  if (d.kc !== undefined) { const box = b.closest(".kq"), q = S.kopf.items[+box.dataset.k]; if (!q.multi) box.querySelectorAll(".kc").forEach(x => x.classList.remove("on")); b.classList.toggle("on"); return; }
  if (b.id === "kok") return checkKopf();
  if (d.go) return go(d.go);
  if (d.lvl) { st.lvl = d.lvl; A = seq(); i = A.findIndex(x => x.id === "wahl"); draw(); return; }
  if (d.opt !== undefined) { const x = A[i], k = x.n, n = +d.opt; st.q[k] = st.q[k] || { t: [] }; if (!st.q[k].t.includes(x.d.ok) && !st.q[k].t.includes(n)) st.q[k].t.push(n); draw(); return; }
  if (d.self !== undefined) { st.self = +d.self; draw(); return; }
  if (d.timer !== undefined) { clearInterval(timer); let s = (+d.timer || 5) * 60; const tick = () => { const m = Math.floor(s / 60), r = String(s % 60).padStart(2, "0"); b.textContent = s > 0 ? `⏱️ noch ${m}:${r}` : "⏰ Zeit ist um!"; if (s-- <= 0) clearInterval(timer); }; tick(); timer = setInterval(tick, 1000); }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.closest(".vault")) openVault(); });
const vb = document.getElementById("vorl"); if (vb) { if (!("speechSynthesis" in window)) vb.hidden = true; else vb.onclick = () => PYR.speak(app.innerText.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, "")); }
document.getElementById("next").onclick = () => { if (i < A.length - 1) { i++; draw(); } };
document.getElementById("prev").onclick = () => { if (i > 0) { i--; draw(); } };
document.getElementById("plan").onclick = () => go("plan");
document.getElementById("helpb").onclick = () => show("🆘 Hilfekarten", `<p class="foot">Öffne eine Hilfe nur, wenn du nicht weiterkommst. Du kannst auch das Video noch einmal anschauen.</p><div class="grid">${S.hilfe.map(([t, x], n) => card({ c: ["B", "Y", "G"][n % 3], p: [[t, { b: 1 }], "\n" + x] })).join("")}</div>`);
document.getElementById("wortb").onclick = () => show("📚 Wörter", `${table({ head: ["Wort", "Das bedeutet", "In meiner Sprache"], rows: S.woerter.map(w => [[w[0], { b: 1 }], w[1], "…"]) })}${card({ c: "Y", p: [["Satzbausteine\n", { b: 1 }], S.saetze.join("\n")] })}<p class="foot">✏️ Schreibe die Wörter ins Heft und das Wort in deiner Sprache daneben. 🌐 Du darfst eine Übersetzer-App benutzen.</p>`);
modal.onclick = e => { if (e.target === modal || e.target.id === "mclose") modal.hidden = true; };
document.addEventListener("keydown", e => { if (e.key === "Escape") modal.hidden = true; if (!modal.hidden || e.target.tagName === "INPUT") return; if (e.key === "ArrowRight" && !document.getElementById("next").disabled) document.getElementById("next").click(); if (e.key === "ArrowLeft") document.getElementById("prev").click(); });
/* ---------- Sperre über Türcodes (funktioniert auch ohne Speichern) ---------- */
const LKEY = "PHARAO"; // Lehrer-Schlüssel (hier ändern)
const TUER = { Std02: "NIL", Std03: "SAND", Std04: "SONNE", Std05: "PALME", Std06: "KAMEL", Std07: "FALKE", Std08: "LOTUS", Std09: "SPHINX", Std10: "OASE", Std11: "TEMPEL", Std12: "SKARABAEUS", Std13: "PAPYRUS", Std14: "OBELISK", Std15: "KROKODIL", Std16: "PHARAONIN" };
window.PYR_TUER = TUER;
function locked() {
  if (!TUER[S.id]) return false;
  try { if (localStorage.getItem("pyr-key") === "1") return false; const s = JSON.parse(localStorage.getItem("pyr-siegel") || "{}"); if (s["tuer-" + S.id]) return false; /* nur nach aktiver Code-Eingabe, nicht automatisch nach dem Siegel */ } catch (e) {}
  try { if (sessionStorage.getItem("pyr-open-" + S.id)) return false; } catch (e) {}
  return true;
}
if (locked()) {
  document.querySelector(".nav").hidden = true; document.getElementById("steps").hidden = true;
  document.getElementById("sec").textContent = S.kammer + " · " + S.titel;
  app.innerHTML = `<h2>🚪 Die Tür ist verschlossen</h2>${card({ c: "Y", p: ["Gib den ", ["Türcode", { b: 1 }], " ein. Du hast ihn im Tresor der vorherigen Kammer bekommen und in dein Heft geschrieben."] })}<div class="vault"><div class="vrow"><label for="lk">Türcode</label><input id="lk" autocomplete="off" inputmode="text"></div><button class="vbtn" id="lkok">🗝️ Tür öffnen</button><div id="lkfb"></div></div><a class="big" href="index.html">🏠 Zum Pyramiden-Plan</a>`;
  const unlock = () => { document.querySelector(".nav").hidden = false; document.getElementById("steps").hidden = false; draw(); }; /* sofort öffnen, ohne Neuladen: klappt auch ohne Browserspeicher */
  const tryOpen = () => { const v = norm(document.getElementById("lk").value);
    if (v !== "" && v === norm(LKEY)) { TEACH = true; try { localStorage.setItem("pyr-key", "1"); } catch (e) {} try { sessionStorage.setItem("pyr-open-" + S.id, "1"); } catch (e) {} return unlock(); }
    if (v !== "" && v === norm(TUER[S.id])) { try { const s = JSON.parse(localStorage.getItem("pyr-siegel") || "{}"); s["tuer-" + S.id] = true; localStorage.setItem("pyr-siegel", JSON.stringify(s)); } catch (e) {} try { sessionStorage.setItem("pyr-open-" + S.id, "1"); } catch (e) {} return unlock(); }
    document.getElementById("lkfb").innerHTML = `<div class="fb no">🤔 Der Code stimmt nicht. Schau in deinem Heft nach.</div>`; };
  document.getElementById("lkok").onclick = tryOpen;
  document.getElementById("lk").addEventListener("keydown", ev => { if (ev.key === "Enter") tryOpen(); });
} else draw();
}
