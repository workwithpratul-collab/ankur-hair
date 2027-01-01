import Lenis from "lenis";
const $ = (/** @type {string} */ s, /** @type {ParentNode} */ r = document) => /** @type {any} */ (r.querySelector(s));
const $$ = (/** @type {string} */ s, /** @type {ParentNode} */ r = document) => /** @type {any[]} */ ([...r.querySelectorAll(s)]);
const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hi = root.lang === "hi", up = hi ? "../" : "./", W = JSON.parse($("#w").textContent);
const clamp = (/** @type {number} */ x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (/** @type {number} */ t) => t * t * (3 - 2 * t);
const wait = (/** @type {number} */ ms) => new Promise((r) => setTimeout(r, ms));
/** @param {Element} e @param {(on:boolean)=>void} f */
const watch = (e, f, rootMargin = "0px", threshold = 0) => new IntersectionObserver((L) => f(L[L.length - 1].isIntersecting), { rootMargin, threshold }).observe(e);
/** @param {Element} e @param {()=>void} f */
const once = (e, f, rootMargin = "0px 0px -12% 0px") => { const o = new IntersectionObserver((L) => { if (L.some((x) => x.isIntersecting)) { o.disconnect(); f(); } }, { rootMargin }); o.observe(e); };
/** Canvas at the sharpness of the screen. @param {HTMLCanvasElement} c */
function fit(c) {
  const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return { g: /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), w, h, d };
}

/* ---- opening: the line is drawn, hair grows from it ---- */
async function opening() {
  const v = $("#veil");
  if (!root.classList.contains("first")) return;
  const { g, w, h, d } = fit($("canvas", v)), L = Math.min(w * 0.62, 760 * d), x0 = (w - L) / 2, y0 = h * 0.56, lift = L * 0.1;
  const at = (/** @type {number} */ t) => [x0 + L * t, y0 - Math.sin(Math.PI * t) * lift];
  const H = Array.from({ length: 190 }, (_, i) => ({ t: 0.02 + (0.96 * (i + Math.random() * 0.8)) / 190, l: (0.5 + Math.random() * 0.7) * L * 0.17, a: -1.05 + Math.random() * 0.22, b: 0.5 + Math.random() * 0.4, s: 0.45 + 0.35 * Math.random(), c: Math.random() }));
  await new Promise((done) => {
    const t0 = performance.now();
    const f = (/** @type {number} */ ms) => {
      const s = (ms - t0) / 1000, p = ease(clamp(s / 0.85));
      g.clearRect(0, 0, w, h); g.lineCap = "round";
      for (const q of H) {
        const k = clamp((s - q.s - q.t * 0.55) / 0.8); if (!k) continue;
        const [x, y] = at(q.t), l = q.l * (1 - (1 - k) ** 3); g.beginPath(); g.moveTo(x, y);
        g.quadraticCurveTo(x + Math.cos(q.a) * l * 0.6, y + Math.sin(q.a) * l * 0.6, x + Math.cos(q.a + q.b) * l, y + Math.sin(q.a + q.b) * l);
        g.strokeStyle = q.c > 0.6 ? "#EAE8E5" : q.c > 0.3 ? "#B8A79B" : "#7D6A5F"; g.lineWidth = (1 + q.c * 0.9) * d; g.stroke();
      }
      g.beginPath(); for (let i = 0; i <= 60 * p; i++) { const [x, y] = at(i / 60); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.strokeStyle = "#A896FF"; g.lineWidth = Math.max(5 * d, L * 0.012); if (p) g.stroke();
      if (s < 2) requestAnimationFrame(f); else done(0);
    };
    requestAnimationFrame(f);
  });
  await Promise.race([$("#hero img").decode().catch(() => {}), wait(1500)]);
  v.classList.add("go"); setTimeout(() => { root.classList.remove("first"); v.remove(); }, 850);
  await wait(250);
}

/* ---- arriving ---- */
const lenis = calm || matchMedia("(hover: none)").matches ? null : new Lenis({ autoRaf: true, lerp: 0.12 });
for (const g of $$(".facts ul, h1, .yet h2, dl, .yet ul")) [...g.children].forEach((c, i) => /** @type {HTMLElement} */ (c).style.setProperty("--n", String(i)));
const arrive = $$(".up, .draw, .open, .ln"), first = $("#hero");
if (calm) arrive.forEach((e) => e.classList.add("in"));
else {
  arrive.filter((e) => !first.contains(e)).forEach((e) => once(e, () => e.classList.add("in")));
  opening().then(() => arrive.filter((e) => first.contains(e)).forEach((e) => e.classList.add("in")));
}
addEventListener("click", (e) => {
  const a = /** @type {Element} */ (e.target).closest?.('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute("href").slice(1), to = id === "main" ? document.body : document.getElementById(id); if (!to) return;
  e.preventDefault(); shut();
  const o = { offset: 0 }; lenis ? lenis.scrollTo(to, o) : to.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  history.replaceState(null, "", id === "main" ? location.pathname : `#${id}`);
  const h = $("h2, h1", to); if (h) { h.tabIndex = -1; h.style.outline = "none"; h.focus({ preventScroll: true }); }
});

/* ---- header and menu ---- */
const top = $("#top"), menu = $("#menu");
function shut() { document.body.classList.remove("menu"); menu.setAttribute("aria-expanded", "false"); menu.textContent = menu.dataset.open; lenis?.start(); document.body.style.overflow = ""; }
menu.onclick = () => {
  if (document.body.classList.contains("menu")) return shut();
  document.body.classList.add("menu"); menu.setAttribute("aria-expanded", "true"); menu.textContent = menu.dataset.close; lenis?.stop(); document.body.style.overflow = "hidden";
};
addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu")) { shut(); menu.focus(); } });
top.addEventListener("focusout", (/** @type {FocusEvent} */ e) => { if (e.relatedTarget && !top.contains(e.relatedTarget)) shut(); });
let y0 = scrollY;
const day = $(".hours");
function onScroll() {
  const y = scrollY; top.classList.toggle("solid", y > innerHeight * 0.6);
  if (Math.abs(y - y0) > 6) { top.classList.toggle("away", y > y0 && y > 260 && !document.body.classList.contains("menu") && !top.matches(":focus-within")); y0 = y; }
  if (!calm) { const r = day.getBoundingClientRect(); day.style.setProperty("--p", String(clamp((innerHeight * 0.72 - r.top) / r.height))); }
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
first.addEventListener("pointermove", (/** @type {PointerEvent} */ e) => { const r = first.getBoundingClientRect(); first.style.setProperty("--mx", `${e.clientX - r.left}px`); first.style.setProperty("--my", `${e.clientY - r.top}px`); });

/* ---- rendered pictures that play like one moving 3D scene ---- */
class Reel {
  /** @param {HTMLCanvasElement} c @param {string} name @param {number} n @param {[number,number]} focus */
  constructor(c, name, n, focus) {
    this.c = c; this.n = n; this.focus = focus; this.at = 0; this.im = /** @type {HTMLImageElement[]} */ ([]); this.ok = new Set(); this.on = false;
    this.url = (/** @type {number} */ i) => `${up}art/${n < 49 ? "s" : "l"}/${name}-${String(i).padStart(2, "0")}.webp`;
    once(c, () => this.load(), "1400px 0px"); watch(c, (v) => { this.on = v; if (v) this.draw(); });
    addEventListener("resize", () => this.draw());
  }
  async load() {
    // rough first, then every picture in between
    const order = [0, this.n - 1]; for (const s of [12, 6, 3, 1]) for (let i = 0; i < this.n; i += s) if (!order.includes(i)) order.push(i);
    const one = async () => { for (let i; (i = order.shift()) !== undefined; ) { const m = new Image(); m.src = this.url(i); try { await m.decode(); this.im[i] = m; this.ok.add(i); if (this.on) this.draw(); } catch { /* the nearest one stands in */ } } };
    this.ready = Promise.all([one(), one(), one(), one()]); await this.ready;
  }
  near(/** @type {number} */ i) { for (let d = 0; d < this.n; d++) { if (this.ok.has(i - d)) return this.im[i - d]; if (this.ok.has(i + d)) return this.im[i + d]; } return null; }
  /** @param {number} [x] position in pictures */
  draw(x = this.at) {
    this.at = clamp(x, 0, this.n - 1); const i = Math.floor(this.at), k = this.at - i, a = this.near(i); if (!a) return;
    const { g, w, h } = fit(this.c), s = Math.max(w / a.width, h / a.height), W_ = a.width * s, H_ = a.height * s, X = (w - W_) * this.focus[0], Y = (h - H_) * this.focus[1];
    g.globalAlpha = 1; g.drawImage(a, X, Y, W_, H_); const b = k > 0.02 && this.ok.has(i + 1) && this.im[i + 1]; if (b) { g.globalAlpha = k; g.drawImage(b, X, Y, W_, H_); g.globalAlpha = 1; }
  }
}

/* one hair: a 10 second film of the 3D scene */
{
  const v = /** @type {HTMLVideoElement} */ ($("#graft")), B = $$(".steps button"), play = $("#gplay"), CUT = [0, 0.34, 0.66, 1], LEN = 10;
  const load = () => { if (!v.src) { v.preload = "auto"; v.src = `${up}art/one-${innerWidth < 760 ? "s" : "l"}.mp4`; } };
  const show = () => {
    const p = clamp(v.currentTime / (v.duration || LEN));
    v.style.setProperty("--oy", `${60 - 60 * ease(clamp((p - 0.06) / 0.2)) * (1 - ease(clamp((p - 0.74) / 0.2)))}%`);
    B.forEach((b, i) => { b.firstElementChild.style.setProperty("--p", String(clamp((p - CUT[i]) / (CUT[i + 1] - CUT[i])))); b.classList.toggle("on", p >= CUT[i] && (p < CUT[i + 1] || i === 2)); });
  };
  const say = () => (play.textContent = v.paused ? play.dataset.play : play.dataset.stop);
  const tick = () => { show(); if (!v.paused) requestAnimationFrame(tick); };
  const go = () => { load(); if (v.ended) v.currentTime = 0; v.play().catch(() => {}); };
  let mine = false; // paused only because it left the screen
  v.addEventListener("play", () => { say(); tick(); }); v.addEventListener("pause", say); v.addEventListener("ended", say); v.addEventListener("seeked", show);
  play.onclick = () => { mine = false; if (v.paused) go(); else v.pause(); };
  B.forEach((b, i) => (b.onclick = () => { load(); v.currentTime = LEN * (calm ? CUT[i + 1] - 0.01 : CUT[i]) + 0.01; if (!calm) go(); }));
  once(v, load, "1400px 0px"); show();
  if (!calm) { once(v, go, "0px 0px -35% 0px"); watch(v, (on) => { if (on && mine) { mine = false; go(); } else if (!on && !v.paused) { mine = true; v.pause(); } }); }
}
/* the year */
{
  const r = new Reel($("#months"), "months", innerWidth < 760 ? 25 : 49, [0.5, 0.6]), s = $("#month"), now = $(".now"), B = $$(".bar button"), fmt = new Intl.NumberFormat("en");
  let m = 0, raf = 0;
  const set = (/** @type {number} */ v) => {
    m = clamp(v, 0, 12); s.value = String(m); s.style.setProperty("--p", String(m / 12)); r.draw((m / 12) * (r.n - 1));
    const t = now.dataset.t.replace("{n}", fmt.format(Math.round(m))); if (now.textContent !== t) now.textContent = t; s.setAttribute("aria-valuetext", t);
    const i = m < 0.6 ? 0 : m < 3.5 ? 1 : m < 5.6 ? 2 : m < 9.6 ? 3 : 4; B.forEach((b, j) => b.classList.toggle("on", i === j));
  };
  const run = (/** @type {number} */ to, /** @type {number} */ ms) => {
    cancelAnimationFrame(raf); if (calm) return set(to); const a = m, t0 = performance.now();
    const f = (/** @type {number} */ t) => { const k = clamp((t - t0) / ms); set(a + (to - a) * (ms > 3000 ? k : ease(k))); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
  };
  s.addEventListener("input", () => { cancelAnimationFrame(raf); set(Number(s.value)); });
  B.forEach((b) => (b.onclick = () => run(Number(b.dataset.m), 400 + 260 * Math.abs(m - Number(b.dataset.m)))));
  set(0); if (!calm) once($(".bar"), () => run(12, 9000), "0px 0px -8% 0px");
  // arriving by link or with the slider off screen still shows the finished year
}
/* how many grafts */
{
  const c = $("#head"), B = $$(".cost fieldset input"), A = { front: [1400, 1800], mid: [1100, 1500], crown: [1500, 2000] }, POOL = 6000;
  const nf = new Intl.NumberFormat("en-IN"), rs = (/** @type {number} */ n) => `₹${nf.format(Math.round(n / 5000) * 5000)}`;
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // head seen from above, forehead at the top, in a 900 x 1040 frame
  /** @type {{x:number,y:number,z:string,k:number,n:number}[]} */ const D = [], E = [];
  const inside = (/** @type {number} */ x, /** @type {number} */ y, s = 1) => ((x - 450) / (318 * s)) ** 2 + ((y - 560) / (408 * s)) ** 2 < 1;
  const zone = (/** @type {number} */ x, /** @type {number} */ y) => { const line = 236 + ((x - 450) / 250) ** 2 * 90, e = ((x - 450) / 250) ** 2 + ((y - 560) / 330) ** 2; if (y < line) return ""; if (((x - 450) / 150) ** 2 + ((y - 742) / 128) ** 2 < 1) return "crown"; if (e > 1) return y > line + 60 ? "own" : ""; return y < 410 ? "front" : y < 630 ? "mid" : "own"; };
  const want = { front: 80, mid: 65, crown: 88, own: 950 }, got = { front: 0, mid: 0, crown: 0, own: 0 };
  for (let i = 0; i < 40000; i++) {
    const x = 120 + rnd() * 660, y = 140 + rnd() * 840; if (!inside(x, y, 0.97)) continue; const z = /** @type {keyof typeof want} */ (zone(x, y)); if (!z || got[z] >= want[z]) continue;
    const gap = z === "own" ? 12.5 : 24; if ((z === "own" ? E : D).some((q) => (q.x - x) ** 2 + (q.y - y) ** 2 < gap * gap)) continue; got[z]++; (z === "own" ? E : D).push({ x, y, z, k: 0, n: rnd() });
  }
  let raf = 0;
  const hair = (/** @type {CanvasRenderingContext2D} */ g, /** @type {{x:number,y:number,n:number}} */ q, /** @type {number} */ l) => { const a = Math.atan2(q.y - 735, q.x - 470) + 1.0 + q.n * 0.4; g.moveTo(q.x, q.y); g.quadraticCurveTo(q.x + Math.cos(a) * l * 0.6, q.y + Math.sin(a) * l * 0.6, q.x + Math.cos(a + 0.5) * l, q.y + Math.sin(a + 0.5) * l); };
  const paint = () => {
    raf = 0; const { g, w } = fit(c); g.setTransform(w / 900, 0, 0, w / 900, 0, 0); g.clearRect(0, 0, 900, 1040); let more = false;
    g.fillStyle = "#C98F6B"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(450 + s * 322, 560, 34, 74, s * 0.12, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(410, 158); g.quadraticCurveTo(450, 92, 490, 158); g.fill();
    const sh = g.createRadialGradient(390, 470, 60, 450, 560, 430); sh.addColorStop(0, "#D9A583"); sh.addColorStop(0.6, "#C98F6B"); sh.addColorStop(1, "#A66D4B"); g.fillStyle = sh; g.beginPath(); g.ellipse(450, 560, 318, 408, 0, 0, 7); g.fill();
    g.lineCap = "round"; g.strokeStyle = "#17110E"; g.lineWidth = 3.4; g.beginPath(); for (const q of E) hair(g, q, 34); g.stroke();
    const on = new Set(B.filter((b) => b.checked).map((b) => b.value));
    for (const q of D) { const to = on.has(q.z) ? 1 : 0; if (!calm) { q.k += (to - q.k) * (0.05 + q.n * 0.12); if (Math.abs(to - q.k) > 0.004) more = true; else q.k = to; } else q.k = to; }
    g.fillStyle = "#8E5E43"; g.beginPath(); for (const q of D) { g.moveTo(q.x + 3, q.y); g.arc(q.x, q.y, 3, 0, 7); } g.fill();
    g.strokeStyle = "#17110E"; g.lineWidth = 3.4; g.beginPath(); for (const q of D) if (q.k > 0.02) hair(g, q, 34 * q.k); g.stroke();
    g.fillStyle = "#4B2BD1"; g.beginPath(); for (const q of D) if (q.k > 0.02) { g.moveTo(q.x + 7 * q.k, q.y); g.arc(q.x, q.y, 7 * q.k, 0, 7); } g.fill();
    if (more) raf = requestAnimationFrame(paint);
  };
  const book = $("#myplan");
  const sum = () => {
    const on = B.filter((b) => b.checked), a = on.reduce((t, b) => t + A[/** @type {keyof typeof A} */ (b.value)][0], 0), z = on.reduce((t, b) => t + A[/** @type {keyof typeof A} */ (b.value)][1], 0);
    $("#grafts").textContent = a ? `${nf.format(a)} ${hi ? "से" : "to"} ${nf.format(z)}` : W["c.none"]; $("#gunit").hidden = !a; $("#price").textContent = a ? `${rs(a * 55)} ${hi ? "से" : "to"} ${rs(z * 65)}` : "";
    const d = z > 3000 ? 2 : 1, p = Math.round(((a + z) / 2 / POOL) * 20) * 5; $("#days").textContent = a ? W[d > 1 ? "c.days2" : "c.days"].replace("{n}", d) : "";
    $(".pool").style.setProperty("--p", String(p / 100)); $("#pool").textContent = a ? W[on.length > 2 ? "c.big" : "c.res"].replace("{p}", p) : "";
    const names = on.map((b) => b.nextElementSibling.textContent).join(", "); book.textContent = book.dataset.t.replace("{n}", `${names}. ${$("#grafts").textContent} ${W["c.g"]}`); if (!a) book.hidden = true;
    raf ||= requestAnimationFrame(paint);
  };
  B.forEach((b) => b.addEventListener("change", sum)); $("#plan").addEventListener("click", () => (book.hidden = !B.some((b) => b.checked)));
  c.addEventListener("click", (/** @type {MouseEvent} */ e) => { const r = c.getBoundingClientRect(), z = zone(((e.clientX - r.left) / r.width) * 900, ((e.clientY - r.top) / r.width) * 900), b = B.find((q) => q.value === z); if (b) { b.checked = !b.checked; sum(); } });
  addEventListener("resize", () => (raf ||= requestAnimationFrame(paint))); sum();
}
/* booking: this is a concept, so nothing leaves the page */
{
  const f = $("form"), done = $(".done");
  const check = (/** @type {any} */ i, /** @type {boolean} */ ok) => { const e = document.getElementById(i.getAttribute("aria-describedby")); e.textContent = ok ? "" : e.dataset.t; i.setAttribute("aria-invalid", String(!ok)); return ok; };
  const name = f.elements.name, phone = f.elements.phone, good = () => [check(name, name.value.trim().length > 1), check(phone, phone.value.replace(/\D/g, "").length > 9)];
  f.addEventListener("submit", (/** @type {SubmitEvent} */ e) => { e.preventDefault(); const r = good(); if (!r[0]) return name.focus(); if (!r[1]) return phone.focus(); const h = $("h3", done); h.textContent = h.dataset.t.replace("{n}", name.value.trim()); f.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); });
  [name, phone].forEach((i) => i.addEventListener("input", () => i.getAttribute("aria-invalid") === "true" && good()));
}
