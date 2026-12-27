const MODULES = [
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"ECHO for D'", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"Echo", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"RUSH / Shock", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"IVC + VExUS", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"Lung Ultrasound", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"Diaphragm", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"ONSD", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"TCD", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"Airway US", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"US-guided CVC", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"DVT", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"Aorta", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"Gastric US", href:"usg-pocus.html" },
  { c:"usg", l:"USG / POCUS", col:"#1D4F8A", bg:"#eef6ff", n:"e-FAST", href:"usg-pocus.html" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"RSI", href:"kalkulator-rsi.html" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"Pre-op" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"NMB & Reversal" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"MAC menurut Umur" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"Anestesi Anak" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"PONV & PACU" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"MABL" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"Regional Anestesi" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"Regional Blok", href:"regional-blok.html" },
  { c:"ok", l:"Kamar Operasi", col:"#46308F", bg:"#f5f1fe", n:"Opioid Konversi" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Ventilator", href:"ventilator-icu.html" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"NIV" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"HFNC" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Infus ICU", href:"kalkulator-syringe-pump.html" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"TPE" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Nutrisi ICU" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Glikemik" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"CRRT" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"SOFA-2", href:"skor-icu.html" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"RASS + CAM-ICU", href:"skor-icu.html" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"AKI Staging", href:"skor-icu.html" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"AGD + Anion Gap" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Syok Septik Refrakter" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Perfusi Jaringan" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"MostCare" },
  { c:"icu", l:"ICU", col:"#0F5A3E", bg:"#eefaf5", n:"Shock Index & MAP" },
  { c:"emerg", l:"Emergency", col:"#8E1D44", bg:"#fff0f4", n:"Code Blue", href:"code-blue.html" },
  { c:"emerg", l:"Emergency", col:"#8E1D44", bg:"#fff0f4", n:"Krisis OR", href:"krisis-kamar-operasi.html" },
  { c:"klinis", l:"Klinis", col:"#8A3E08", bg:"#fff5ee", n:"Renal + Antibiotik" },
  { c:"klinis", l:"Klinis", col:"#8A3E08", bg:"#fff5ee", n:"Elektrolit" },
  { c:"klinis", l:"Klinis", col:"#8A3E08", bg:"#fff5ee", n:"Osmolalitas" },
  { c:"klinis", l:"Klinis", col:"#8A3E08", bg:"#fff5ee", n:"CVC Depth" }
];

let activeCat = "all";
const modGrid = document.getElementById("modGrid");
const modSearch = document.getElementById("modSearch");
const modCount = document.getElementById("modCount");

function renderModules() {
  const q = (modSearch.value || "").trim().toLowerCase();
  const list = MODULES.filter(m => (activeCat === "all" || m.c === activeCat) && (!q || m.n.toLowerCase().includes(q) || m.l.toLowerCase().includes(q)));
  modCount.textContent = `Menampilkan ${list.length} dari ${MODULES.length} modul`;
  modGrid.innerHTML = list.map(m => {
    const tag = m.href ? `a href="${m.href}"` : "div";
    const end = m.href ? "a" : "div";
    return `<${tag} class="mod-item" style="--mc:${m.col}; --mbg:${m.bg}"><span class="mod-cat">${m.l}</span><span class="mod-name">${m.n}${m.href ? " →" : ""}</span></${end}>`;
  }).join("");
}
document.querySelectorAll("#catPills .cat-pill").forEach(b => {
  b.addEventListener("click", () => {
    activeCat = b.dataset.cat;
    document.querySelectorAll("#catPills .cat-pill").forEach(x => x.classList.toggle("active", x === b));
    renderModules();
  });
});
modSearch.addEventListener("input", renderModules);
renderModules();

// IDENTICAL AYAT DULU 60FPS 3D TITANIUM ZIG-ZAG ENGINE (ALWAYS ACTIVE ON >=640px!)
let curSlide = 12, lastAutoStation = -1;
const slideEls = Array.from(document.querySelectorAll("#screenVp .slide"));
const flyingStage = document.getElementById("flyingStage");
const body3d = document.getElementById("titaniumBody");
const screenVp = document.getElementById("screenVp");
const silLayer = document.getElementById("silLayer");
const glare = document.getElementById("screenGlare");
const cbVid = document.getElementById("cbVid");
const slots = Array.from(document.querySelectorAll(".phone-slot[data-station]"));

function goSlide(idx) {
  const next = (idx + slideEls.length) % slideEls.length;
  curSlide = next;
  slideEls.forEach((el, i) => el.classList.toggle("active", i === curSlide));
  if (curSlide === 9 && cbVid) cbVid.play().catch(() => {});
}
function pickSlide(btn, idx) {
  btn.parentElement.querySelectorAll(".s-tab").forEach(b => b.classList.toggle("active", b === btn));
  goSlide(idx);
}
function toggleCbSound(btn) {
  btn.parentElement.querySelectorAll(".s-tab").forEach(b => b.classList.toggle("active", b === btn));
  goSlide(9);
  if (!cbVid) return;
  cbVid.muted = !cbVid.muted;
  if (!cbVid.muted) { cbVid.currentTime = 0; cbVid.play().catch(() => {}); }
  btn.textContent = cbVid.muted ? "🔊 Dengar Contoh Suara" : "🔇 Matikan Suara";
}

if (body3d) {
  let startX = null, dragging = false;
  body3d.addEventListener("pointerdown", e => { startX = e.clientX; dragging = true; });
  window.addEventListener("pointerup", e => {
    if (!dragging || startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 34) goSlide(curSlide + (dx < 0 ? 1 : -1));
    startX = null; dragging = false;
  });

  let targetMX = -0.26, targetMY = 0.08, curRY = -8, curRX = 2;
  let curX = null, curY = null, smoothScrollY = window.scrollY;
  window.addEventListener("pointermove", e => {
    targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  const lerp = (a, b, t) => a + (b - a) * t;
  const smootherstep = t => t * t * t * (t * (t * 6 - 15) + 10);

  function tick() {
    if (window.innerWidth >= 640 && slots.length >= 2) {
      smoothScrollY = lerp(smoothScrollY, window.scrollY, 0.16);
      if (Math.abs(window.scrollY - smoothScrollY) < 0.5) smoothScrollY = window.scrollY;
      const rects = slots.map(el => el.getBoundingClientRect());
      const docCenters = rects.map(r => r.top + window.scrollY + r.height * 0.5);
      const vpCenter = smoothScrollY + window.innerHeight * 0.52;
      const focusY = (smoothScrollY < 4) ? docCenters[0] : Math.max(docCenters[0], vpCenter);

      let seg = 0;
      for (let i = 0; i < docCenters.length - 1; i++) {
        if (focusY >= docCenters[i]) seg = i;
      }
      const span = Math.max(1, docCenters[seg + 1] - docCenters[seg]);
      const rawT = Math.min(1, Math.max(0, (focusY - docCenters[seg]) / span));

      let ease = 0;
      if (rawT <= 0.16) ease = 0;
      else if (rawT >= 0.84) ease = 1;
      else ease = smootherstep((rawT - 0.16) / 0.68);

      const rA = rects[seg], rB = rects[seg + 1];
      const wantX = lerp(rA.left, rB.left, ease);
      const wantY = lerp(rA.top, rB.top, ease);

      if (curX === null) { curX = wantX; curY = wantY; }
      else { curX = lerp(curX, wantX, 0.18); curY = lerp(curY, wantY, 0.42); }

      const silCurve = (ease <= 0.02 || ease >= 0.98) ? 0 : Math.pow(Math.sin(ease * Math.PI), 0.78);
      flyingStage.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${(1 - silCurve * 0.05).toFixed(3)})`;
      screenVp.style.opacity = (1 - silCurve * 0.32).toFixed(3);
      silLayer.style.opacity = (silCurve * 0.82).toFixed(3);

      const lastR = rects[rects.length - 1];
      const pastEnd = lastR.bottom < -40;
      flyingStage.style.opacity = pastEnd ? "0" : (1 - silCurve * 0.22).toFixed(3);
      flyingStage.style.pointerEvents = (pastEnd || silCurve > 0.25) ? "none" : "auto";
      flyingStage.style.zIndex = (silCurve > 0.08) ? "45" : "49";

      const activeSt = (ease >= 0.5) ? seg + 1 : seg;
      slots.forEach((el, idx) => {
        const halo = el.querySelector(".dock-halo");
        if (halo) halo.classList.toggle("lit", idx === activeSt && silCurve < 0.08);
      });
      if (activeSt !== lastAutoStation) {
        lastAutoStation = activeSt;
        goSlide(Number(slots[activeSt].dataset.slide || 0));
      }

      const dir = (rB.left > rA.left) ? 1 : -1;
      const wantRY = targetMX * 24 + Math.sin(ease * Math.PI) * 22 * dir;
      const wantRX = -targetMY * 10;
      curRY = lerp(curRY, wantRY, 0.11);
      curRX = lerp(curRX, wantRX, 0.11);
      body3d.style.transform = `rotateY(${curRY.toFixed(2)}deg) rotateX(${curRX.toFixed(2)}deg)`;
      glare.style.background = `linear-gradient(${(115 + curRY * 0.8).toFixed(0)}deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.02) ${(35 + curRY * 1.1).toFixed(0)}%, transparent 68%)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
