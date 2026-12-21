
const PRESETS = {
  cutting: { label: "Fat Loss / Cutting", calDelta: -500, p: 35, c: 35, f: 30 },
  maintenance: { label: "Maintenance", calDelta: 0, p: 30, c: 40, f: 30 },
  bulking: { label: "Lean Bulk", calDelta: 300, p: 30, c: 45, f: 25 },
  "high-protein": { label: "High-Protein", calDelta: -300, p: 40, c: 35, f: 25 },
  keto: { label: "Keto", calDelta: -300, p: 25, c: 5, f: 70 },
  athlete: { label: "Balanced Athlete", calDelta: 150, p: 30, c: 50, f: 20 },
  recomp: { label: "Body Recomposition", calDelta: -150, p: 38, c: 37, f: 25 }
};

function initMacroLab() {
  const root = document.getElementById("macro-lab");
  if (!root) return;

  const defaultPreset = root.getAttribute("data-preset") || "cutting";
  let unit = "metric";
  let activePreset = PRESETS[defaultPreset] ? defaultPreset : "cutting";
  let pPct = PRESETS[activePreset].p;
  let cPct = PRESETS[activePreset].c;
  let fPct = PRESETS[activePreset].f;
  let calDelta = PRESETS[activePreset].calDelta;

  const sexEl = document.getElementById("mc-sex");
  const ageEl = document.getElementById("mc-age");
  const actEl = document.getElementById("mc-act");
  const mealsEl = document.getElementById("mc-meals");
  const metricFields = document.getElementById("unit-metric");
  const impFields = document.getElementById("unit-imperial");
  const cmEl = document.getElementById("mc-cm");
  const kgEl = document.getElementById("mc-kg");
  const ftEl = document.getElementById("mc-ft");
  const inEl = document.getElementById("mc-in");
  const lbEl = document.getElementById("mc-lb");

  const slP = document.getElementById("sl-p");
  const slC = document.getElementById("sl-c");
  const slF = document.getElementById("sl-f");

  const LOG_KEY = "macrocounter_meals_v1";
  function loadMeals() { try { return JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); } catch { return []; } }
  function saveMeals(m) { try { localStorage.setItem(LOG_KEY, JSON.stringify(m)); } catch {} }

  function rebalance(changed, val) {
    val = Math.max(5, Math.min(80, Math.round(val)));
    const rem = 100 - val;
    if (changed === "p") {
      const other = cPct + fPct || 1;
      pPct = val;
      cPct = Math.max(5, Math.round((cPct / other) * rem));
      fPct = Math.max(5, 100 - pPct - cPct);
      cPct = 100 - pPct - fPct;
    } else if (changed === "c") {
      const other = pPct + fPct || 1;
      cPct = val;
      pPct = Math.max(5, Math.round((pPct / other) * rem));
      fPct = Math.max(5, 100 - cPct - pPct);
      pPct = 100 - cPct - fPct;
    } else {
      const other = pPct + cPct || 1;
      fPct = val;
      pPct = Math.max(5, Math.round((pPct / other) * rem));
      cPct = Math.max(5, 100 - fPct - pPct);
      pPct = 100 - fPct - cPct;
    }
    slP.value = String(pPct);
    slC.value = String(cPct);
    slF.value = String(fPct);
    render();
  }

  function getTargets() {
    const sex = sexEl.value;
    const age = Number(ageEl.value) || 30;
    const act = Number(actEl.value) || 1.55;
    let cm, kg;
    if (unit === "metric") {
      cm = Number(cmEl.value) || 175;
      kg = Number(kgEl.value) || 78;
    } else {
      cm = ((Number(ftEl.value) || 5) * 12 + (Number(inEl.value) || 9)) * 2.54;
      kg = (Number(lbEl.value) || 172) * 0.453592;
    }
    const bmr = Math.round(10 * kg + 6.25 * cm - 5 * age + (sex === "male" ? 5 : -161));
    const tdee = Math.round(bmr * act);
    const targetCal = Math.max(1200, tdee + calDelta);
    const pG = Math.round((targetCal * (pPct / 100)) / 4);
    const cG = Math.round((targetCal * (cPct / 100)) / 4);
    const fG = Math.round((targetCal * (fPct / 100)) / 9);
    return { bmr, tdee, targetCal, pG, cG, fG };
  }

  function render() {
    const t = getTargets();
    const meals = Number(mealsEl.value) || 4;
    document.getElementById("lbl-p-pct").textContent = pPct + "%";
    document.getElementById("lbl-c-pct").textContent = cPct + "%";
    document.getElementById("lbl-f-pct").textContent = fPct + "%";

    document.getElementById("out-cal").textContent = String(t.targetCal);
    document.getElementById("out-tdee").textContent = "BMR " + t.bmr + " \u00b7 TDEE " + t.tdee + " kcal";
    document.getElementById("out-p").textContent = t.pG + "g";
    document.getElementById("out-c").textContent = t.cG + "g";
    document.getElementById("out-f").textContent = t.fG + "g";
    document.getElementById("out-p-meal").textContent = Math.round(t.pG / meals) + "g/meal";
    document.getElementById("out-c-meal").textContent = Math.round(t.cG / meals) + "g/meal";
    document.getElementById("out-f-meal").textContent = Math.round(t.fG / meals) + "g/meal";

    // Update SVG macro ring (circumference = 2 * pi * 54 = 339.29)
    const C = 339.29;
    const pLen = (pPct / 100) * C;
    const cLen = (cPct / 100) * C;
    const fLen = (fPct / 100) * C;
    const arcP = document.getElementById("ring-p");
    const arcC = document.getElementById("ring-c");
    const arcF = document.getElementById("ring-f");
    if (arcP && arcC && arcF) {
      arcP.setAttribute("stroke-dasharray", pLen + " " + C);
      arcP.setAttribute("stroke-dashoffset", "0");
      arcC.setAttribute("stroke-dasharray", cLen + " " + C);
      arcC.setAttribute("stroke-dashoffset", String(-pLen));
      arcF.setAttribute("stroke-dasharray", fLen + " " + C);
      arcF.setAttribute("stroke-dashoffset", String(-(pLen + cLen)));
    }
    renderMeals(t);
  }

  function renderMeals(t) {
    const list = loadMeals();
    let sp = 0, sc = 0, sf = 0;
    list.forEach(m => { sp += m.p; sc += m.c; sf += m.f; });
    const scal = Math.round(sp * 4 + sc * 4 + sf * 9);
    const remEl = document.getElementById("meal-rem");
    const listEl = document.getElementById("meal-log-ul");
    if (remEl) {
      remEl.textContent = "Logged: " + scal + " kcal (P " + sp + "g \u00b7 C " + sc + "g \u00b7 F " + sf + "g) | Remaining: " + (t.targetCal - scal) + " kcal (P " + (t.pG - sp) + "g \u00b7 C " + (t.cG - sc) + "g \u00b7 F " + (t.fG - sf) + "g)";
    }
    if (listEl) {
      if (!list.length) {
        listEl.innerHTML = "<li style='color:var(--muted)'>No meals logged today yet.</li>";
      } else {
        listEl.innerHTML = list.map((m, idx) =>
          '<li><div><strong>' + m.name + '</strong><br><span class="mono" style="font-size:0.78rem;color:var(--muted)">P ' + m.p + 'g &middot; C ' + m.c + 'g &middot; F ' + m.f + 'g</span></div><div class="mono" style="text-align:right"><strong>' + Math.round(m.p * 4 + m.c * 4 + m.f * 9) + ' kcal</strong><br><button type="button" class="preset-btn" data-del-m="' + idx + '" style="padding:2px 8px;font-size:0.72rem;margin-top:3px">Remove</button></div></li>'
        ).join("");
        listEl.querySelectorAll("[data-del-m]").forEach(btn => {
          btn.addEventListener("click", () => {
            const arr = loadMeals();
            arr.splice(Number(btn.getAttribute("data-del-m")), 1);
            saveMeals(arr);
            render();
          });
        });
      }
    }
  }

  document.querySelectorAll(".unit-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      unit = btn.getAttribute("data-unit");
      document.querySelectorAll(".unit-btn").forEach(b => b.classList.toggle("active", b === btn));
      metricFields.style.display = unit === "metric" ? "grid" : "none";
      impFields.style.display = unit === "imperial" ? "grid" : "none";
      render();
    });
  });

  document.querySelectorAll(".preset-btn[data-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      activePreset = btn.getAttribute("data-preset");
      const pr = PRESETS[activePreset];
      if (!pr) return;
      pPct = pr.p; cPct = pr.c; fPct = pr.f; calDelta = pr.calDelta;
      slP.value = String(pPct); slC.value = String(cPct); slF.value = String(fPct);
      document.querySelectorAll(".preset-btn[data-preset]").forEach(b => b.classList.toggle("active", b === btn));
      render();
    });
  });

  slP.addEventListener("input", () => rebalance("p", Number(slP.value)));
  slC.addEventListener("input", () => rebalance("c", Number(slC.value)));
  slF.addEventListener("input", () => rebalance("f", Number(slF.value)));
  [sexEl, ageEl, actEl, mealsEl, cmEl, kgEl, ftEl, inEl, lbEl].forEach(el => {
    if (el) el.addEventListener("input", render);
  });

  const addBtn = document.getElementById("add-meal-btn");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      const name = (document.getElementById("ml-name").value || "Quick Meal").trim();
      const p = Math.max(0, Number(document.getElementById("ml-p").value) || 0);
      const c = Math.max(0, Number(document.getElementById("ml-c").value) || 0);
      const f = Math.max(0, Number(document.getElementById("ml-f").value) || 0);
      if (p + c + f <= 0) return;
      const arr = loadMeals();
      arr.unshift({ name, p, c, f });
      saveMeals(arr);
      document.getElementById("ml-name").value = "";
      render();
    });
  }
  const clrBtn = document.getElementById("clr-meals-btn");
  if (clrBtn) clrBtn.addEventListener("click", () => { saveMeals([]); render(); });

  slP.value = String(pPct); slC.value = String(cPct); slF.value = String(fPct);
  document.querySelectorAll(".preset-btn[data-preset]").forEach(b => b.classList.toggle("active", b.getAttribute("data-preset") === activePreset));
  render();
}

function initProteinCalc() {
  const box = document.getElementById("protein-calc");
  if (!box) return;
  function update() {
    const wt = Number(document.getElementById("pc-wt").value) || 78;
    const u = document.getElementById("pc-unit").value;
    const kg = u === "lb" ? wt * 0.453592 : wt;
    const goal = document.getElementById("pc-goal").value;
    const ranges = {
      sedentary: [1.0, 1.2],
      general: [1.4, 1.8],
      fatloss: [1.8, 2.2],
      muscle: [1.6, 2.2],
      endurance: [1.4, 1.8]
    };
    const [lo, hi] = ranges[goal] || [1.6, 2.0];
    const loG = Math.round(kg * lo);
    const hiG = Math.round(kg * hi);
    const midG = Math.round((loG + hiG) / 2);
    document.getElementById("pc-range").textContent = loG + " - " + hiG + " g/day";
    document.getElementById("pc-mid").textContent = midG + " g/day";
    document.getElementById("pc-meal").textContent = Math.round(midG / 4) + " g / meal (4 meals)";
    document.getElementById("pc-cal").textContent = (midG * 4) + " kcal from protein";
  }
  box.addEventListener("input", update);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  initMacroLab();
  initProteinCalc();
});
