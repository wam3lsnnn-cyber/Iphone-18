// ---------- language: English by default, Ukrainian and Russian on request ----------
const LANGS = ["en", "uk", "ru"];
let lang = "en";
try {
  const saved = localStorage.getItem("lang");
  if (LANGS.includes(saved)) lang = saved;
} catch (e) {}

const S = {
  en: {
    nav_hl: "Highlights", nav_cmp: "Compare",
    menu: "Menu", close: "Close", cmp_scroll: "Swipe horizontally to compare all models.",
    hero_lead: "Even more Pro.", hero_cta: "Explore the models",
    duo_lead: "The largest display of any iPhone. Foldable. Posable. And durable.",
    more: "Details", less: "Less",
    hl_title: "Ultimate performance. Exceptional battery life.",
    s1d: "Fusion main camera with variable aperture, ƒ/1.48 to ƒ/4.0",
    s2d: "A new chip with a dual 16-core Neural Engine",
    s3t: "15 min", s3d: "Up to 50% charge with a compatible power adapter",
    s4t: "45 h", s4d: "Up to 45 hours of video playback on iPhone 18 Pro Max",
    notes: "Updated Dynamic Island. Ceramic Shield on the front and back.",
    cmp_title: "Compare models.", cmp_sub: "Pro, Pro Max and Duo side by side.",
    cmp_note: "Specifications as listed on apple.com. Battery life varies with use and settings.",
    learn: "Learn more",
    foot: "An unofficial, fan-made interactive presentation of iPhone 18 Pro, iPhone 18 Pro Max and iPhone Duo. Not affiliated with or endorsed by Apple Inc. iPhone, Apple and Ceramic Shield are trademarks of Apple Inc. Specifications are taken from apple.com; battery life figures are Apple's own test results and may vary.",
  },
  uk: {
    nav_hl: "Головне", nav_cmp: "Порівняти",
    menu: "Меню", close: "Закрити", cmp_scroll: "Гортайте таблицю вбік, щоб порівняти всі моделі.",
    hero_lead: "Ще більше Pro.", hero_cta: "Дослідити моделі",
    duo_lead: "Найбільший дисплей серед iPhone. Складайте. Виставляйте. Надійно.",
    more: "Докладніше", less: "Менше",
    hl_title: "Максимальна продуктивність. Винятковий час роботи від акумулятора.",
    s1d: "Основна камера Fusion зі змінною діафрагмою, від ƒ/1.48 до ƒ/4.0",
    s2d: "Новий чип із подвійним 16-ядерним Neural Engine",
    s3t: "15 хв", s3d: "До 50% заряду із сумісним адаптером живлення",
    s4t: "45 год", s4d: "До 45 годин відтворення відео на iPhone 18 Pro Max",
    notes: "Оновлений Dynamic Island. Ceramic Shield спереду й ззаду.",
    cmp_title: "Порівняйте моделі.", cmp_sub: "Pro, Pro Max і Duo поруч.",
    cmp_note: "Характеристики наведено за даними apple.com. Час роботи від акумулятора залежить від використання та налаштувань.",
    learn: "Докладніше",
    foot: "Неофіційна інтерактивна презентація iPhone 18 Pro, iPhone 18 Pro Max та iPhone Duo, створена шанувальниками. Не пов’язана з Apple Inc. і не схвалена нею. iPhone, Apple та Ceramic Shield — торгові марки Apple Inc. Характеристики взято з apple.com; час роботи від акумулятора — результати тестів Apple, фактичні показники можуть відрізнятися.",
  },
  ru: {
    nav_hl: "Главное", nav_cmp: "Сравнить",
    menu: "Меню", close: "Закрыть", cmp_scroll: "Прокручивайте таблицу вбок, чтобы сравнить все модели.",
    hero_lead: "Ещё больше Pro.", hero_cta: "Изучить модели",
    duo_lead: "Самый большой дисплей среди iPhone. Складывайте. Ставьте. Надёжно.",
    more: "Подробнее", less: "Меньше",
    hl_title: "Максимальная производительность. Исключительное время работы от аккумулятора.",
    s1d: "Основная камера Fusion с переменной диафрагмой, от ƒ/1.48 до ƒ/4.0",
    s2d: "Новый чип с двойным 16-ядерным Neural Engine",
    s3t: "15 мин", s3d: "До 50% заряда с совместимым адаптером питания",
    s4t: "45 ч", s4d: "До 45 часов воспроизведения видео на iPhone 18 Pro Max",
    notes: "Обновлённый Dynamic Island. Ceramic Shield спереди и сзади.",
    cmp_title: "Сравните модели.", cmp_sub: "Pro, Pro Max и Duo рядом.",
    cmp_note: "Характеристики приведены по данным apple.com. Время работы от аккумулятора зависит от использования и настроек.",
    learn: "Подробнее",
    foot: "Неофициальная интерактивная презентация iPhone 18 Pro, iPhone 18 Pro Max и iPhone Duo, созданная поклонниками. Не связана с Apple Inc. и не одобрена ею. iPhone, Apple и Ceramic Shield — торговые марки Apple Inc. Характеристики взяты с apple.com; время работы от аккумулятора — результаты тестов Apple, фактические показатели могут отличаться.",
  },
};

// colour names and descriptions
const CT = {
  burgundy: { en: ["Burgundy", "A deep, rich shade with a metallic sheen."], uk: ["Бордовий", "Глибокий насичений відтінок із металевим блиском."], ru: ["Бордовый", "Глубокий насыщенный оттенок с металлическим блеском."] },
  glacier: { en: ["Glacier", "A cool blue with a soft metallic glow."], uk: ["Glacier", "Холодний блакитний відтінок із м’яким металевим сяйвом."], ru: ["Glacier", "Холодный голубой оттенок с мягким металлическим сиянием."] },
  silver: { en: ["Silver", "Classic, clean aluminum."], uk: ["Сріблястий", "Класичний чистий алюміній."], ru: ["Серебристый", "Классический чистый алюминий."] },
  black: { en: ["Black", "A deep, dark finish for a sharper look."], uk: ["Чорний", "Глибоке темне покриття для суворішого вигляду."], ru: ["Чёрный", "Глубокое тёмное покрытие для более строгого вида."] },
  starwhite: { en: ["Star White", "A light, soft white."], uk: ["«Біла зоря»", "Світлий м’який білий."], ru: ["«Белая заря»", "Светлый мягкий белый."] },
  nightsky: { en: ["Night Sky", "A deep midnight blue."], uk: ["«Нічне небо»", "Глибокий темно-синій."], ru: ["«Ночное небо»", "Глубокий тёмно-синий."] },
};
const cname = (c) => CT[c[0]][lang][0];
const cdesc = (c) => CT[c[0]][lang][1];

// colours: [id, frame, back panel, (unused), page background, dark text?]
const PRO_COLORS = [
  ["burgundy", "#6a2636", "#5c2231", "", "#3d1622"],
  ["glacier", "#8db3e3", "#8db3e8", "", "#2f66b0"],
  ["silver", "#dcdedb", "#bfc2bd", "", "#4a5361"],
  ["black", "#2b2b2f", "#1e1e21", "", "#2b2d33"],
];
// model data (sizes in three.js units)
const MODELS = [
  {
    id: "pro", n: "iPhone 18 Pro", W: 0.72, H: 1.5, k: 1, lens: 3, c: PRO_COLORS,
    L: {
      en: { tag: "Pro", d: "Unibody forged aluminum, Ceramic Shield on the front and back, and the Pro Fusion camera system with three 48MP cameras.", chips: ["6.3″ Super Retina XDR", "A20 Pro chip", "3 × 48MP cameras", "Up to 36 h video"] },
      uk: { tag: "Pro", d: "Цільний кований алюмінієвий корпус, Ceramic Shield спереду й ззаду та система камер Pro Fusion з трьома камерами по 48 Мп.", chips: ["Дисплей Super Retina XDR 6,3″", "Чип A20 Pro", "3 камери по 48 Мп", "До 36 год відео"] },
      ru: { tag: "Pro", d: "Цельный кованый алюминиевый корпус, Ceramic Shield спереди и сзади и система камер Pro Fusion с тремя камерами по 48 Мп.", chips: ["Дисплей Super Retina XDR 6,3″", "Чип A20 Pro", "3 камеры по 48 Мп", "До 36 ч видео"] },
    },
  },
  {
    id: "promax", n: "iPhone 18 Pro Max", W: 0.78, H: 1.62, k: 1, lens: 3, c: PRO_COLORS,
    L: {
      en: { tag: "Pro Max", d: "The largest Pro display and the longest battery life: up to 45 hours of video playback.", chips: ["6.9″ Super Retina XDR", "Up to 45 h video playback", "50% in about 15 minutes", "Camera Control"] },
      uk: { tag: "Pro Max", d: "Найбільший дисплей Pro і найдовша робота від акумулятора: до 45 годин відтворення відео.", chips: ["Дисплей Super Retina XDR 6,9″", "До 45 год відтворення відео", "50% приблизно за 15 хвилин", "Camera Control"] },
      ru: { tag: "Pro Max", d: "Самый большой дисплей Pro и самое долгое время работы от аккумулятора: до 45 часов воспроизведения видео.", chips: ["Дисплей Super Retina XDR 6,9″", "До 45 ч воспроизведения видео", "50% примерно за 15 минут", "Camera Control"] },
    },
  },
  {
    id: "duo-model", n: "iPhone Duo", W: 1.56, H: 1.0, k: 0.9, lens: 2, intro: true,
    c: [
      ["starwhite", "#d9dbdc", "#eeeeec", "", "#d9d0bd", 1],
      ["nightsky", "#26365d", "#2c3a52", "", "#1c2c52"],
    ],
    L: {
      en: { tag: "Foldable", d: "Unfold it and hold the largest display of any iPhone. Foldable, stable and durable.", chips: ["7.6″ foldable display", "5.4″ outer display", "2 × 48MP cameras", "Up to 31 h video"] },
      uk: { tag: "Складаний", d: "Розкладіть його й отримайте найбільший дисплей серед iPhone. Складний, стійкий і надійний.", chips: ["Складаний дисплей 7,6″", "Зовнішній дисплей 5,4″", "2 камери по 48 Мп", "До 31 год відео"] },
      ru: { tag: "Складной", d: "Разложите его и получите самый большой дисплей среди iPhone. Складной, устойчивый и надёжный.", chips: ["Складной дисплей 7,6″", "Внешний дисплей 5,4″", "2 камеры по 48 Мп", "До 31 ч видео"] },
    },
  },
];

const modelsHost = document.getElementById("models");
MODELS.forEach((m) => {
  const s = document.createElement("section");
  s.className = "model";
  s.style.height = m.c.length * 85 + 140 + "vh";
  s.innerHTML = `<div class="panel"><div class="model-text"><p class="eyebrow"></p><h2>${m.n}</h2><div class="more"><p class="desc"></p><ul class="facts"></ul></div><button class="more-btn" type="button" aria-expanded="false"></button><div class="color-row"><div class="swatches">${m.c.map((c, j) => `<button data-j="${j}" style="--swatch:${c[1]}" aria-pressed="false"></button>`).join("")}</div><p class="color-name"></p></div><p class="color-desc"></p></div></div>`;
  const card = s.querySelector(".model-text"),
    moreBtn = s.querySelector(".more-btn");
  moreBtn.addEventListener("click", () => {
    const open = card.classList.toggle("open");
    moreBtn.setAttribute("aria-expanded", open);
    moreBtn.textContent = open ? S[lang].less : S[lang].more;
    dispatchEvent(new Event("resize")); // the phone makes room for the card
  });
  s.id = m.id;
  // the Duo model is preceded by its own video intro
  if (m.intro) modelsHost.appendChild(document.getElementById("duo-intro").content.cloneNode(true));
  modelsHost.appendChild(s);
  m.el = s;
  s.querySelectorAll(".swatches button").forEach(
    (b) =>
      (b.onclick = () => {
        const r = s.getBoundingClientRect(),
          span = r.height - innerHeight;
        scrollTo({
          top: r.top + scrollY + ((+b.dataset.j + 0.5) / m.c.length) * span,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }),
  );
});

// ---------- comparison table ----------
const cell = (en, uk, ru) => ({ en, uk, ru });
const same = (v) => cell(v, v, v);
const CMP_HEAD = [
  { n: "iPhone 18 Pro", u: "https://www.apple.com/ua/iphone-18-pro/" },
  { n: "iPhone 18 Pro Max", u: "https://www.apple.com/ua/iphone/compare/?modelList=iphone-18-pro-max%2Ciphone-18-pro" },
  { n: "iPhone Duo", u: "https://www.apple.com/ua/iphone-duo/" },
];
const dash = same(["—"]);
const chipA20 = cell(["A20 Pro", "7-core GPU with Neural Accelerators"], ["A20 Pro", "7-ядерний графічний процесор із Neural Accelerators"], ["A20 Pro", "7-ядерный графический процессор с Neural Accelerators"]);
const camPro = cell(["Pro Fusion 48MP system", "Main, Ultra Wide, Telephoto"], ["Система Pro Fusion 48 Мп", "Основна, надширококутна, телефото"], ["Система Pro Fusion 48 Мп", "Основная, сверхширокоугольная, телефото"]);
const apPro = cell(["Variable aperture", "ƒ/1.48, ƒ/1.8, ƒ/2.8, ƒ/4.0"], ["Змінна діафрагма", "ƒ/1.48, ƒ/1.8, ƒ/2.8, ƒ/4.0"], ["Переменная диафрагма", "ƒ/1.48, ƒ/1.8, ƒ/2.8, ƒ/4.0"]);
const frontPro = cell(["Center Stage 18MP"], ["Center Stage 18 Мп"], ["Center Stage 18 Мп"]);
const vidPro = cell(["Up to 36 h"], ["До 36 год"], ["До 36 ч"]);
const vidProMax = cell(["Up to 45 h"], ["До 45 год"], ["До 45 ч"]);
const chgPro = cell(["Up to 50% in about 15 min"], ["До 50% приблизно за 15 хв"], ["До 50% примерно за 15 мин"]);
const buildPro = cell(["Forged unibody aluminum", "Ceramic Shield front and back"], ["Цільний кований алюміній", "Ceramic Shield спереду й ззаду"], ["Цельный кованый алюминий", "Ceramic Shield спереди и сзади"]);
const CMP_ROWS = [
  { l: { en: "Display", uk: "Дисплей", ru: "Дисплей" }, c: [
    cell(["6.3″ Super Retina XDR"], ["6,3″ Super Retina XDR"], ["6,3″ Super Retina XDR"]),
    cell(["6.9″ Super Retina XDR"], ["6,9″ Super Retina XDR"], ["6,9″ Super Retina XDR"]),
    cell(["7.6″ foldable display", "5.4″ outer display"], ["Складаний дисплей 7,6″", "Зовнішній дисплей 5,4″"], ["Складной дисплей 7,6″", "Внешний дисплей 5,4″"]),
  ] },
  { l: { en: "Chip", uk: "Чип", ru: "Чип" }, c: [chipA20, chipA20, chipA20] },
  { l: { en: "Rear cameras", uk: "Задні камери", ru: "Задние камеры" }, c: [
    camPro, camPro,
    cell(["Dual Fusion 48MP system", "Main, Ultra Wide"], ["Подвійна система Fusion 48 Мп", "Основна, надширококутна"], ["Двойная система Fusion 48 Мп", "Основная, сверхширокоугольная"]),
  ] },
  { l: { en: "Main camera aperture", uk: "Діафрагма основної камери", ru: "Диафрагма основной камеры" }, c: [apPro, apPro, dash] },
  { l: { en: "Front camera", uk: "Фронтальна камера", ru: "Фронтальная камера" }, c: [
    frontPro, frontPro,
    cell(["Center Stage 12MP", "Under the display"], ["Center Stage 12 Мп", "Під дисплеєм"], ["Center Stage 12 Мп", "Под дисплеем"]),
  ] },
  { l: { en: "Video playback", uk: "Відтворення відео", ru: "Воспроизведение видео" }, c: [
    vidPro, vidProMax,
    cell(["Up to 31 h", "44 h on the outer display"], ["До 31 год", "44 год на зовнішньому дисплеї"], ["До 31 ч", "44 ч на внешнем дисплее"]),
  ] },
  { l: { en: "Fast charging", uk: "Швидке заряджання", ru: "Быстрая зарядка" }, c: [
    chgPro, chgPro,
    cell(["Up to 50% in 20 min"], ["До 50% за 20 хв"], ["До 50% за 20 мин"]),
  ] },
  { l: { en: "Build", uk: "Корпус", ru: "Корпус" }, c: [
    buildPro, buildPro,
    cell(["Titanium frame and hinge cover", "Ceramic Shield 2 on the outer display"], ["Титанова рамка та накладка шарніра", "Ceramic Shield 2 на зовнішньому дисплеї"], ["Титановая рамка и накладка шарнира", "Ceramic Shield 2 на внешнем дисплее"]),
  ] },
  { l: { en: "Colors", uk: "Кольори", ru: "Цвета" }, c: [
    { dots: ["burgundy", "glacier", "silver", "black"] },
    null,
    { dots: ["starwhite", "nightsky"] },
  ] },
];
CMP_ROWS[CMP_ROWS.length - 1].c[1] = CMP_ROWS[CMP_ROWS.length - 1].c[0];
const CHEX = {};
MODELS.forEach((m) => m.c.forEach((c) => (CHEX[c[0]] = c[1])));
function cellHTML(c) {
  if (c.dots)
    return `<div class="dots">${c.dots.map((id) => `<span title="${CT[id][lang][0]}" style="background:${CHEX[id]}"></span>`).join("")}</div><small>${c.dots.map((id) => CT[id][lang][0]).join(", ")}</small>`;
  const [a, b] = c[lang];
  return a + (b ? `<small>${b}</small>` : "");
}
function renderCompare() {
  const host = document.getElementById("cmp");
  if (!host) return;
  const span = (cells, f) => {
    return cells.map((c, i) => f(c, 1, i)).join("");
  };
  const head = `<thead><tr><th></th>${CMP_HEAD.map((x) => `<th scope="col">${x.n}</th>`).join("")}</tr></thead>`;
  const rows = CMP_ROWS.map((r) => {
    const key = (c) => JSON.stringify(c.dots || c[lang]),
      eq = key(r.c[0]) === key(r.c[1]) && key(r.c[1]) === key(r.c[2]);
    return `<tr${eq ? ' class="eq"' : ""}><th scope="row">${r.l[lang]}</th>${span(r.c, (c) => `<td>${cellHTML(c)}</td>`)}</tr>`;
  }).join("");
  const links = `<tr><th></th>${CMP_HEAD.map((x) => `<td><a href="${x.u}" target="_blank" rel="noopener">${S[lang].learn} ›</a></td>`).join("")}</tr>`;
  host.innerHTML = `<colgroup><col class="lab"><col><col><col></colgroup>` + head + `<tbody>${rows}${links}</tbody>`;
}

// ---------- apply the chosen language ----------
function fillCards() {
  MODELS.forEach((m) => {
    const s = m.el,
      L = m.L[lang],
      card = s.querySelector(".model-text");
    s.querySelector(".eyebrow").textContent = L.tag;
    s.querySelector(".desc").textContent = L.d;
    s.querySelector(".facts").innerHTML = L.chips.map((x) => `<li>${x}</li>`).join("");
    s.querySelector(".more-btn").textContent = card.classList.contains("open") ? S[lang].less : S[lang].more;
    const sw = [...s.querySelectorAll(".swatches button")],
      on = Math.max(0, sw.findIndex((b) => b.classList.contains("on")));
    sw.forEach((b, j) => b.setAttribute("aria-label", cname(m.c[j])));
    const cn = s.querySelector(".color-name"),
      cd = s.querySelector(".color-desc");
    cn.textContent = cname(m.c[on]);
    cd.textContent = cdesc(m.c[on]);
    cn.dataset.i = on;
  });
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => (e.textContent = S[lang][e.dataset.i18n]));
  const menuButton = document.querySelector(".nav-toggle");
  if (menuButton) menuButton.textContent = document.querySelector(".nav").classList.contains("menu-open") ? S[lang].close : S[lang].menu;
  fillCards();
  renderCompare();
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.l === lang));
}
document.querySelectorAll(".lang button").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.l;
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
    applyLang();
    dispatchEvent(new Event("resize")); // text length changes the layout
  }),
);
applyLang();

// Compact navigation for small screens
const nav = document.querySelector(".nav"),
  navMenu = document.getElementById("site-nav"),
  navToggle = document.querySelector(".nav-toggle");
function setMenuOpen(open) {
  nav.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.textContent = open ? S[lang].close : S[lang].menu;
}
navToggle.addEventListener("click", () => setMenuOpen(!nav.classList.contains("menu-open")));
navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("menu-open")) {
    setMenuOpen(false);
    navToggle.focus();
  }
});
addEventListener("resize", () => innerWidth > 760 && nav.classList.contains("menu-open") && setMenuOpen(false));

// video only plays while it is on screen
// with reduced motion or data saver we don't autoplay, the poster stays
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let reduceMotion = reduceMotionQuery.matches;
const videos = [...document.querySelectorAll("video")];
const inView = (el) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight;
};
const playVideo = (v) => reduceMotion || v.play().catch(() => {});
// Autoplay can be blocked (iOS Low Power Mode, some in-app browsers),
// so retry on the first real gesture and as soon as the data is ready
const gestures = ["touchend", "pointerup", "click", "keydown"];
function unlockVideos() {
  videos.forEach((v) => v.paused && inView(v) && playVideo(v));
  if (videos.some((v) => !v.paused)) gestures.forEach((t) => removeEventListener(t, unlockVideos));
}
// the Duo video is attached only when its section is about to appear
const loadVideo = (v) => {
  if (!v.dataset.src) return;
  v.src = v.dataset.src;
  v.removeAttribute("data-src");
  v.load();
};
const preloadObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        loadVideo(e.target);
        preloadObserver.unobserve(e.target);
      }
    }),
  { rootMargin: "1400px 0px" },
);
videos.forEach((v) => v.dataset.src && preloadObserver.observe(v));
const videoObserver = new IntersectionObserver(
  (entries) => entries.forEach((e) => (e.isIntersecting ? playVideo(e.target) : e.target.pause())),
  { threshold: 0.1 },
);
videos.forEach((v) => {
  v.muted = true;
  v.defaultMuted = true;
  v.addEventListener("canplay", () => inView(v) && playVideo(v));
  if (reduceMotion) v.removeAttribute("autoplay");
  else videoObserver.observe(v);
});
document.addEventListener("visibilitychange", () => !document.hidden && videos.forEach((v) => v.paused && inView(v) && playVideo(v)));
videos.forEach((v) => v.addEventListener("loadeddata", () => inView(v) && playVideo(v)));
if (!reduceMotion) gestures.forEach((t) => addEventListener(t, unlockVideos, { passive: true }));
function syncReducedMotion() {
  reduceMotion = reduceMotionQuery.matches;
  videos.forEach((v) => {
    if (reduceMotion) {
      v.pause();
      v.removeAttribute("autoplay");
      videoObserver.unobserve(v);
    } else {
      v.setAttribute("autoplay", "");
      videoObserver.observe(v);
      if (inView(v)) playVideo(v);
    }
  });
  gestures.forEach((t) => {
    if (reduceMotion) removeEventListener(t, unlockVideos);
    else addEventListener(t, unlockVideos, { passive: true });
  });
}
if (reduceMotionQuery.addEventListener) reduceMotionQuery.addEventListener("change", syncReducedMotion);
else if (reduceMotionQuery.addListener) reduceMotionQuery.addListener(syncReducedMotion);
const sections = [...document.querySelectorAll(".model")],
  bgLayer = document.getElementById("bgc");

// If WebGL or the 3D library is unavailable, the page stays readable, just without the phone
function webglSupported() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl") || c.getContext("experimental-webgl"));
  } catch (e) {
    return false;
  }
}
if (typeof THREE === "undefined" || !webglSupported()) {
  document.body.classList.add("no-webgl");
} else {
  // scene
  const canvas = document.getElementById("c");
  // weaker devices get lighter geometry, no antialiasing, lower resolution and 30 fps
  const nav_ = navigator,
    LOW =
      (nav_.hardwareConcurrency && nav_.hardwareConcurrency <= 4) ||
      (nav_.deviceMemory && nav_.deviceMemory <= 4) ||
      !!(nav_.connection && nav_.connection.saveData);
  if (LOW) document.body.classList.add("lite");
  const sg = (n) => (LOW ? Math.max(8, Math.round(n / 2)) : n);
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !LOW, alpha: true, powerPreference: "high-performance" });
  let pixelRatio = Math.min(devicePixelRatio, LOW ? 1.25 : innerWidth < 760 ? 1.5 : 2);
  renderer.setPixelRatio(pixelRatio);
  canvas.addEventListener("webglcontextlost", (e) => e.preventDefault());
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.z = 5.4;
  // studio environment with softboxes
  // studio environment for reflections on the metal
  const envCanvas = document.createElement("canvas");
  envCanvas.width = 1024;
  envCanvas.height = 512;
  const envCtx = envCanvas.getContext("2d");
  let g = envCtx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#e4e8ef");
  g.addColorStop(0.42, "#6b707a");
  g.addColorStop(0.5, "#2b2d33");
  g.addColorStop(1, "#0c0d10");
  envCtx.fillStyle = g;
  envCtx.fillRect(0, 0, 1024, 512);
  // soft boxes with feathered edges
  [
    [110, 60, 110, 300, 0.95],
    [350, 30, 300, 70, 0.9],
    [600, 80, 90, 320, 0.8],
    [790, 50, 170, 230, 0.85],
    [955, 90, 50, 280, 0.7],
  ].forEach(([x, y, w, hh, a]) => {
    const gg = envCtx.createLinearGradient(x, y, x, y + hh);
    gg.addColorStop(0, "rgba(255,255,255," + a + ")");
    gg.addColorStop(1, "rgba(255,255,255," + a * 0.35 + ")");
    envCtx.fillStyle = gg;
    envCtx.shadowColor = "#ffffff";
    envCtx.shadowBlur = 30;
    envCtx.fillRect(x, y, w, hh);
  });
  envCtx.shadowBlur = 0;
    const envTexture = new THREE.CanvasTexture(envCanvas);
  envTexture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = new THREE.PMREMGenerator(renderer).fromEquirectangular(envTexture).texture;
  // key light from the top left with a soft cone: it paints the gradient across the back
  const keyLight = new THREE.SpotLight(0xffffff, 1.5, 0, Math.PI / 6, 0.9, 1);
  // a cool rim light from behind brings out the edges
  const rimLight = new THREE.DirectionalLight(0xdfe6ff, 0.7);
  rimLight.position.set(3, 1, -3);
  scene.add(keyLight, keyLight.target, rimLight, new THREE.AmbientLight(0xffffff, 0.16));

  // rounded rectangle for the body and panels (radius per corner)
  function roundedRect(w, h, r) {
    const [tl, tr, br, bl] = Array.isArray(r) ? r : [r, r, r, r];
    const s = new THREE.Shape(),
      x = -w / 2,
      y = -h / 2;
    s.moveTo(x + bl, y);
    s.lineTo(x + w - br, y);
    s.quadraticCurveTo(x + w, y, x + w, y + br);
    s.lineTo(x + w, y + h - tr);
    s.quadraticCurveTo(x + w, y + h, x + w - tr, y + h);
    s.lineTo(x + tl, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - tl);
    s.lineTo(x, y + bl);
    s.quadraticCurveTo(x, y, x + bl, y);
    return s;
  }
  const phone = new THREE.Group(),
    root = new THREE.Group();
  root.add(phone);
  scene.add(root);
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    metalness: 0.95,
    roughness: 0.2,
  });
  // matte back inset (vertex colors give a soft gradient)
  const glassMat = new THREE.MeshStandardMaterial({
    envMapIntensity: 1,
    color: 0x888888,
    metalness: 0.1,
    roughness: 0.14,
    vertexColors: true,
  });
  // dark groove around the inset
  const grooveMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const plateMat = new THREE.MeshPhysicalMaterial({
    color: 0x888888,
    metalness: 0.6,
    roughness: 0.22,
    clearcoat: 0.6,
    clearcoatRoughness: 0.08,
  });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    metalness: 1,
    roughness: 0.14,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xcfd0d4,
    metalness: 1,
    roughness: 0.18,
  });
  const frostMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    envMapIntensity: 1,
    color: 0x888888,
    metalness: 0.1,
    roughness: 0.3,
  });
  const seamMat = new THREE.MeshBasicMaterial({
    color: 0,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });
  const blackMat = new THREE.MeshStandardMaterial({
    color: 0x050506,
    metalness: 0.3,
    roughness: 0.2,
  });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    metalness: 1,
    roughness: 0.25,
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0x04050a,
    metalness: 0.7,
    roughness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
  });

  // glare layer over the display: only adds reflections, no veil
  const glassOverlayMat = new THREE.MeshStandardMaterial({
    color: 0x000000,
    metalness: 0,
    roughness: 0.08,
    envMapIntensity: 1.2,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const D = 0.085,
    screenCanvas = document.createElement("canvas"),
    screenCtx = screenCanvas.getContext("2d"),
    screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.encoding = THREE.sRGBEncoding;
  screenTexture.anisotropy = LOW ? 2 : 8;
  // Duo inner display: one continuous landscape screen
  const innerCanvas = document.createElement("canvas"),
    innerCtx = innerCanvas.getContext("2d"),
    innerTexture = new THREE.CanvasTexture(innerCanvas);
  innerTexture.encoding = THREE.sRGBEncoding;
  innerTexture.anisotropy = LOW ? 2 : 8;

  // ---- lock screen: a desert at dusk, tinted to the phone colour ----
  const WHITE = new THREE.Color(1, 1, 1);
  const PAL_DAY = { top: "#a6c1dc", bot: "#efddc0", far: "#b9ae98", near: "#857a66", d1: "#d8c6a0", d1b: "#c5ae86", d2: "#cdb88e", rip: "rgba(120,100,70,.35)" };
  const PAL_NIGHT = { top: "#0a1430", bot: "#68506a", far: "#4a4050", near: "#352d3b", d1: "#4d3f55", d1b: "#33293b", d2: "#3f3347", rip: "rgba(255,255,255,.08)", stars: true };
  function palFor(base, lum, duo) {
    if (duo) return lum < 0.3 ? PAL_NIGHT : PAL_DAY;
    if (lum > 0.7) return PAL_DAY;
    if (lum < 0.2) return PAL_NIGHT;
    const mix = (k, a) => "#" + base.clone().lerp(WHITE, k).multiplyScalar(a).getHexString();
    return { top: mix(0.12, 1), bot: mix(0.72, 1), far: mix(0.22, 0.62), near: mix(0.1, 0.45), d1: mix(0.5, 0.95), d1b: mix(0.3, 0.8), d2: mix(0.4, 0.85), rip: "rgba(255,255,255,.14)" };
  }
  function lockScene(ctx, w, h, p) {
    let g = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    g.addColorStop(0, p.top);
    g.addColorStop(1, p.bot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    if (p.stars) {
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      for (let i = 0; i < 70; i++) {
        const sx = (((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1,
          sy = (((Math.sin(i * 78.233) * 12543.1357) % 1) + 1) % 1;
        ctx.fillRect(sx * w, sy * h * 0.42, Math.max(1, w / 360), Math.max(1, w / 360));
      }
    }
    [
      [p.far, 0.5, 0.075, 1.3],
      [p.near, 0.56, 0.06, 2.4],
    ].forEach(([col, y0, amp, ph]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 4) {
        const t = (x / w) * Math.PI * 2,
          y = h * y0 - h * amp * (Math.abs(Math.sin(t * 1.3 + ph)) * 0.8 + 0.3 * Math.sin(t * 3.7 + ph * 2) + 0.15 * Math.sin(t * 9 + ph));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    });
    g = ctx.createLinearGradient(0, h * 0.58, 0, h);
    g.addColorStop(0, p.d1);
    g.addColorStop(1, p.d1b);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68);
    ctx.bezierCurveTo(w * 0.25, h * 0.58, w * 0.55, h * 0.8, w, h * 0.62);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = p.d2;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.84);
    ctx.bezierCurveTo(w * 0.35, h * 0.72, w * 0.7, h * 0.98, w, h * 0.8);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = p.rip;
    ctx.lineWidth = Math.max(1, h / 500);
    for (let i = 0; i < 22; i++) {
      const y0 = h * (0.7 + i * 0.0135);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = y0 + Math.sin((x / w) * 5 + i * 0.6) * h * 0.012;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }
  // clock, date, shortcut buttons, home indicator. mode: p phone, l landscape inner, o outer
  function lockText(ctx, w, h, mode) {
    const F = '-apple-system, "SF Pro Display", "Helvetica Neue", Arial, sans-serif',
      cfg =
        mode === "l"
          ? { dy: 0.115, ds: h * 0.04, ty: 0.4, ts: h * 0.36 }
          : mode === "o"
            ? { dy: 0.095, ds: w * 0.055, ty: 0.27, ts: w * 0.32 }
            : { dy: 0.105, ds: w * 0.05, ty: 0.235, ts: w * 0.3 };
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = "500 " + cfg.ds + "px " + F;
    ctx.fillText("Wed Apr 1", w / 2, h * cfg.dy);
    ctx.save();
    ctx.translate(w / 2, h * cfg.ty);
    ctx.scale(0.8, 1);
    ctx.font = "600 " + cfg.ts + "px " + F;
    ctx.fillText("9:41", 0, 0);
    ctx.restore();
    const btn = (cx, cy, rr, cam) => {
      ctx.fillStyle = "rgba(20,20,22,0.35)";
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, 7);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      if (cam) ctx.fillRect(cx - rr * 0.4, cy - rr * 0.25, rr * 0.8, rr * 0.5);
      else ctx.fillRect(cx - rr * 0.2, cy - rr * 0.38, rr * 0.4, rr * 0.76);
    };
    if (mode === "l") {
      btn(w * 0.945, h * 0.8, h * 0.034, false);
      btn(w * 0.945, h * 0.915, h * 0.034, true);
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = Math.max(1.5, h / 250);
      ctx.beginPath();
      ctx.arc(w * 0.93, h * 0.09, h * 0.036, 0, 7);
      ctx.stroke();
    } else {
      btn(w * 0.13, h * 0.925, w * 0.075, false);
      btn(w * 0.87, h * 0.925, w * 0.075, true);
    }
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(w * 0.35, h * 0.978, w * 0.3, Math.max(3, h * 0.005));
    ctx.restore();
  }
  function clipRound(ctx, w, h, radii) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, w, h, radii);
    else ctx.rect(0, 0, w, h);
    ctx.clip();
  }
  // paint every screen of the model to match the body colour
  function paint(W, H, duo, hex) {
    const base = new THREE.Color(hex),
      lum = base.r * 0.3 + base.g * 0.59 + base.b * 0.11,
      pal = palFor(base, lum, duo),
      r = 0.085 * 500,
      h = Math.round((H - 0.03) * 500);
    if (!duo) {
      const w = (screenCanvas.width = Math.round((W - 0.03) * 500)),
        ctx = screenCtx;
      screenCanvas.height = h;
      ctx.save();
      clipRound(ctx, w, h, r);
      lockScene(ctx, w, h, pal);
      lockText(ctx, w, h, "p");
      const pw = w * 0.28;
      ctx.fillStyle = "#000";
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(w / 2 - pw / 2, h * 0.022, pw, h * 0.036, h * 0.018);
      else ctx.rect(w / 2 - pw / 2, h * 0.022, pw, h * 0.036);
      ctx.fill();
      ctx.restore();
    } else {
      // outer display: the portrait half next to the hinge, clean wallpaper and a punch-hole camera
      const ow = (screenCanvas.width = Math.round(((W - 0.06) / 2 - 0.03) * 500)),
        c1 = screenCtx;
      screenCanvas.height = h;
      c1.save();
      clipRound(c1, ow, h, [8, r, r, 8]);
      lockScene(c1, ow, h, pal);
      c1.fillStyle = "#020203";
      c1.beginPath();
      c1.arc(ow * 0.86, h * 0.085, ow * 0.045, 0, 7);
      c1.fill();
      c1.strokeStyle = "rgba(255,255,255,0.12)";
      c1.lineWidth = Math.max(1, ow / 160);
      c1.stroke();
      c1.restore();
      // inner display: one continuous landscape screen on the front
      const iw = (innerCanvas.width = Math.round((W - 0.03) * 500)),
        c2 = innerCtx;
      innerCanvas.height = h;
      c2.save();
      clipRound(c2, iw, h, r * 0.9);
      lockScene(c2, iw, h, pal);
      lockText(c2, iw, h, "l");
      c2.restore();
    }
    screenTexture.needsUpdate = true;
    innerTexture.needsUpdate = true;
  }
  const logoCanvas = document.createElement("canvas");
  logoCanvas.width = logoCanvas.height = 128;
  (function () {
    try {
      const c = logoCanvas.getContext("2d");
      c.scale(128 / 24, 128 / 24);
      c.fillStyle = "rgba(255,255,255,.9)";
      c.fill(
        new Path2D(
          "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701",
        ),
      );
    } catch (e) {}
  })();
  const logoMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(logoCanvas),
    transparent: true,
    depthWrite: false,
  });

  const lensInnerMat = new THREE.MeshStandardMaterial({
    color: 0x2a1a66,
    metalness: 0.8,
    roughness: 0.15,
  });
  const lensSheenMat = new THREE.MeshBasicMaterial({ color: 0x3b2a8f, transparent: true, opacity: 0.32, depthWrite: false }),
    lensHiMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false }),
    lensRimMat = new THREE.MeshStandardMaterial({ color: 0xcfd2d6, metalness: 1, roughness: 0.22 });
  // lens: skirt, metal barrel, polished chamfer, black housing, coated glass dome with inner rings
  function lens(p, x, y, z, s = 0.86) {
    const q = new THREE.Group();
    q.position.set(x, y, z);
    q.scale.setScalar(s);
    p.add(q);
    const cyl = (rt, hh, mat, dz) => {
      const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rt, hh, sg(64)), mat);
      o.rotation.x = Math.PI / 2;
      o.position.z = dz;
      q.add(o);
    };
    cyl(0.092, 0.016, plateMat, 0.008);
    cyl(0.079, 0.034, ringMat, 0.017);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0745, 0.0062, 12, sg(64)), lensRimMat);
    rim.position.z = 0.034;
    q.add(rim);
    cyl(0.066, 0.036, blackMat, 0.018);
    cyl(0.058, 0.04, lensMat, 0.02);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.052, sg(40), sg(24)), lensMat);
    dome.scale.set(1, 1, 0.18);
    dome.position.z = 0.038;
    q.add(dome);
    [
      [0.044, 0.0432],
      [0.032, 0.0455],
    ].forEach(([rr, zz]) => {
      const t = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.0016, 8, sg(48)), lensInnerMat);
      t.position.z = zz;
      q.add(t);
    });
    const sheen = new THREE.Mesh(new THREE.CircleGeometry(0.034, sg(40)), lensSheenMat);
    sheen.position.z = 0.0477;
    q.add(sheen);
    const core = new THREE.Mesh(new THREE.CircleGeometry(0.02, sg(32)), lensInnerMat);
    core.position.z = 0.048;
    q.add(core);
    const hi = new THREE.Mesh(new THREE.CircleGeometry(0.01, 24), lensHiMat);
    hi.scale.set(1.8, 0.7, 1);
    hi.rotation.z = 0.7;
    hi.position.set(-0.02, 0.022, 0.0486);
    q.add(hi);
  }
  function disc(p, x, y, z, r, mat, ring) {
    const c = new THREE.Mesh(new THREE.CircleGeometry(r, sg(28)), mat);
    c.position.set(x, y, z);
    p.add(c);
    if (ring) {
      const t = new THREE.Mesh(new THREE.TorusGeometry(r + 0.003, 0.004, 10, sg(36)), silverMat);
      t.position.set(x, y, z);
      p.add(t);
    }
  }
  // assemble the phone: body, screen, back, cameras, buttons
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture, transparent: true }),
    innerMat = new THREE.MeshBasicMaterial({ map: innerTexture, transparent: true });
  const flashMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc });
  const LENS_Z = 0.034;
  const inner = (rad, d) => (Array.isArray(rad) ? rad.map((v) => Math.max(v - d, 0)) : rad - d);
  const mirror = (rad) => (Array.isArray(rad) ? [rad[1], rad[0], rad[3], rad[2]] : rad);

  const plateGeometry = (w, h, rad) =>
    new THREE.ExtrudeGeometry(roundedRect(w, h, rad), {
      depth: 0.026,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: LOW ? 3 : 6,
      curveSegments: sg(32),
    });

  function bodyGeometry(w, h, rad, depth) {
    const g = new THREE.ExtrudeGeometry(roundedRect(w, h, rad), {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: LOW ? 3 : 6,
      curveSegments: sg(32),
    });
    g.center();
    return g;
  }
  // body face: side = 1 front, -1 back (content is built in its own coordinates)
  function faceGroup(side, zf, parent = phone) {
    const g = new THREE.Group();
    g.position.z = side * zf;
    if (side < 0) g.rotation.y = Math.PI;
    parent.add(g);
    return g;
  }
  function screenFace(g, w, h, rad, mat = screenMat) {
    g.add(
      new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(w - 0.012, h - 0.012, rad), sg(32)), blackMat),
    );
    const sw = w - 0.03,
      sh = h - 0.03,
      s = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), mat);
    s.position.z = 0.0015;
    g.add(s);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), glassOverlayMat);
    gl.position.z = 0.0028;
    g.add(gl);
  }
  function addButton(parent, W, sd, y, h, mat) {
    const zw = 0.034,
      d = 0.012,
      g = new THREE.ExtrudeGeometry(roundedRect(zw, h, Math.min(zw, h) * 0.5 - 0.001), {
        depth: d,
        bevelEnabled: true,
        bevelThickness: 0.004,
        bevelSize: 0.004,
        bevelSegments: 4,
        curveSegments: 16,
      });
    g.center();
    g.rotateY(Math.PI / 2);
    const b = new THREE.Mesh(g, mat);
    b.position.set(sd * (W / 2 + 0.006 + d / 2), y, 0);
    parent.add(b);
  }
  function addLogo(g, y, z, x = 0) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), logoMat);
    m.position.set(x, y, z);
    g.add(m);
  }
  // vertex colors: bright at the top, darker toward the bottom
  function shade(geo, h, min) {
    const pos = geo.attributes.position,
      cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const v = min + (1 - min) * Math.min(1, Math.max(0, (pos.getY(i) + h / 2) / h));
      cols.set([v, v, v], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    return geo;
  }
  // matte inset under the camera plateau with a dark groove around it
  function insetPanel(g, W, H, plateBottom) {
    const top = plateBottom - 0.014,
      bottom = -H / 2 + 0.05,
      hp = top - bottom,
      pw = W - 0.1,
      y = (top + bottom) / 2;
    const groove = new THREE.Mesh(
      new THREE.ShapeGeometry(roundedRect(pw + 0.014, hp + 0.014, 0.087), sg(32)),
      grooveMat,
    );
    groove.position.set(0, y, 0.0006);
    g.add(groove);
    const geo = new THREE.ExtrudeGeometry(roundedRect(pw, hp, 0.08), {
      depth: 0.004,
      bevelEnabled: true,
      bevelThickness: 0.002,
      bevelSize: 0.002,
      bevelSegments: 3,
      curveSegments: 24,
    });
    const pos = geo.attributes.position,
      cols = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const v = 0.5 + 0.5 * ((pos.getY(i) + hp / 2) / hp);
      cols.set([v, v, v], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    const inset = new THREE.Mesh(geo, glassMat);
    inset.position.set(0, y, 0.0015);
    g.add(inset);
    return y;
  }

  function buildPro(m) {
    const { W, H } = m,
      r = 0.11,
      zf = D / 2 + 0.0125;
    phone.add(new THREE.Mesh(bodyGeometry(W, H, r, D), frameMat));
    screenFace(faceGroup(1, zf), W, H, r - 0.006);
    const bk = faceGroup(-1, zf);
    bk.add(
      new THREE.Mesh(
        new THREE.ShapeGeometry(roundedRect(W - 0.03, H - 0.03, r - 0.015), sg(32)),
        plateMat,
      ),
    );
    // camera plateau flush with the top and sides, as on the original
    const pw = W - 0.012,
      ph = H * 0.235,
      cy = H / 2 - 0.012 - ph / 2,
      x0 = -W / 2 + 0.115,
      x1 = pw / 2 - 0.09;
    const plateau = new THREE.Mesh(plateGeometry(pw, ph, [0.1, 0.1, 0.05, 0.05]), plateMat);
    plateau.position.y = cy;
    bk.add(plateau);
    lens(bk, x0, cy + ph * 0.225, LENS_Z);
    lens(bk, x0, cy - ph * 0.225, LENS_Z);
    lens(bk, x0 + 0.175, cy, LENS_Z);
    disc(bk, x1, cy + ph * 0.27, 0.0345, 0.026, flashMat, 1);
    disc(bk, x1, cy + ph * 0.02, 0.0345, 0.006, blackMat);
    disc(bk, x1, cy - ph * 0.26, 0.0345, 0.026, blackMat);
    const ly = insetPanel(bk, W, H, cy - ph / 2);
    addLogo(bk, ly, 0.0095);
    // thin antenna lines on the side face
    [H * 0.405, -H * 0.405].forEach((y) =>
      [-1, 1].forEach((sd) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.004, D + 0.0245), seamMat);
        b.position.set(sd * (W / 2 + 0.01), y, 0);
        phone.add(b);
      }),
    );
    addButton(phone, W, 1, H * 0.1, 0.2, plateMat);
    addButton(phone, W, 1, -H * 0.22, 0.16, plateMat);
    addButton(phone, W, -1, H * 0.3, 0.07, plateMat);
    addButton(phone, W, -1, H * 0.16, 0.12, plateMat);
    addButton(phone, W, -1, 0, 0.12, plateMat);
  }

  // Duo as in Apple's photo: two titanium halves on a hinge.
  // Outside (+z): left half is the glossy back with the dual camera and logo, right half is the display.
  // Inside (-z): one continuous inner display.
  const layerMat = new THREE.MeshBasicMaterial({ color: 0x050506, transparent: true, opacity: 0.85, depthWrite: false });
  function buildDuo(m) {
    const { W, H } = m,
      hinge = 0.06,
      sw = (W - hinge) / 2,
      dd = 0.07,
      zf = dd / 2 + 0.0125,
      r = 0.095;
    [-1, 1].forEach((side) => {
      const slab = new THREE.Group(),
        radii = side < 0 ? [r, 0.016, 0.016, r] : [0.016, r, r, 0.016],
        cx = side * (hinge / 2 + sw / 2);
      slab.position.x = cx;
      phone.add(slab);
      slab.add(new THREE.Mesh(bodyGeometry(sw, H, radii, dd), chromeMat));
      const f = faceGroup(1, zf, slab),
        rad = inner(radii, 0.006);
      if (side > 0) {
        screenFace(f, sw, H, rad, screenMat);
      } else {
        // glossy satin back
        f.add(
          new THREE.Mesh(
            shade(new THREE.ShapeGeometry(roundedRect(sw - 0.014, H - 0.014, rad), sg(32)), H, 0.6),
            frostMat,
          ),
        );
        // camera housing with two big lenses
        const ph = 0.34,
          cy = H / 2 - 0.02 - ph / 2,
          plateau = new THREE.Mesh(plateGeometry(sw - 0.05, ph, [0.12, 0.09, 0.09, 0.09]), plateMat);
        plateau.position.set(0, cy, 0);
        f.add(plateau);
        lens(f, -0.2, cy + 0.015, LENS_Z, 1.2);
        lens(f, 0.025, cy + 0.015, LENS_Z, 1.2);
        disc(f, sw / 2 - 0.09, cy + 0.07, 0.0345, 0.016, flashMat, 1);
        disc(f, sw / 2 - 0.09, cy - 0.005, 0.0345, 0.005, blackMat);
        addLogo(f, -0.06, 0.002, 0.08);
      }
      // thin dark line around the middle of the edge: the two stacked layers of the half
      const edge = side * (sw / 2 + 0.012);
      [
        [edge, 0, 0.006, H - 0.24],
        [0, H / 2 + 0.012, sw - 0.24, 0.006],
        [0, -H / 2 - 0.012, sw - 0.24, 0.006],
      ].forEach(([ex, ey, ew, eh]) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(ew, eh, 0.004), layerMat);
        b.position.set(cx + ex, ey, 0);
        phone.add(b);
      });
    });
    // titanium hinge cover: stands proud on the outside, flush with the inner display
    const hg = new THREE.Mesh(bodyGeometry(hinge - 0.008, H - 0.012, 0.02, dd + 0.016), chromeMat);
    hg.position.z = 0.0095;
    phone.add(hg);
    // inner display across both halves, with a faint crease
    const fi = faceGroup(-1, zf);
    screenFace(fi, W, H, r - 0.006, innerMat);
    const crease = new THREE.Mesh(
      new THREE.PlaneGeometry(0.006, H - 0.03),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.12, depthWrite: false }),
    );
    crease.position.z = 0.0034;
    fi.add(crease);
    // buttons: two on the top edge, two on the left side
    [-0.47, -0.35].forEach((x) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.014, 0.026), chromeMat);
      b.position.set(x, H / 2 + 0.012, 0);
      phone.add(b);
    });
    addButton(phone, W, -1, H * 0.2, 0.1, chromeMat);
    addButton(phone, W, -1, -H * 0.05, 0.1, chromeMat);
  }

  function build(m) {
    while (phone.children.length) phone.remove(phone.children[0]);
    m.lens === 2 ? buildDuo(m) : buildPro(m);
  }
  const frameTarget = new THREE.Color("#888"),
    backTarget = new THREE.Color("#888"),
    ringTarget = new THREE.Color("#888"),
    current = { m: -1, c: -1 };
  // text colours follow the page background
  function setTheme(dk) {
    const st = document.documentElement.style;
    st.setProperty("--fg", dk ? "#1d1d1f" : "#f5f5f7");
    st.setProperty("--mut", dk ? "#55555a" : "rgba(245,245,247,.72)");
    st.setProperty("--line", dk ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.35)");
    st.setProperty("--card", dk ? "rgba(255,255,255,.55)" : "rgba(20,20,24,.45)");
    st.setProperty("--link", dk ? "#0066cc" : "#2997ff");
  }
  // switch model/color on scroll
  function setModel(mi, ci) {
    const m = MODELS[mi],
      c = m.c[ci];
    if (current.m !== mi) {
      build(m);
      frameMat.color.set(c[1]);
      plateMat.color.set(c[1]);
      glassMat.color.set(c[2]);
      chromeMat.color.set(c[1]);
      frostMat.color.set(c[2]);
    }
    frameTarget.set(c[1]);
    backTarget.set(c[2]);
    const fc = new THREE.Color(c[1]);
    ringTarget.copy(fc).multiplyScalar(fc.r * 0.3 + fc.g * 0.59 + fc.b * 0.11 < 0.3 ? 0.5 : 0.9);
    if (current.m !== mi) ringMat.color.copy(ringTarget);
    paint(m.W, m.H, m.lens === 2, c[1]);
    // the Apple logo is tone-on-tone: a little darker than the back (lighter on black)
    const bc = new THREE.Color(c[2]),
      bl = bc.r * 0.3 + bc.g * 0.59 + bc.b * 0.11;
    logoMat.color.copy(bc).multiplyScalar(bl < 0.2 ? 2.4 : 0.55);
    bgLayer.style.backgroundColor = c[4];
    setTheme(!!c[5]);
    current.m = mi;
    current.c = ci;
  }
  setModel(0, 0);

  // Where the phone may live: right of the text on desktop, above the text card on phones
  const view = { wide: true, availW: 2, availH: 2.4, x: 0, y: 0 };
  function resize() {
    const w = innerWidth,
      h = innerHeight,
      worldPerPx = 2.894 / h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    view.wide = w / h > 0.95;
    if (view.wide) {
      const textW = Math.min(480, 0.46 * w),
        f = (0.08 * w + textW) / w,
        vw = 2.894 * camera.aspect;
      view.availW = (1 - f) * vw * 0.86;
      view.availH = 2.4;
      view.x = ((f + 1) / 2 - 0.5) * vw;
      view.y = 0;
    } else {
      // phones: keep the whole phone between the nav bar and the tallest text card
      const card = Math.max(
        0,
        ...[...document.querySelectorAll(".model-text")].map((el) => el.offsetHeight),
      );
      const top = 72,
        bottom = h * 0.95 - card - 16;
      view.availW = 2.894 * camera.aspect * 0.9;
      view.availH = Math.max(bottom - top, 140) * worldPerPx;
      view.x = 0;
      view.y = (h / 2 - (top + bottom) / 2) * worldPerPx;
    }
  }
  addEventListener("resize", resize);
  addEventListener("load", resize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);
  resize();
  root.position.set(view.x, view.y, 0);

  // which section is on screen and which color index
  function updateOnScroll() {
    const vh = innerHeight;
    // the nav turns dark while the light Duo intro is on screen
    const intro = document.querySelector(".intro");
    if (intro) {
      const ir = intro.getBoundingClientRect();
      document.body.classList.toggle("on-light", ir.top < -vh * 0.25 && ir.bottom > vh * 0.3);
    }
    let mi = -1,
      t = 0;
    sections.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.top <= vh * 0.5 && r.bottom > vh * 0.5) {
        mi = i;
        t = Math.min(0.999, Math.max(0, -r.top / (r.height - vh)));
      }
    });
    if (mi < 0) {
      if (scrollY < vh * 0.6 && (current.m !== 0 || current.c !== 0)) setModel(0, 0);
      // below the last model the page turns plain black, like the rest of apple.com
      if (sections.length && sections[sections.length - 1].getBoundingClientRect().bottom < vh * 0.5 && current.c !== -2) {
        bgLayer.style.backgroundColor = "#000";
        setTheme(false);
        current.c = -2;
      }
      // leaving the Duo intro: prepare its model and background in advance
      if (intro) {
        const ir = intro.getBoundingClientRect();
        if (ir.top < 0 && ir.bottom < vh * 0.9 && current.m !== 2) setModel(2, 0);
      }
      return;
    }
    const m = MODELS[mi],
      ci = Math.min(m.c.length - 1, Math.floor(t * m.c.length));
    if (current.m !== mi || current.c !== ci) setModel(mi, ci);
    const s = sections[mi];
    s.querySelectorAll(".swatches button").forEach((b, j) => {
      b.classList.toggle("on", j === ci);
      b.setAttribute("aria-pressed", j === ci);
    });
    const cn = s.querySelector(".color-name"),
      cd = s.querySelector(".color-desc");
    if (cn.dataset.i != ci) {
      const first = cn.dataset.i === undefined;
      cn.dataset.i = ci;
      const swap = () => {
        cn.textContent = cname(m.c[ci]);
        cd.textContent = cdesc(m.c[ci]);
        cn.classList.remove("out");
        cd.classList.remove("out");
      };
      if (first) swap();
      else {
        cn.classList.add("out");
        cd.classList.add("out");
        setTimeout(swap, 180);
      }
    }
  }
  let ticking = false;
  addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateOnScroll();
        updateOpacity();
      });
    },
    { passive: true },
  );
  updateOnScroll();
  let spin = 0,
    currentScale = 1;
  let auto = 0,
    lastTime = performance.now();
  const AUTO_SPEED = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.45;
  const t0 = performance.now();
  const duoSection = sections.find((el) => el.id === "duo-model");
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  // The phone is hidden on the first screen and until the Duo intro has fully scrolled away,
  // then it fades in, so it never peeks out from under the heading
  function phoneOpacity() {
    const vh = innerHeight,
      top = (el) => el.getBoundingClientRect().top;
    let a = clamp01(
      (sections[sections.length - 1].getBoundingClientRect().bottom - vh * 0.55) / (vh * 0.45),
    );
    a = Math.min(a, clamp01((vh * 0.9 - top(sections[0])) / (vh * 0.5)));
    const intro = document.querySelector(".intro");
    if (intro && duoSection) {
      const it = top(intro);
      a = Math.min(
        a,
        it > 0
          ? clamp01((it - vh * 0.4) / (vh * 0.45))
          : clamp01(-top(duoSection) / (vh * 0.3)),
      );
    }
    return a;
  }
  let aTarget = 0,
    aShown = -1;
  function updateOpacity() {
    aTarget = phoneOpacity();
  }
  addEventListener("resize", updateOpacity);
  updateOpacity();
  // adapt to slow devices: first lower the resolution, then cap at 30 fps
  let minDt = LOW ? 1000 / 30 : 0,
    lastRender = 0,
    perfSum = 0,
    perfN = 0,
    perfStage = 0;

  (function loop() {
    const t = (performance.now() - t0) / 1000,
      m = MODELS[Math.max(0, current.m)],
      k = Math.min(
        view.wide ? 1.45 : 1.2,
        view.availW / (m.W * m.k),
        (view.availH * 0.94) / (m.H * m.k),
      );
    const now = performance.now();
    auto += Math.min((now - lastTime) / 1000, 0.05) * AUTO_SPEED;
    lastTime = now;
    // scrolling adds extra rotation, and it always spins on its own
    spin += ((scrollY / innerHeight) * 1.6 - spin) * 0.07;
    phone.rotation.y = spin + auto + Math.sin(t / 1.5) * 0.05;
    phone.rotation.x = Math.sin(t / 2) * 0.03;
    phone.position.y = Math.sin(t / 1.8) * 0.03;
    currentScale += (m.k * k - currentScale) * 0.08;
    phone.scale.setScalar(currentScale);
    root.position.x += (view.x - root.position.x) * 0.12;
    root.position.y += (view.y - root.position.y) * 0.12;
    keyLight.position.set(root.position.x - 1.8, root.position.y + 3.2, 3.6);
    keyLight.target.position.set(root.position.x, root.position.y + 0.35, 0);
    frameMat.color.lerp(frameTarget, 0.08);
    ringMat.color.lerp(ringTarget, 0.08);
    plateMat.color.lerp(frameTarget, 0.08);
    glassMat.color.lerp(backTarget, 0.08);
    chromeMat.color.lerp(frameTarget, 0.08);
    frostMat.color.lerp(backTarget, 0.08);
    if (Math.abs(aTarget - aShown) > 0.003) {
      aShown = aTarget;
      canvas.style.opacity = aShown;
    }
    if (aShown > 0.01 && now - lastRender >= minDt - 2) {
      const dt = now - lastRender;
      lastRender = now;
      renderer.render(scene, camera);
      if (dt < 250 && perfStage < 2) {
        perfSum += dt;
        if (++perfN === 90) {
          if (perfSum / perfN > 30) {
            if (perfStage === 0 && pixelRatio > 1) {
              pixelRatio = 1;
              renderer.setPixelRatio(1);
              resize();
            } else minDt = 1000 / 30;
            perfStage++;
          } else perfStage = 2;
          perfSum = perfN = 0;
        }
      }
    }
    requestAnimationFrame(loop);
  })();
}
