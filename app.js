// SignBridge-AI study site: entrances, the blank-penalty decoder.
(() => {
  // ---- entrances: heading, then text, then figure, staggered per block
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sel = ".opener h2, .opener .lead, .opener .inpart, .body > h3, .body > p, .body > ul, .body > figure, .body > table, .body > .note, .body > .formula, .body > pre, .check, .live, .lineup li, .ans, .numbers, .side, .foot h2";
  const els = [...document.querySelectorAll(sel)];
  if (!reduce && "IntersectionObserver" in window && !matchMedia("print").matches) {
    let last = null, n = 0;
    els.forEach(el => {
      const parent = el.parentElement;
      n = parent === last ? n + 1 : 0; last = parent;
      el.style.setProperty("--d", Math.min(n, 4) * 75 + "ms");
      el.classList.add("reveal");
    });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach(el => io.observe(el));
    addEventListener("beforeprint", () => els.forEach(el => el.classList.add("in")));
  }

  // ---- the decoder
  const root = document.getElementById("decoder");
  if (!root) return;
  const REF = ["I", "WANT", "MEDICINE", "NOW"];
  // per step: probability of blank, best gloss, its probability
  const STEPS = [[.92, "I", .05], [.30, "I", .62], [.85, "I", .10], [.58, "WANT", .30], [.55, "WANT", .35], [.90, "WANT", .06],
                 [.64, "MEDICINE", .25], [.50, "MEDICINE", .44], [.88, "NOW", .08], [.70, "NOW", .20], [.80, "TODAY", .12], [.95, "NOW", .03]];
  const strip = root.querySelector("#strip"), range = root.querySelector("#bpen"), out = root.querySelector("#bout");
  strip.style.cssText = "display:grid;grid-template-columns:repeat(12,1fr);gap:4px;margin-top:10px";
  const cells = STEPS.map((s, i) => {
    const c = document.createElement("div");
    c.style.cssText = "padding:10px 4px 8px;text-align:center;font-size:.8rem;transition:background .25s,color .25s;min-width:0;overflow:hidden";
    strip.appendChild(c); return c;
  });
  function align(r, h) {
    const n = r.length, m = h.length, dp = [];
    for (let i = 0; i <= n; i++) { dp[i] = []; for (let j = 0; j <= m; j++) dp[i][j] = null; }
    dp[0][0] = [0, 0, 0, 0, 0];
    for (let i = 1; i <= n; i++) dp[i][0] = [i, 0, 0, i, 0];
    for (let j = 1; j <= m; j++) dp[0][j] = [j, 0, 0, 0, j];
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      const a = dp[i - 1][j - 1], same = r[i - 1] === h[j - 1];
      const cand = [same ? [a[0], a[1] + 1, a[2], a[3], a[4]] : [a[0] + 1, a[1], a[2] + 1, a[3], a[4]],
                    [dp[i - 1][j][0] + 1, dp[i - 1][j][1], dp[i - 1][j][2], dp[i - 1][j][3] + 1, dp[i - 1][j][4]],
                    [dp[i][j - 1][0] + 1, dp[i][j - 1][1], dp[i][j - 1][2], dp[i][j - 1][3], dp[i][j - 1][4] + 1]];
      cand.sort((x, y) => x[0] - y[0] || y[1] - x[1]); dp[i][j] = cand[0];
    }
    return dp[n][m];
  }
  function render(b) {
    out.textContent = b.toFixed(2);
    const win = STEPS.map(([pb, g, pg]) => (Math.log(pb) - b < Math.log(pg) ? g : "_"));
    const dec = []; let prev = null;
    win.forEach(s => { if (s !== prev && s !== "_") dec.push(s); prev = s; });
    win.forEach((s, i) => {
      const c = cells[i], on = s !== "_";
      c.innerHTML = `<div style="font-weight:600;font-size:.82rem;white-space:nowrap">${on ? s : "blank"}</div><div style="opacity:.7;margin-top:2px">step ${i + 1}</div>`;
      c.style.background = on ? (REF.includes(s) ? "#5a9bfc" : "#c8414a") : "#151b28";
      c.style.color = on ? "#0a0d14" : "#9aa3b4";
    });
    const [, C, S, D, I] = align(REF, dec);
    root.querySelector("#dec").textContent = dec.length ? dec.join(" ") : "(nothing)";
    root.querySelector("#err").textContent = `C ${C} · S ${S} · D ${D} · I ${I}`;
    root.querySelector("#wer").textContent = Math.round(100 * (S + D + I) / REF.length) + "%";
  }
  range.addEventListener("input", () => render(+range.value));
  root.querySelectorAll("[data-b]").forEach(btn => btn.addEventListener("click", () => { range.value = btn.dataset.b; render(+btn.dataset.b); }));
  render(+range.value);
})();
