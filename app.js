/* Calendario dell’Avvento — logica della pagina.
   I testi e le impostazioni sono in dati.js. */
(() => {
"use strict";

/* ---------- 1. Composizione (fissa: non cambia mai tra un caricamento e l’altro) ----------
   Per ogni formato, le "file" del collage:
   [ [giorni], margine sinistro, margine destro ]                                          */
const FILE = {
  desktop: [
    [[1,2,3],"0%","2%"], [[4,5,6,7],"3%","0%"], [[8,9,10],"7%","4%"], [[11,12,13,14],"0%","3%"],
    [[15,16,17],"3%","9%"], [[18,19,20,21],"4%","0%"], [[22,23,24],"8%","5%"], [[25],"0%","0%"]
  ],
  tablet: [
    [[1,2],"0%","3%"], [[3,4,5],"3%","0%"], [[6,7],"8%","6%"], [[8,9,10],"0%","2%"],
    [[11,12],"4%","11%"], [[13,14,15],"2%","0%"], [[16,17],"11%","4%"], [[18,19,20],"0%","3%"],
    [[21,22],"5%","9%"], [[23,24],"9%","3%"], [[25],"0%","0%"]
  ],
  mobile: [
    [[1],"4%","8%"], [[2,3],"0%","0%"], [[4,5],"0%","0%"], [[6,7],"0%","0%"], [[8],"8%","32%"],
    [[9,10],"0%","0%"], [[11,12],"0%","0%"], [[13],"34%","6%"], [[14,15],"0%","0%"],
    [[16,17],"0%","0%"], [[18],"14%","26%"], [[19,20],"0%","0%"], [[21,22],"0%","0%"],
    [[23,24],"0%","0%"], [[25],"3%","3%"]
  ]
};
/* Per ogni giorno: [larghezza, dimensione, discesa (rem), rotazione (°), spostamento (%), posa]
   Sul telefono larghezza, discesa e spostamento vengono ridotti. */
const FORME = [
  [1.6,.94,0,-5,0,"a"],  [.9,.88,4.6,9,3,"b"],   [1.15,.9,1.4,-8,-2,"c"],
  [1,.86,.4,7,2,"c"],    [1.2,.96,3.2,-6,0,"a"], [.98,.9,0,11,-3,"b"],  [1.1,.9,2.4,-10,0,"a"],
  [1.15,.9,2.6,5,0,"b"], [.95,.82,0,-12,4,"c"],  [1.3,.94,3.4,6,0,"a"],
  [1,.92,1.8,-7,0,"a"],  [1.15,.88,0,10,-2,"c"], [.95,.96,3.8,-4,0,"b"], [1.2,.88,.9,8,2,"a"],
  [1.25,.9,0,-9,2,"c"],  [1,.84,3.6,6,0,"a"],    [1.15,.94,1.2,-5,-3,"b"],
  [.95,.84,3,12,0,"c"],  [1.25,.98,.2,-7,0,"a"], [1,.86,4,8,-2,"b"],    [1.1,.9,1.5,-11,0,"c"],
  [1.1,.92,.8,7,0,"a"],  [.95,.82,3.8,-8,3,"b"], [1.25,.96,1.6,5,0,"c"],
  [1,.96,1,-3,0,"a"]
];
/* misure particolari per i biscotti "soli" nella fila */
const LARGHEZZA_SOLO = { desktop: {25:"26rem"}, tablet: {25:"25rem"},
                         mobile: {1:"19rem", 8:"13rem", 13:"13rem", 18:"13rem", 25:"21rem"} };

const CHIAVE = `venticinque-pensieri-${ANNO}`;
const calma = matchMedia("(prefers-reduced-motion: reduce)");
const $ = (s, el = document) => el.querySelector(s);
const risorsa = nome => (window.RISORSE && window.RISORSE[nome]) || `assets/img/${nome}.webp`;

/* ---------- 2. Date: conta solo la data reale del dispositivo ---------- */
const adesso = () => new Date();
const sbloccato = g => adesso() >= new Date(ANNO, 11, g);          // mezzanotte locale
const eOggi = g => { const d = adesso(); return d.getFullYear() === ANNO && d.getMonth() === 11 && d.getDate() === g; };

/* ---------- 3. Memoria dei biscotti aperti ---------- */
function leggi() {
  try { const v = JSON.parse(localStorage.getItem(CHIAVE)); return Array.isArray(v) ? v : []; }
  catch { return []; }
}
const aperti = new Set(leggi());
function salva() {
  try { leggi().forEach(g => aperti.add(g)); localStorage.setItem(CHIAVE, JSON.stringify([...aperti])); }
  catch { /* navigazione privata o memoria bloccata: la pagina funziona comunque */ }
}

/* ---------- 4. Costruzione dei biscotti ---------- */
const materia = g => (g === 1 || g === 25) ? "royal" : DORATI.includes(g) ? "gold" : "ivory";

function crea(tag, classe, testo) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (testo !== undefined) e.textContent = testo;
  return e;
}
function immagine(classe, g, parte) {
  const i = crea("img", classe);
  i.src = risorsa(`${materia(g)}-${FORME[g-1][5]}-${parte}`);
  i.alt = ""; i.width = i.height = 520; i.draggable = false; i.decoding = "async";
  return i;
}

const celle = new Map();
for (const p of PENSIERI) {
  const el = crea("article", "giorno");
  el.dataset.giorno = p.giorno;
  if (materia(p.giorno) !== "ivory") el.classList.add("dorato");
  if (materia(p.giorno) === "royal") el.classList.add("speciale");
  celle.set(p.giorno, el);
}

/* Disegna il contenuto di una cella in base allo stato.
   La citazione entra nella pagina SOLO quando il biscotto è aperto. */
function disegna(g, nuovo = false) {
  const el = celle.get(g), libero = sbloccato(g), aperto = libero && aperti.has(g);
  const firma = `${libero}|${aperto}|${eOggi(g)}`;
  if (el.dataset.firma === firma && !nuovo) return;
  el.dataset.firma = firma;

  el.classList.toggle("chiuso", !libero);
  el.classList.toggle("pronto", libero && !aperto);
  el.classList.toggle("aperto", aperto);
  el.classList.toggle("oggi", eOggi(g));
  el.classList.toggle("nuovo", nuovo);
  el.classList.remove("tocco");

  const oggetto = crea("div", "oggetto");
  oggetto.append(crea("span", "alone"));
  if (materia(g) === "royal") oggetto.append(crea("span", "orbita"));
  oggetto.append(crea("span", "ombra"));

  if (aperto) {
    oggetto.append(immagine("meta sinistra", g, "left"), immagine("meta destra", g, "right"));
    oggetto.setAttribute("aria-hidden", "true");
  } else {
    const b = crea("button", "biscotto");
    b.type = "button"; b.disabled = !libero;
    b.setAttribute("aria-label", libero ? `Apri il biscotto del ${g} dicembre`
                                        : `Biscotto del ${g} dicembre, ancora chiuso`);
    b.append(immagine("figura", g, "whole"));
    b.addEventListener("click", () => apri(g));
    oggetto.append(b);
  }
  if (materia(g) !== "ivory" && !aperto)
    for (let i = 0; i < 3; i++) oggetto.append(crea("i", "scintilla"));

  const numero = crea("p", "numero", String(g));
  numero.setAttribute("aria-hidden", String(!aperto));
  if (eOggi(g) && !aperto) numero.append(crea("span", "nota", "oggi"));
  el.replaceChildren(oggetto, numero);

  if (aperto) el.append(biglietto(PENSIERI[g-1]));
}

function biglietto(p) {
  const lunghezza = p.originale.length;
  const f = crea("figure", "biglietto" + (lunghezza > 150 ? " lungo" : lunghezza > 75 ? " medio" : ""));
  f.tabIndex = -1;
  f.setAttribute("aria-label", `Pensiero del ${p.giorno} dicembre`);
  const q = crea("blockquote", "", `“${p.originale}”`); q.lang = p.lingua;
  f.append(q, crea("p", "traduzione", `“${p.italiano}”`), crea("figcaption", "autore", p.autore));
  return f;
}

/* ---------- 5. Disposizione responsive ---------- */
const calendario = $("#calendario");
const formato = () => innerWidth >= 1000 ? "desktop" : innerWidth >= 640 ? "tablet" : "mobile";
let formatoAttuale = "";

function componi() {
  const f = formato();
  if (f === formatoAttuale) return;
  formatoAttuale = f;
  const telefono = f === "mobile";
  const file = FILE[f].map(([giorni, sx, dx]) => {
    const fila = crea("div", "fila");
    fila.style.setProperty("--sx", sx); fila.style.setProperty("--dx", dx);
    for (const g of giorni) {
      const el = celle.get(g);
      let [w, s, y, r, x] = FORME[g-1];
      if (telefono) { w = 1 + (w - 1) * .55; y *= .55; x *= .5; s = Math.min(1, s + .07); }
      if (f === "tablet") y *= .75;
      if (giorni.length === 1) { y = 0; x = 0; s = 1; }
      const v = { "--w": w, "--s": s, "--y": `${y}rem`, "--r": `${r}deg`, "--x": `${x}%` };
      for (const k in v) el.style.setProperty(k, v[k]);
      el.style.maxWidth = "";
      el.dataset.solo = LARGHEZZA_SOLO[f][g] || (giorni.length === 1 ? "20rem" : "");
      fila.append(el);
    }
    return fila;
  });
  calendario.replaceChildren(...file);
  misure();
}
function misure() {
  for (const el of celle.values())
    el.style.maxWidth = el.dataset.solo && !el.classList.contains("aperto") ? el.dataset.solo : "";
}

/* ---------- 6. Intestazione ---------- */
function intestazione() {
  const n = [...aperti].filter(sbloccato).length;
  $("#aperti").textContent = n;
  $("#quota-piena").style.width = `${n / 25 * 100}%`;

  const oggi = PENSIERI.map(p => p.giorno).find(eOggi);
  let t;
  if (!sbloccato(1)) t = "Il primo biscotto si apre il 1° dicembre.";
  else if (n === 25) t = "Venticinque pensieri, ora tutti con te.";
  else if (oggi && !aperti.has(oggi)) t = `Il biscotto n. ${oggi} ti aspetta. Toccalo per aprirlo.`;
  else if (oggi && oggi < 25) t = "Il prossimo biscotto si apre a mezzanotte.";
  else t = "I biscotti ancora chiusi ti aspettano: aprili quando vuoi.";
  $("#stato").textContent = t;
}

function aggiorna() {
  for (const g of celle.keys()) if (!celle.get(g).classList.contains("tocco")) disegna(g);
  misure(); intestazione();
}

/* ---------- 7. Apertura ---------- */
const attendi = ms => new Promise(ok => setTimeout(ok, ms));
const inCorso = new Set();

async function apri(g) {
  if (!sbloccato(g) || aperti.has(g) || inCorso.has(g)) return;  // i giorni futuri restano chiusi
  inCorso.add(g);
  const el = celle.get(g), tipo = materia(g), ricco = tipo !== "ivory";
  const daTastiera = el.contains(document.activeElement) && document.activeElement.matches(":focus-visible");
  aperti.add(g); salva();               // salvato subito: resta aperto anche se si ricarica ora

  if (!calma.matches) {
    el.classList.add("tocco");
    await attendi(ricco ? 700 : 400);
  }
  // sposta con dolcezza i vicini mentre la composizione si riassesta
  const prima = new Map([...celle.values()].map(c => [c, c.getBoundingClientRect()]));
  disegna(g, !calma.matches);
  misure();
  // il biscotto toccato resta dove si trovava sullo schermo
  scrollBy({ top: el.getBoundingClientRect().top - prima.get(el).top, behavior: "instant" });

  if (!calma.matches) {
    for (const [c, r] of prima) {
      if (c === el) continue;
      const ora = c.getBoundingClientRect(), dx = r.left - ora.left, dy = r.top - ora.top;
      if ((dx || dy) && ora.top < innerHeight * 2 && ora.bottom > -innerHeight)
        c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }],
                  { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
    el.classList.add("unito");           // le due metà partono unite…
    const oggetto = $(".oggetto", el);
    oggetto.getBoundingClientRect();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("unito")));  // …e si separano
    effetti(g, oggetto);
  }
  intestazione();
  const p = PENSIERI[g-1];
  $("#annuncio").textContent = `Biscotto ${g} aperto. ${p.originale} ${p.autore}. ${p.italiano}`;

  await attendi(calma.matches ? 0 : 750);
  const carta = $(".biglietto", el);
  if (carta) {
    if (daTastiera) carta.focus({ preventScroll: true });
    // porta il biglietto in vista, se serve
    const alto = el.offsetHeight, y = el.getBoundingClientRect().top;
    if (y + alto > innerHeight - 16 || y < 0) {
      const margine = alto < innerHeight ? (innerHeight - alto) / 2 : 12;
      scrollBy({ top: y - margine, behavior: calma.matches ? "instant" : "smooth" });
    }
  }
  inCorso.delete(g);
  setTimeout(() => el.classList.remove("nuovo"), 2500);   // l’animazione non si ripete ruotando lo schermo
}

/* ---------- 8. Luce e particelle ---------- */
function effetti(g, oggetto) {
  const tipo = materia(g);
  const aggiungi = classe => {
    const e = crea("span", classe); oggetto.prepend(e);
    e.addEventListener("animationend", () => e.remove());
  };
  if (tipo !== "ivory") { aggiungi("bagliore"); if (g !== 1) aggiungi("raggi"); }
  if (g === 1) { aggiungi("anello"); aggiungi("anello"); }
  if (g === 25) aggiungi("anello");

  const r = oggetto.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .45;
  if (g === 1) {            // un inizio: pulviscolo che sale piano
    lancia(x, y, 55, "luce", { forza: 2.2, salita: -.025, vita: 150 });
    lancia(x, y, 14, "stella", { forza: 2.6, salita: -.015, vita: 120 });
  } else if (g === 25) {    // il regalo: tre onde leggere
    lancia(x, y, 40, "coriandolo", { forza: 6, salita: .07, vita: 190 });
    lancia(x, y, 30, "stella", { forza: 4.5, salita: .01, vita: 150 });
    setTimeout(() => lancia(x, y, 45, "luce", { forza: 3.4, salita: -.012, vita: 190 }), 450);
    setTimeout(() => lancia(x, y - 40, 36, "stella", { forza: 3, salita: .02, vita: 170 }), 1100);
  } else if (tipo === "gold") {
    lancia(x, y, 28, "coriandolo", { forza: 5, salita: .08, vita: 130 });
    lancia(x, y, 18, "stella", { forza: 3.8, salita: .01, vita: 100 });
    lancia(x, y, 16, "luce", { forza: 2.4, salita: -.01, vita: 110 });
  } else {
    lancia(x, y, 18, "luce", { forza: 1.9, salita: -.012, vita: 85 });
  }
}

const tela = $("#particelle"), ctx = tela.getContext("2d");
let granelli = [], ciclo = 0, ultimo = 0, scorrimento = 0;
const COLORI = ["#c9a656", "#e3ca8b", "#f4e7c4", "#b4924c", "#fffaf0"];

function ridimensiona() {
  const k = Math.min(devicePixelRatio || 1, 2);
  tela.width = innerWidth * k; tela.height = innerHeight * k;
  ctx.setTransform(k, 0, 0, k, 0, 0);
}
function lancia(x, y, quanti, forma, { forza, salita, vita }) {
  if (!granelli.length) scorrimento = scrollY;
  for (let i = 0; i < quanti; i++) {
    const a = Math.random() * Math.PI * 2, v = forza * (.3 + Math.random() * .7);
    granelli.push({ x, y, forma, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (forma === "coriandolo" ? 2 : .3),
      g: salita, eta: 0, vita: vita * (.65 + Math.random() * .5), d: 1.2 + Math.random() * 2.2,
      rot: Math.random() * 6, giro: (Math.random() - .5) * .2,
      c: COLORI[Math.floor(Math.random() * (forma === "coriandolo" ? 5 : 3))] });
  }
  if (!ciclo) { ultimo = performance.now(); ciclo = requestAnimationFrame(passo); }
}
function passo(ora) {
  const dt = Math.min((ora - ultimo) / 16.7, 3); ultimo = ora;
  const spost = scrollY - scorrimento; scorrimento = scrollY;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  granelli = granelli.filter(p => (p.eta += dt) < p.vita);
  for (const p of granelli) {
    const attrito = Math.pow(.965, dt);
    p.vx *= attrito; p.vy = p.vy * attrito + p.g * dt;
    p.x += p.vx * dt; p.y += p.vy * dt - spost; p.rot += p.giro * dt;
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.globalAlpha = Math.min(1, p.eta / 8) * Math.min(1, (p.vita - p.eta) / (p.vita * .4));
    ctx.fillStyle = p.c; ctx.shadowColor = "rgba(190,145,50,.75)"; ctx.shadowBlur = p.forma === "coriandolo" ? 0 : 7;
    if (p.forma === "coriandolo") {
      ctx.rotate(p.rot); ctx.scale(1, Math.cos(p.eta * .12 + p.rot));
      ctx.fillRect(-p.d * 1.7, -p.d * .55, p.d * 3.4, p.d * 1.1);
    } else if (p.forma === "stella") {
      const s = p.d * 2.4 * (.65 + .35 * Math.sin(p.eta * .2 + p.rot));
      ctx.fillStyle = "#caa24f"; ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
      ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill();
    } else {
      ctx.fillStyle = "#e6c677"; ctx.beginPath(); ctx.arc(0, 0, p.d * .8, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  ciclo = granelli.length ? requestAnimationFrame(passo) : 0;
  if (!ciclo) ctx.clearRect(0, 0, innerWidth, innerHeight);
}

/* ---------- 9. Mezzanotte e ritorno sulla pagina ----------
   La data viene sempre riletta dall’orologio: il timer serve solo a ricordare di guardarlo. */
let sveglia;
function programma() {
  clearTimeout(sveglia);
  const d = adesso(), mezzanotte = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  sveglia = setTimeout(() => { aggiorna(); programma(); }, Math.min(mezzanotte - d + 50, 20000));
}
const risveglio = () => { leggi().forEach(g => aperti.add(g)); aggiorna(); programma(); };
document.addEventListener("visibilitychange", () => { if (!document.hidden) risveglio(); });
addEventListener("focus", risveglio);
addEventListener("pageshow", risveglio);
addEventListener("storage", e => { if (e.key === CHIAVE) risveglio(); });
addEventListener("resize", () => { ridimensiona(); componi(); });

for (const g of celle.keys()) disegna(g);
componi(); intestazione(); ridimensiona(); programma();
})();
