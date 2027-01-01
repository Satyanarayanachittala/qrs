// ===== EDIT YOUR DETAILS HERE =====
const PHONE = "7995653767"; // primary contact phone number (10 digits)
const PHONE_2 = "7013392369"; // secondary contact phone number (10 digits)

// Edit price, unit and names here. For a real photo, put it in the images
// folder and set image: "images/yourfile.jpg". Empty = drawn jar.
const PRODUCTS = [
  { type: "oil", en: "Sesame Oil", te: "నువ్వుల నూనె", descEn: "Pure traditional gingelly oil", descTe: "స్వచ్ఛమైన సాంప్రదాయ నువ్వుల నూనె", unit: "1 L", price: 440, color: "#92400e", image: "images/sesame-oil.jpg" },
  { type: "oil", en: "Groundnut Oil", te: "వేరుశనగ నూనె", descEn: "Rich aroma for daily cooking", descTe: "రోజువారీ వంటకు రుచికరమైన నూనె", unit: "1 L", price: 340, color: "#e3a008", image: "images/groundnut-oil.jpg" },
  { type: "oil", en: "Coconut Oil", te: "కొబ్బరి నూనె", descEn: "Fresh Konaseema coconut oil", descTe: "తాజా కోనసీమ కొబ్బరి నూనె", unit: "1 L", price: 360, color: "#d9d3b0", image: "images/coconut-oil.jpg" },
  { type: "oil", en: "Black Sesame Oil", te: "నల్ల నువ్వుల నూనె", descEn: "Pure cold-pressed black sesame oil", descTe: "స్వచ్ఛమైన గానుగ నల్ల నువ్వుల నూనె", unit: "1 L", price: 320, color: "#3b2314", image: "" },
  { type: "pickle", en: "Mango Avakaya", te: "మామిడి ఆవకాయ", descEn: "Classic spiced mango pickle", descTe: "సాంప్రదాయ ఆంధ్ర మామిడి ఆవకాయ", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#c2410c", image: "images/avakaya.jpg" },
  { type: "pickle", en: "Gongura Pickle", te: "గోంగూర పచ్చడి", descEn: "Tangy Andhra sorrel leaf pickle", descTe: "పుల్లని కమ్మని గోంగూర పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#3f6212", image: "images/gongura-pickle.jpg" },
  { type: "pickle", en: "Tomato Pickle", te: "టమాటా పచ్చడి", descEn: "Rich & spicy tomato masala", descTe: "ఘాటైన రుచికరమైన టమాటా పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#b91c1c", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Lemon Pickle", te: "నిమ్మకాయ పచ్చడి", descEn: "Aged tangy lemon pickle", descTe: "పుల్లని రుచికరమైన నిమ్మకాయ పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#ca8a04", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Red Chilli Pickle", te: "పండు మిరపకాయ పచ్చడి", descEn: "Bold ripe red chilli blend", descTe: "కారం ఘాటైన పండు మిరపకాయ పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#b91c1c", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Amla Pickle", te: "ఉసిరికాయ పచ్చడి", descEn: "Traditional gooseberry pickle", descTe: "సాంప్రదాయ ఉసిరికాయ పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#65a30d", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Ginger Pickle", te: "అల్లం పచ్చడి", descEn: "Sweet, spicy & tangy ginger", descTe: "తీపి, కారం, పులుపు అల్లం పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#92400e", image: "images/tomato-pickle.jpg" },
  { type: "pickle", en: "Garlic Pickle", te: "వెల్లుల్లి పచ్చడి", descEn: "Aromatic garlic masala pickle", descTe: "సువాసనగల వెల్లుల్లి మసాలా పచ్చడి", prices: [{ unit: "500 g", price: 200 }, { unit: "1 kg", price: 400 }], color: "#c2410c", image: "images/tomato-pickle.jpg" },
  { type: "special", en: "Sunnunda Podi", te: "సున్నుండ పొడి", descEn: "Roasted urad dal sweet powder", descTe: "వేయించిన మినపప్పు సున్నుండ పొడి", unit: "1 kg", price: 400, color: "#8c5a2b", image: "" },
  { type: "special", en: "Nuvvula Undalu", te: "నువ్వుల ఉండలు", descEn: "Traditional sesame jaggery laddus", descTe: "సాంప్రదాయ బెల్లం నువ్వుల ఉండలు", unit: "1 kg", price: 400, color: "#5c3415", image: "" }
];
const CATEGORIES = [
  { type: "oil", en: "Traditional Oils", te: "సాంప్రదాయ నూనెలు" },
  { type: "pickle", en: "Homemade Pickles", te: "ఇంట్లో చేసిన పచ్చళ్లు" },
  { type: "special", en: "Special Items", te: "ప్రత్యేక పదార్థాలు" }
];
const PICKLE_PREVIEW = 4; // number of pickles shown before clicking "View more"

// Preparation steps: add a real photo path in `image` (e.g. "images/oil-step1.jpg").
const PROCESS_STEPS = {
  oil: [
    { en: "1. Select seeds or coconuts", te: "1. గింజలను లేదా కొబ్బరిని ఎంచుకోవడం", descEn: "Hand-picked quality raw seeds", descTe: "నాణ్యమైన ముడి గింజల ఎంపిక", image: "images/coconut-oil.jpg" },
    { en: "2. Clean raw materials", te: "2. ముడి పదార్థాలను శుభ్రం చేయడం", descEn: "Washed & sun-dried naturally", descTe: "శుభ్రం చేసి సహజంగా ఆరబెడతాము", image: "images/groundnut-oil.jpg" },
    { en: "3. Cold-press extraction", te: "3. గానుగ ద్వారా నూనె తీయడం", descEn: "Slow wooden ghani pressing", descTe: "నెమ్మదిగా గానుగతో నూనె తీస్తాము", image: "images/oil-press.png", contain: true },
    { en: "4. Filter & bottle the oil", te: "4. వడపోసి సీసాలలో నింపడం", descEn: "Naturally settled & freshly packed", descTe: "వడపోసి తాజాగా సీసాలలో నింపుతాము", image: "images/sesame-oil.jpg" }
  ],
  pickle: [
    { en: "1. Choose fresh ingredients", te: "1. తాజా పదార్థాలను ఎంచుకోవడం", descEn: "Hand-sorted local produce", descTe: "తాజా స్థానిక పదార్థాల ఎంపిక", image: "images/gongura-pickle.jpg" },
    { en: "2. Wash and dry them", te: "2. శుభ్రంగా కడిగి ఆరబెట్టడం", descEn: "Cleaned thoroughly before mixing", descTe: "కలపడానికి ముందు శుభ్రంగా ఆరబెడతాము", image: "images/tomato-pickle.jpg" },
    { en: "3. Grind spices & mix oil", te: "3. మసాలాలు దంచి నూనె కలపడం", descEn: "Coarse spices & pure oil blend", descTe: "మసాలాలు దంచి స్వచ్ఛమైన నూనె కలుపుతాము", image: "images/avakaya.jpg" },
    { en: "4. Rest & pack in jars", te: "4. ఊరబెట్టి జాడీలలో ప్యాక్ చేయడం", descEn: "Aged gently for authentic taste", descTe: "అసలైన రుచి కోసం జాడీలలో నిల్వ చేస్తాము", image: "images/tomato-pickle.jpg" }
  ]
};

// ==================================

const $ = id => document.getElementById(id);
let lang = "en", filter = "all", processTab = "oil", showAllPickles = false;
const validPhone = /^[6-9]\d{9}$/.test(PHONE);
const t = (en, te) => (lang === "en" ? en : te);

function art(p) {
  if (p.type === "oil") {
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="41" y="10" width="18" height="10" rx="2" fill="#c79e6d"/>
      <rect x="40" y="20" width="20" height="14" fill="#e8ecef"/>
      <path d="M40 34h20q15 6 15 20v30a8 8 0 0 1-8 8H33a8 8 0 0 1-8-8V54q0-14 15-20z" fill="${p.color}" opacity=".9"/>
      <path d="M31 54q0-9 10-14v44a4 4 0 0 1-4-4V54z" fill="#fff" opacity=".28"/>
      <ellipse cx="50" cy="89" rx="20" ry="3" fill="#000" opacity=".1"/>
    </svg>`;
  }
  if (p.type === "special") {
    if (p.en.includes("Podi")) {
      return `<svg viewBox="0 0 100 100" aria-hidden="true">
        <ellipse cx="50" cy="80" rx="30" ry="6" fill="#000" opacity=".12"/>
        <path d="M22 50Q50 20 78 50Z" fill="${p.color}"/>
        <path d="M28 48Q50 28 72 48Z" fill="#b3824c" opacity=".6"/>
        <circle cx="44" cy="40" r="2" fill="#5c3415"/>
        <circle cx="54" cy="36" r="1.8" fill="#5c3415"/>
        <circle cx="59" cy="44" r="1.8" fill="#5c3415"/>
        <path d="M16 50h68c-2 22-14 32-34 32S18 72 16 50z" fill="#ede4d2" stroke="#8a5a32" stroke-width="2.5"/>
        <ellipse cx="50" cy="50" rx="34" ry="7" fill="none" stroke="#8a5a32" stroke-width="2"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <ellipse cx="50" cy="80" rx="32" ry="6" fill="#000" opacity=".12"/>
      <ellipse cx="50" cy="74" rx="32" ry="8" fill="#ede4d2" stroke="#8a5a32" stroke-width="2"/>
      <circle cx="36" cy="60" r="15" fill="${p.color}"/>
      <circle cx="64" cy="60" r="15" fill="${p.color}"/>
      <circle cx="50" cy="42" r="15" fill="#70401c"/>
      <circle cx="46" cy="37" r="2" fill="#f3dfc1"/>
      <circle cx="54" cy="41" r="1.8" fill="#f3dfc1"/>
      <circle cx="33" cy="57" r="1.8" fill="#f3dfc1"/>
      <circle cx="66" cy="56" r="1.8" fill="#f3dfc1"/>
      <circle cx="40" cy="65" r="1.6" fill="#f3dfc1"/>
      <circle cx="60" cy="64" r="1.6" fill="#f3dfc1"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="50" cy="88" rx="30" ry="5" fill="#000" opacity=".12"/>
    <path d="M22 46c0-6 5-10 10-12h36c5 2 10 6 10 12v28c0 10-12 16-28 16s-28-6-28-16z" fill="#ede4d2" stroke="#8a5a32" stroke-width="2"/>
    <path d="M22 46h56v12c-14 6-42 6-56 0z" fill="#9a6332"/>
    <ellipse cx="50" cy="34" rx="24" ry="11" fill="#ede4d2" stroke="#8a5a32" stroke-width="2.5"/>
    <ellipse cx="50" cy="34" rx="18" ry="7.5" fill="${p.color}"/>
    <ellipse cx="44" cy="32" rx="6" ry="2.5" fill="#fff" opacity=".25"/>
  </svg>`;
}

const UNIT_TE = { "1 L": "1 లీ.", "500 g": "500 గ్రా.", "1 kg": "1 కిలో" };
const formatUnit = u => (lang === "te" && UNIT_TE[u]) ? UNIT_TE[u] : u;

function renderProducts() {
  const board = $("products");
  if (!board) return;
  const visibleCats = filter === "all" ? CATEGORIES : CATEGORIES.filter(c => c.type === filter);
  board.classList.toggle("single", visibleCats.length === 1);
  board.innerHTML = visibleCats.map(cat => {
    const allItems = PRODUCTS.filter(p => p.type === cat.type);
    const hasMore = cat.type === "pickle" && allItems.length > PICKLE_PREVIEW;
    const shownItems = (hasMore && !showAllPickles) ? allItems.slice(0, PICKLE_PREVIEW) : allItems;
    const ribbonClass = cat.type === "pickle" ? "dm-ribbon-pickle" : cat.type === "special" ? "dm-ribbon-special" : "dm-ribbon-oil";
    const colClass = cat.type === "special" ? "dm-col dm-col-special" : "dm-col";
    const rows = shownItems.map(p => {
      const priceLines = p.prices
        ? p.prices.map((pr, idx) => `
          <div class="dm-price-line">
            ${idx === 0 ? `<span class="dm-name">${t(p.en, p.te)}</span>` : `<span class="dm-name dm-name-spacer" aria-hidden="true">${t(p.en, p.te)}</span>`}
            <span class="dm-qty">(${formatUnit(pr.unit)})</span>
            <span class="dm-leader" aria-hidden="true"></span>
            <span class="dm-price">₹${pr.price}</span>
          </div>`).join("")
        : `
          <div class="dm-price-line">
            <span class="dm-name">${t(p.en, p.te)}</span>
            <span class="dm-qty">(${formatUnit(p.unit)})</span>
            <span class="dm-leader" aria-hidden="true"></span>
            <span class="dm-price">₹${p.price}</span>
          </div>`;
      return `
      <li class="dm-row">
        <div class="dm-thumb">
          ${p.image ? `<img src="${p.image}" alt="${t(p.en, p.te)}" width="42" height="42" loading="lazy" decoding="async">` : art(p)}
        </div>
        <div class="dm-row-body">
          ${priceLines}
        </div>
      </li>`;
    }).join("");
    const moreBtn = hasMore ? `
      <div class="dm-more-wrap">
        <button type="button" class="dm-more-btn" id="togglePickles" aria-expanded="${showAllPickles}">
          ${showAllPickles ? t("Show less", "తక్కువ చూపండి") : t("View more", "మరిన్ని చూడండి")}
        </button>
      </div>` : "";
    return `
    <div class="${colClass}" id="dm-cat-${cat.type}">
      <div class="dm-col-head">
        <h3 class="dm-ribbon ${ribbonClass}">${t(cat.en, cat.te)}</h3>
      </div>
      <ul class="dm-list">${rows}</ul>
      ${moreBtn}
    </div>`;
  }).join("");
}

function renderProcess() {
  const steps = PROCESS_STEPS[processTab] || [];
  $("processSteps").innerHTML = steps.map(s => `
    <div class="process-card">
      <div class="process-arch${s.image ? " has-photo" : ""}">
        ${s.image ? `<img src="${s.image}" alt="${t(s.en, s.te)}" width="280" height="260" loading="lazy" decoding="async"${s.contain ? ' class="fit-contain"' : ""}>` : `<span>${t("Photo coming soon", "ఫోటో త్వరలో")}</span>`}
      </div>
      <p class="process-step-label">${t(s.en, s.te)}</p>
      ${s.descEn ? `<p class="process-step-desc">${t(s.descEn, s.descTe)}</p>` : ""}
    </div>`).join("");
}

function syncHeaderOffset() {
  const h = document.querySelector("header").offsetHeight;
  document.documentElement.style.scrollPaddingTop = h + "px";
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = t(
    "Subbalamma Oil & Flour Mill | Pure Wood-Pressed Oils & Andhra Pickles, Konaseema",
    "సుబ్బలమ్మ ఆయిల్ & పిండి మిల్లు | కోనసీమ స్వచ్ఛమైన గానుగ నూనెలు, ఆంధ్ర పచ్చళ్లు"
  );
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset[lang]);
  document.querySelectorAll("[data-alt-en]").forEach(el => el.alt = el.dataset[lang === "en" ? "altEn" : "altTe"]);
  document.querySelectorAll("[data-aria-en]").forEach(el => el.setAttribute("aria-label", el.dataset[lang === "en" ? "ariaEn" : "ariaTe"]));
  $("lang").textContent = t("తెలుగు", "English");
  renderProducts();
  renderProcess();
  syncHeaderOffset();
}

document.addEventListener("click", e => {
  const b = e.target.closest("button, nav a");
  if (!b) return;
  const { filter: f, process: pr } = b.dataset;
  if (f) {
    filter = f;
    document.querySelectorAll("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderProducts();
  }
  if (pr) {
    processTab = pr;
    document.querySelectorAll("[data-process]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderProcess();
  }
  if (b.id === "togglePickles") {
    showAllPickles = !showAllPickles;
    renderProducts();
  }
  if (b.id === "navBtn") b.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
  if (b.matches("nav a")) { $("nav").classList.remove("open"); $("navBtn").setAttribute("aria-expanded", "false"); }
  if (b.id === "lang") setLanguage(t("te", "en"));
});

window.addEventListener("resize", syncHeaderOffset);
$("phone").textContent = PHONE;
if (validPhone) $("phone").href = "tel:+91" + PHONE;
$("phone2").textContent = PHONE_2;
if (/^[6-9]\d{9}$/.test(PHONE_2)) $("phone2").href = "tel:+91" + PHONE_2;
$("year").textContent = new Date().getFullYear();
setLanguage("en");
