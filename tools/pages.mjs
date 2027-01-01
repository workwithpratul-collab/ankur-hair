// Writes index.html (English) and hi/index.html (Hindi) from one template.
import { mkdirSync, writeFileSync } from "node:fs";
import { W } from "../src/words.js";

/** The marker lines, drawn on each portrait in a 400 x 500 frame. */
const MARK = {
  hairline: "M106 162C116 130 150 117 198 113s76 10 91 46",
  crown: "M203 100c44-8 76 20 76 58s-34 60-70 58-64-28-60-62 24-52 62-55",
  thinning: "M96 216C76 146 106 68 184 55c80-9 138 58 120 160-44-27-160-30-208 1Z",
  beard: "M270 196c-4 42-34 66-72 67-14 0-25-6-33-15",
  women: "M189 40c-22 38-16 82 10 112 32-30 34-76 14-114",
};
const N = [1, 2, 3, 4, 5, 6];
const arc = (/** @type {string} */ c) => `<svg class="arc ${c}" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path class="fill" d="M0 91V80C300 16 560 4 720 4s420 12 720 76v11Z"/></svg>`;
const swoop = `<svg class="swoop draw" viewBox="0 0 610 52" aria-hidden="true"><path pathLength="1" d="M6 42C92 16 196 7 300 9s214 12 304 34"/></svg>`;

/** @param {0|1} l */
function page(l) {
  const t = (/** @type {string} */ k) => { if (!W[k]) throw new Error(`No words for ${k}`); return W[k][l]; };
  const up = l ? "../" : "./", art = `${up}art/`;
  const pic = (/** @type {string} */ n, /** @type {string} */ alt, /** @type {string} */ sizes, w = 1672, h = 941, lazy = true) =>
    `<img src="${art}${n}.webp" srcset="${art}${n}-s.webp ${w === 1040 ? 640 : 900}w, ${art}${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'} />`;
  const links = [["which", "n1"], ["one", "n2"], ["year", "n3"], ["cost", "n4"], ["visit", "n5"]].map(([a, k]) => `<a href="#${a}">${t(k)}</a>`).join("");
  const kinds = ["hairline", "crown", "thinning", "beard", "women"];
  return `<!doctype html>
<html lang="${l ? "hi" : "en"}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${t("title")}</title>
<meta name="claude:search" content="Concept website for a hair transplant clinic. Visitors see which hair loss pattern fits them, watch one hair move in 3D, drag through twelve months of growth, estimate grafts and cost, and ask for a consultation. Near-black and bone with one violet marker line." />
<meta name="description" content="${t("desc")}" />
<meta name="theme-color" content="#17110E" />
<meta property="og:title" content="${t("title")}" />
<meta property="og:image" content="https://workwithpratul-collab.github.io/ankur-hair/art/share.jpg" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2317110E'/%3E%3Cpath d='M5 21C9 12 23 12 27 21' fill='none' stroke='%23A896FF' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E" />
<script>try{if(!sessionStorage.ankur&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("first");sessionStorage.ankur=1}catch{}document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="/src/style.css" />
</head>
<body>
<a class="skip" href="#main">${t("skip")}</a>
<div id="veil" aria-hidden="true"><canvas></canvas></div>
<header id="top">
<a class="logo" href="#main"><svg viewBox="0 0 112 20" aria-hidden="true"><path d="M3 16C22 5 42 3 58 4s36 5 51 12"/></svg><span>${t("brand")}</span></a>
<nav id="nav" aria-label="${t("menu")}">${links}<a class="only" href="#book">${t("book")}</a><a class="lang" href="${l ? "../index.html" : "hi/index.html"}" lang="${l ? "en" : "hi"}">${t("other")}</a></nav>
<a class="btn small" href="#book">${t("book")}</a>
<button id="menu" type="button" aria-expanded="false" aria-controls="nav" data-open="${t("menu")}" data-close="${t("close")}">${t("menu")}</button>
</header>
<main id="main">

<section class="hero" id="hero">
<picture><source media="(max-aspect-ratio: 1/1)" srcset="${art}man-p.webp" />${pic("man", t("h.alt"), "100vw", 1672, 941, false)}</picture>
<i class="glow" aria-hidden="true"></i>
<div class="say"><h1><span class="ln"><span>${t("h.1")}</span></span> <span class="ln"><span>${t("h.2")}</span></span></h1>${swoop}
<p class="up">${t("h.p")}</p>
<p class="acts up"><a class="btn" href="#surgeon">${t("h.a")}</a><a class="btn line" href="#year">${t("h.b")}</a></p></div>
</section>

<section class="facts bone">${arc("top")}
<ul>${[1, 2, 3].map((i) => `<li class="up"><b>${t(`f.${i}`)}</b><span>${t(`f.${i}t`)}</span></li>`).join("")}</ul>
</section>

<section class="which bone" id="which">
<div class="head"><h2 class="up">${t("w.h")}</h2><p class="up">${t("w.p")}</p></div>
<ol tabindex="0" aria-label="${t("w.h")}">${kinds.map((k, i) => `<li class="kind ${k}"><figure>${pic(k, "", i > 1 ? "(max-width: 620px) 78vw, 30vw" : "(max-width: 620px) 78vw, 46vw", 1040, 1300)}<svg class="draw" viewBox="0 0 400 500" aria-hidden="true"><path pathLength="1" d="${MARK[/** @type {keyof typeof MARK} */ (k)]}"/></svg></figure><div><h3>${t(`w.${i + 1}`)}</h3><p>${t(`w.${i + 1}t`)}</p></div></li>`).join("")}</ol>
</section>

<section class="one" id="one">${arc("top")}
<div class="head"><h2 class="up">${t("g.h")}</h2><p class="up">${t("g.p")}</p></div>
<div class="stage"><video id="graft" aria-label="${t("g.alt")}" muted playsinline preload="none" tabindex="-1" poster="${art}one.webp" width="1440" height="900"></video><button type="button" class="btn line" id="gplay" data-play="${t("g.play")}" data-stop="${t("g.stop")}">${t("g.play")}</button></div>
<ol class="steps">${[1, 2, 3].map((i) => `<li><button type="button" data-g="${i - 1}"><i aria-hidden="true"></i><b>${t(`g.${i}`)}</b><span>${t(`g.${i}t`)}</span></button></li>`).join("")}</ol>
</section>

<section class="day bone" id="day">${arc("top")}
<figure class="open">${pic("surgery", t("d.alt"), "(max-width: 900px) 100vw, 50vw")}</figure>
<div class="txt"><h2 class="up">${t("d.h")}</h2><p class="lead up">${t("d.p")}</p>
<div class="hours"><i class="thread" aria-hidden="true"></i><ol>${[["8:00", "am"], ["8:45", "am"], ["9:15", "am"], ["12:30", "pm"], ["1:15", "pm"], ["5:00", "eve"]].map(([h, m], i) => `<li><time>${l ? `${t(m)} ${h}` : `${h} ${t(m)}`}</time><div><h3>${t(`d.${i + 1}`)}</h3><p>${t(`d.${i + 1}t`)}</p></div></li>`).join("")}</ol></div></div>
</section>

<section class="year" id="year">${arc("top")}
<div class="view"><canvas id="months" role="img" aria-label="${t("m.alt")}" width="1440" height="900"></canvas>
<div class="head"><h2 class="up">${t("m.h")}</h2><p class="up">${t("m.p")}</p></div>
<p class="now" aria-hidden="true" data-t="${t("m.now")}"></p></div>
<div class="bar"><input id="month" type="range" min="0" max="12" step="0.05" value="0" aria-label="${t("m.label")}" />
<ol>${[0, 2, 4, 7, 12].map((m, i) => `<li><button type="button" data-m="${m}"><b>${t(`m.${i + 1}`)}</b><span>${t(`m.${i + 1}t`)}</span></button></li>`).join("")}</ol>
<p class="note">${t("m.note")}</p></div>
<p class="end up">${t("m.end")}</p>
</section>

<section class="cost bone" id="cost">${arc("top")}
<div class="txt"><h2 class="up">${t("c.h")}</h2><p class="lead up">${t("c.p")}</p>
<fieldset><legend class="sr">${t("c.p")}</legend>${["front", "mid", "crown"].map((k, i) => `<label><input type="checkbox" value="${k}"${i ? "" : " checked"} /><span>${t(`c.${k}`)}</span></label>`).join("")}</fieldset>
<div class="sum" aria-live="polite"><p class="n"><b id="grafts"></b> <span id="gunit">${t("c.g")}</span></p><p class="rs" id="price"></p><p id="days"></p><div class="pool" aria-hidden="true"><i></i></div><p id="pool"></p></div>
<p class="note">${t("c.sample")} ${t("c.inc")}</p><a class="btn" href="#book" id="plan">${t("c.send")}</a></div>
<div class="top"><canvas id="head" role="img" aria-label="${t("c.alt")}" width="900" height="1040"></canvas></div>
</section>

<section class="who" id="surgeon">${arc("top")}
<figure class="open">${pic("line", t("s.alt"), "(max-width: 900px) 100vw, 55vw", 1536, 1024)}<figcaption><b>${t("s.name")}</b><span>${t("s.role")}</span></figcaption></figure>
<div class="txt"><h2 class="up">${t("s.h")}</h2><p class="lead up">${t("s.p")}</p>
<dl>${N.map((i) => `<div class="${i === 5 ? "team" : "dr"} up"><dt>${t(`s.${i}`)}</dt><dd>${t(i === 5 ? "s.team" : i === 6 ? "s.both" : "s.dr")}</dd></div>`).join("")}</dl></div>
</section>

<section class="yet" id="notyet">
<picture class="bg">${pic("room", t("y.alt"), "100vw")}</picture>
<div class="txt"><h2><span class="ln"><span>${t("y.h1")}</span></span> <span class="ln"><span>${t("y.h2")}</span></span> <span class="ln"><span>${t("y.h3")}</span></span></h2><p class="lead up">${t("y.p")}</p>
<ul>${[1, 2, 3, 4].map((i) => `<li class="up">${t(`y.${i}`)}</li>`).join("")}</ul></div>
</section>

<section class="visit bone" id="visit">
<div class="head"><h2 class="up">${t("t.h")}</h2><p class="lead up">${t("t.p")}</p></div>
<figure class="open">${pic("arrive", t("t.alt"), "(max-width: 900px) 100vw, 50vw", 1536, 1024)}</figure>
<div class="trip a"><h3>${t("t.a")}</h3><p class="big">${t("t.an")}</p><ol>${[1, 2, 3].map((i) => `<li>${t(`t.a${i}`)}</li>`).join("")}</ol></div>
<div class="trip b"><h3>${t("t.b")}</h3><p class="big">${t("t.bn")}</p><ol>${[1, 2, 3, 4, 5].map((i) => `<li>${t(`t.b${i}`)}</li>`).join("")}</ol></div>
<p class="vid up">${t("t.v")}</p>
</section>

<section class="asks bone" id="asks"><h2 class="up">${t("q.h")}</h2>
<div>${N.map((i) => `<details name="ask"${i === 1 ? " open" : ""}><summary>${t(`q.${i}`)}<i aria-hidden="true"></i></summary><p>${t(`q.${i}t`)}</p></details>`).join("")}</div></section>

<section class="book" id="book">${arc("top")}
<div class="txt"><h2 class="up">${t("b.h")}</h2><p class="lead up">${t("b.p")}</p><img src="${art}l/months-48.webp" alt="" loading="lazy" width="1440" height="900" /></div>
<form novalidate><p id="myplan" hidden data-t="${t("b.plan")}"></p>
<fieldset><legend>${t("b.what")}</legend>${N.map((i) => `<label><input type="radio" name="what" value="${i}"${i === 6 ? " checked" : ""} /><span>${t(`b.o${i}`)}</span></label>`).join("")}</fieldset>
<fieldset><legend>${t("b.where")}</legend>${["in", "video"].map((k, i) => `<label><input type="radio" name="where" value="${k}"${i ? "" : " checked"} /><span>${t(`b.${k}`)}</span></label>`).join("")}</fieldset>
<label class="f" for="name">${t("b.name")}</label><input id="name" name="name" autocomplete="name" aria-describedby="e1" /><p class="err" id="e1" data-t="${t("b.e1")}"></p>
<label class="f" for="phone">${t("b.phone")}</label><input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="e2" /><p class="err" id="e2" data-t="${t("b.e2")}"></p>
<button class="btn" type="submit">${t("b.send")}</button></form>
<div class="done" tabindex="-1" hidden><h3 data-t="${t("b.ok")}"></h3><p>${t("b.okt")}</p></div>
</section>
</main>
<footer><a class="logo" href="#main"><svg viewBox="0 0 112 20" aria-hidden="true"><path d="M3 16C22 5 42 3 58 4s36 5 51 12"/></svg><span>${t("brand")}</span></a><p>${t("z.a")}<br />${t("z.t")}</p><nav aria-label="${t("brand")}">${links}</nav><p class="fine">${t("z.c")}</p></footer>
<script type="application/json" id="w">${JSON.stringify(Object.fromEntries(["c.g", "c.none", "c.days", "c.days2", "c.res", "c.big"].map((k) => [k, t(k)])))}</script>
<script type="module" src="/src/main.js"></script>
</body>
</html>
`;
}
export function makePages() {
  mkdirSync("hi", { recursive: true });
  writeFileSync("index.html", page(0));
  writeFileSync("hi/index.html", page(1));
  return ["index.html", "hi/index.html"];
}
if (process.argv[1]?.endsWith("pages.mjs")) makePages();
