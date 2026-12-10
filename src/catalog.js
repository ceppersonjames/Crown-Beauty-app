export const PAYMENT_CONFIG = {
  currency: "USD",
  monthlyMembershipFee: 9.99,
  cosmetologistDiscountRate: 0.12,
  smallOrderThreshold: 10.0,
  smallOrderIndependentFee: 3.99,
  standardServiceFee: 2.49,
  memberServiceFee: 1.99,
  deliveryFee: 7.99,
  freeDeliveryThreshold: 35.0,
  memberFreeDeliveryThreshold: 15.0,
  posMethods: [
    { id: "cashapp", name: "Cash App", handle: "$CrownBeautyChi", prompt: "Enter your $Cashtag or confirmation note" },
    { id: "zelle", name: "Zelle", handle: "pay@crownbeauty.app", prompt: "Enter sender name or phone/email used on Zelle" },
    { id: "venmo", name: "Venmo", handle: "@CrownBeautyChi", prompt: "Enter your @Venmo username" },
    { id: "paypal", name: "PayPal", handle: "paypal.me/CrownBeautyChi", prompt: "Enter your PayPal email or handle" },
  ],
  replacementOptions: [
    { id: "live_video", label: "Live Video Chat Approval (FaceTime / WhatsApp)", default: true },
    { id: "live_photo", label: "Send Live Photo in Chat Before Checkout", default: false },
    { id: "similar_sub", label: "Allow Similar Brand/Shade of Equal Value", default: false },
    { id: "refund", label: "Refund Item if Out of Stock", default: false },
  ],
};

export const STORES = [
  { id: "dna_87th", name: "DNA Beauty Supply (Chatham)", address: "712 E 87th St Ste D1A, Chicago, IL 60619", lat: 41.7366, lng: -87.6067 },
  { id: "dna_halsted", name: "DNA Beauty Supply (Auburn Gresham)", address: "7858 S Halsted St, Chicago, IL 60620", lat: 41.7509, lng: -87.6442 },
  { id: "sistar_lafayette", name: "Sistar Beauty", address: "8900 S Lafayette Ave, Chicago, IL 60620", lat: 41.7324, lng: -87.6254 },
  { id: "rose_79th", name: "Rose Beauty Supply #4", address: "615 E 79th St, Chicago, IL 60619", lat: 41.7512, lng: -87.6095 },
  { id: "beauty_trends_wentworth", name: "Beauty Trends Beauty Supply", address: "5401 S Wentworth Ave #1E, Chicago, IL 60609", lat: 41.7963, lng: -87.6305 },
  { id: "west_madison", name: "West Side Beauty Hub (Garfield Park)", address: "4010 W Madison St, Chicago, IL 60624", lat: 41.8808, lng: -87.7263 },
  { id: "north_broadway", name: "North Side Beauty Hub (Uptown)", address: "4612 N Broadway, Chicago, IL 60640", lat: 41.9658, lng: -87.6581 },
  { id: "south_suburb_calumet", name: "South Suburb Beauty Hub (Calumet City)", address: "1550 Torrence Ave, Calumet City, IL 60409", lat: 41.6098, lng: -87.5592 },
];

export function getClosestStores(userLat, userLng, limit = 3) {
  if (!userLat || !userLng) return STORES.slice(0, limit);
  const toRad = (v) => (v * Math.PI) / 180;
  return [...STORES]
    .map((s) => {
      const dLat = toRad(s.lat - userLat);
      const dLon = toRad(s.lng - userLng);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(userLat)) * Math.cos(toRad(s.lat)) * Math.sin(dLon / 2) ** 2;
      const dist = Number((3958.8 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
      return { ...s, distanceMiles: dist };
    })
    .sort((a, b) => a.distanceMiles - b.distanceMiles)
    .slice(0, limit);
}

function buildProductIllustration(title, subtitle, bg, shapeSvg) {
  const svg = `<svg xmlns="http://w3.org" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="${bg}"/>${shapeSvg}<text x="200" y="192" font-family="sans-serif" font-size="14" font-weight="bold" fill="#2D263B" text-anchor="middle">${title}</text><text x="200" y="214" font-family="sans-serif" font-size="11" fill="#B76E79" text-anchor="middle">${subtitle}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CATEGORY_ART = {
  "Edge Control & Gels": buildProductIllustration("EDGE CONTROL & STYLING GEL", "24-Hr Sleek Hold • No Flake", "#EDE7FA", `<rect x="155" y="55" width="90" height="22" rx="6" fill="#B76E79"/><rect x="150" y="77" width="100" height="72" rx="14" fill="#7C83FD"/><circle cx="200" cy="113" r="20" fill="#FFFFFF" opacity="0.85"/>`),
  "Braiding & Crochet Hair": buildProductIllustration("PRE-STRETCHED BRAID & CROCHET", "Tangle-Free • Hot-Water Set", "#F9ECEE", `<path d="M175 45 C160 85, 190 115, 175 155 M200 45 C185 85, 215 115, 200 155 M225 45 C210 85, 240 115, 225 155" stroke="#2D263B" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="165" y="65" width="70" height="16" rx="4" fill="#B76E79"/>`),
  "Wigs & Human Hair": buildProductIllustration("HD LACE WIGS & REMY BUNDLES", "Pre-Plucked • 100% Heat Safe", "#EAE8FF", `<path d="M145 145 C145 65, 255 65, 255 145" stroke="#2D263B" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M165 92 Q200 72 235 92" stroke="#B76E79" stroke-width="4" stroke-dasharray="5,4" fill="none"/>`),
  "Hair Care & Oils": buildProductIllustration("SCALP OILS, SHAMPOO & MASQUES", "Biotin • Chebe • Moisture Rich", "#F3E8FF", `<rect x="186" y="42" width="28" height="24" rx="5" fill="#B76E79"/><rect x="172" y="66" width="56" height="88" rx="14" fill="#7C83FD"/><path d="M200 88 C212 104, 212 122, 200 128 C188 122, 188 104, 200 88 Z" fill="#FFFFFF"/>`),
  "Wig Glue & Lace Care": buildProductIllustration("LACE ADHESIVE, TINT & MELT", "Waterproof • Invisible Hold", "#FCE7F3", `<polygon points="182,50 218,50 212,72 188,72" fill="#B76E79"/><rect x="176" y="72" width="48" height="82" rx="8" fill="#5A62E0"/><rect x="184" y="92" width="32" height="36" rx="4" fill="#FFFFFF" opacity="0.9"/>`),
  "Bonnets, Tools & Essentials": buildProductIllustration("SATIN BONNETS, LASHES & NAILS", "Stylist & Overnight Must-Haves", "#EEF2FF", `<ellipse cx="200" cy="96" rx="55" ry="42" fill="#7C83FD"/><rect x="148" y="122" width="104" height="16" rx="8" fill="#B76E79"/>`),
};
const BASE_ITEMS = [
  { name: "Diamond Edges Black Panther Strong Edge Control (4 oz)", category: "Edge Control & Gels", price: 9.99, description: "24-hour extreme hold vegan edge pomade with Biotin. Non-flaking sleek finish." },
  { name: "Ebin 24 Hour Edge Tamer Extra Mega Hold (2.7 oz)", category: "Edge Control & Gels", price: 7.99, description: "Humidity-resistant extreme firm hold for 4C coily textures with zero white residue." },
  { name: "Ampro Shine 'n Jam Magic Fingers Edge Magic (4 oz)", category: "Edge Control & Gels", price: 8.49, description: "Braider-formulated conditioning gel with silk proteins for clean parting." },
  { name: "Style Factor Edge Booster Pomade - Pineapple (3.4 oz)", category: "Edge Control & Gels", price: 7.49, description: "Water-based strong hold styling pomade enriched with natural argan oil." },
  { name: "Eco Style Olive Oil Styling Gel (16 oz)", category: "Edge Control & Gels", price: 5.99, description: "Alcohol-free maximum hold curl and edge styling gel with pure olive oil." },
  { name: "Outre X-Pression Pre-Stretched Braiding Hair 3X (52 in - 1B)", category: "Braiding & Crochet Hair", price: 7.49, description: "3-bundle value pack of tangle-free pre-feathered Kanekalon fiber. Hot-water set ready." },
  { name: "Sensationnel Ruwa Pre-Stretched 3X Braids (24 in - 1B)", category: "Braiding & Crochet Hair", price: 6.99, description: "Lightweight water-repellent Aquatex fiber for fast-drying knotless braids." },
  { name: "Freetress Synthetic Crochet Braid Water Wave (22 in - 1B)", category: "Braiding & Crochet Hair", price: 7.99, description: "Bouncy water wave curl pattern for bohemian knotless braids and crochet installs." },
  { name: "Bobbi Boss Nu Locs Crochet Faux Locs (24 in - 1B)", category: "Braiding & Crochet Hair", price: 8.99, description: "Pre-looped lightweight distressed faux locs with natural movement." },
  { name: "Outre Melted Hairline HD Lace Front Wig - Martina (1B)", category: "Wigs & Human Hair", price: 46.99, description: "Soft HD transparent 13x4 lace wig with pre-plucked hairline and baby hairs." },
  { name: "Sensationnel Cloud 9 13x6 Frontal Wig - Kiyari (1B)", category: "Wigs & Human Hair", price: 54.99, description: "Ear-to-ear 13x6 deep parting HD lace frontal wig with bleached-look knots." },
  { name: "Saga Brazilian 100% Remy Human Hair Bundle - Body Wave (18 in)", category: "Wigs & Human Hair", price: 64.99, description: "Shed-resistant 100% Remy human hair weft bundle; dyeable and heat-safe." },
  { name: "Mielle Organics Rosemary Mint Scalp & Hair Oil (2 oz)", category: "Hair Care & Oils", price: 10.99, description: "Biotin-infused scalp and hair strengthening oil for protective styles and daily care." },
  { name: "The Doux Mousse Def Texture Foam (7 oz)", category: "Hair Care & Oils", price: 13.99, description: "All-in-one curl definition and silk wrap styling foam with zero crunch." },
  { name: "African Pride Aloe & Coconut Water Pre-Shampoo (12 oz)", category: "Hair Care & Oils", price: 6.99, description: "Slip-rich pre-wash detangler that melts knots before shampooing." },
  { name: "Bold Hold Extreme Creme Lace Wig Adhesive (1.3 oz)", category: "Wig Glue & Lace Care", price: 19.99, description: "Water-based waterproof lace adhesive engineered for humidity resistance." },
  { name: "Ebin Wonder Lace Bond Melting Spray Extreme Hold (8.45 oz)", category: "Wig Glue & Lace Care", price: 11.99, description: "Invisible glueless lace melting spray that blends wig lace seamlessly." },
  { name: "Ebin Tinted Lace Aerosol Spray - Medium Dark Brown", category: "Wig Glue & Lace Care", price: 8.99, description: "Fast-drying lace tint spray matching HD lace to medium-dark skin tones." },
  { name: "XL Double-Layered Reversible Satin Bonnet (Lavender/Rose)", category: "Bonnets, Tools & Essentials", price: 6.99, description: "Wide-band non-slip jumbo satin bonnet for long box braids and silk presses." },
  { name: "HD Breathable Wig Caps 2-Pack (Dark Brown)", category: "Bonnets, Tools & Essentials", price: 2.99, description: "Ultra-thin stretch nylon stocking caps for flat lace wig installs." },
  { name: "25mm Fluffy 3D Faux Mink Strip Lashes 3-Pack + Glue", category: "Bonnets, Tools & Essentials", price: 8.99, description: "Reusable wispy 25mm strip lashes with flexible cotton band." },
];

const SHADES = ["1 Jet Black", "1B Off Black", "2 Dark Brown", "4 Med Brown", "27 Honey Blonde", "30 Auburn", "T1B/27 Ombre", "T1B/30 Ombre", "613 Blonde", "350 Copper"];

function buildCategorical300() {
  const items = [];
  let count = 1;
  while (items.length < 300) {
    const base = BASE_ITEMS[(count - 1) % BASE_ITEMS.length];
    const shade = SHADES[Math.floor((count - 1) / BASE_ITEMS.length) % SHADES.length];
    const fullName = count <= BASE_ITEMS.length ? base.name : `${base.name} — ${shade}`;
    items.push({
      id: `cb-${String(count).padStart(3, "0")}`,
      name: fullName,
      category: base.category,
      price: base.price,
      image: CATEGORY_ART[base.category],
      description: base.description,
      productUrl: `https://google.com{encodeURIComponent(fullName + " beauty supply")}`,
    });
    count++;
  }
  const order = Object.keys(CATEGORY_ART);
  return items.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
}

export const STORE_CATALOG = buildCategorical300();

const HISTORY_KEY = "cb_beauty_search_history";
const CUSTOM_KEY = "cb_beauty_custom_items";
const BEAUTY_TERMS = ["hair", "wig", "lace", "braid", "edge", "gel", "oil", "shampoo", "conditioner", "bonnet", "lash", "nail", "acrylic", "glue", "tint", "loc", "twist", "crochet", "bundle", "closure", "frontal", "mousse", "spray", "comb", "brush", "cap", "scarf", "durag", "clip", "relaxer", "dye", "color", "serum", "butter", "cream", "mask", "pomade", "lip", "gloss", "brow", "makeup"];

export function isBeautySupplyItem(q) {
  const t = q.toLowerCase().trim();
  return t.length > 0 && BEAUTY_TERMS.some((w) => t.includes(w));
}

export function getSearchHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; }
}

export function saveSearchTerm(term) {
  const clean = term.trim();
  if (!isBeautySupplyItem(clean)) return getSearchHistory();
  const next = [clean, ...getSearchHistory().filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  return next;
}

export function getCustomCatalogItems() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || []; } catch { return []; }
}

export function createCustomSourcedProduct(name, category, notes = "") {
  if (!isBeautySupplyItem(name)) return null;
  const item = {
    id: `cb-custom-${Date.now()}`,
    name: `${name.trim()} (Custom Beauty Request)`,
    category,
    price: 14.99,
    image: CATEGORY_ART[category] || CATEGORY_ART["Braiding & Crochet Hair"],
    description: notes.trim() || "Custom beauty supply item sourced in-store with live video/photo approval.",
    productUrl: `https://google.com{encodeURIComponent(name.trim() + " beauty supply")}`,
  };
  localStorage.setItem(CUSTOM_KEY, JSON.stringify([item, ...getCustomCatalogItems()]));
  return item;
}
