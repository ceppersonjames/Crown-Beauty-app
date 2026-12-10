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

export const CATEGORY_LIST = [
  "Edge Control, Gels & Pomades",
  "Braiding & Crochet Hair",
  "Wigs & Human Hair",
  "Hair Color, Gloss & Henna",
  "Relaxers & Texturizers",
  "Shampoos, Conditioners & Moisturizers",
  "Hair Care & Oils",
  "Wig Glue & Lace Care",
  "Bonnets, Tools & Essentials",
];
const BASE_ITEMS = [
  { name: "Diamond Edges Black Panther Strong Edge Control (4 oz)", category: "Edge Control, Gels & Pomades", price: 9.99, description: "24-hour extreme hold vegan edge pomade with Biotin. Non-flaking sleek finish." },
  { name: "Murray's Original Hair Dressing Pomade (3 oz)", category: "Edge Control, Gels & Pomades", price: 4.49, description: "Classic heavy-hold beeswax styling pomade for waves, braids, and edge control." },
  { name: "Blue Magic Bergamot Hair & Scalp Conditioner Pomade (12 oz)", category: "Edge Control, Gels & Pomades", price: 4.99, description: "Moisture-sealing bergamot and olive oil pomade that prevents dryness and breakage." },
  { name: "Style Factor Edge Booster Pomade - Pineapple (3.4 oz)", category: "Edge Control, Gels & Pomades", price: 7.49, description: "Water-based strong hold styling pomade enriched with natural argan oil." },
  { name: "Ampro Shine 'n Jam Magic Fingers Edge Magic (4 oz)", category: "Edge Control, Gels & Pomades", price: 8.49, description: "Braider-formulated conditioning gel with silk proteins for clean parting." },
  { name: "Outre X-Pression Pre-Stretched Braiding Hair 3X (52 in)", category: "Braiding & Crochet Hair", price: 7.49, description: "3-bundle value pack of tangle-free pre-feathered Kanekalon fiber. Hot-water set ready." },
  { name: "Freetress Synthetic Crochet Braid Water Wave (22 in)", category: "Braiding & Crochet Hair", price: 7.99, description: "Bouncy water wave curl pattern for bohemian knotless braids and crochet installs." },
  { name: "Freetress Deep Twist Crochet Hair (22 in)", category: "Braiding & Crochet Hair", price: 7.99, description: "Soft pre-looped spiral curl crochet hair for full-volume protective styles." },
  { name: "Bobbi Boss Nu Locs Crochet Faux Locs (24 in)", category: "Braiding & Crochet Hair", price: 8.99, description: "Pre-looped lightweight distressed faux locs with natural movement." },
  { name: "Outre X-Pression Cuban Twist Crochet Braid (24 in)", category: "Braiding & Crochet Hair", price: 8.49, description: "Natural kinky-coily marley twist hair for passion twists and spring twists." },
  { name: "Outre Melted Hairline HD Lace Front Wig - Martina", category: "Wigs & Human Hair", price: 46.99, description: "Soft HD transparent 13x4 lace wig with pre-plucked hairline and baby hairs." },
  { name: "Sensationnel Cloud 9 13x6 Frontal Wig - Kiyari", category: "Wigs & Human Hair", price: 54.99, description: "Ear-to-ear 13x6 deep parting HD lace frontal wig with bleached-look knots." },
  { name: "Saga Brazilian 100% Remy Human Hair Bundle - Body Wave (18 in)", category: "Wigs & Human Hair", price: 64.99, description: "Shed-resistant 100% Remy human hair weft bundle; dyeable and heat-safe." },
  { name: "Adore Semi-Permanent Hair Color (4 oz)", category: "Hair Color, Gloss & Henna", price: 6.49, description: "Alcohol-free, peroxide-free semi-permanent deposit color for vibrant shine." },
  { name: "Clairol Jazzing Sheer Semi-Permanent Hair Gloss & Glaze (3 oz)", category: "Hair Color, Gloss & Henna", price: 6.99, description: "Translucent color glaze that boosts shine and refreshes dull tones without ammonia." },
  { name: "Dark and Lovely Fade Resist Permanent Hair Color Kit", category: "Hair Color, Gloss & Henna", price: 8.99, description: "Moisture-seal permanent hair dye formulated specifically for textured and relaxed hair." },
  { name: "Creme of Nature Exotic Shine Permanent Hair Color", category: "Hair Color, Gloss & Henna", price: 8.49, description: "Argan oil infused permanent hair color with micro-sphere technology for rich color." },
  { name: "ORS Olive Oil Hues Semi-Permanent Conditioning Color (3 oz)", category: "Hair Color, Gloss & Henna", price: 6.99, description: "Ammonia-free conditioning color glaze safe for relaxed and natural hair." },
  { name: "Rainbow Research 100% Natural Henna Hair Color & Conditioner (4 oz)", category: "Hair Color, Gloss & Henna", price: 9.99, description: "Pure botanical henna powder that coats, strengthens, and tints hair naturally." },
  { name: "L'Oreal Colorista Temporary 1-Day Hair Color Spray (2 oz)", category: "Hair Color, Gloss & Henna", price: 9.49, description: "Instant wash-out temporary color spray with zero bleach or commitment." },
  { name: "ORS Olive Oil Built-In Protection No-Lye Relaxer Kit (Regular)", category: "Relaxers & Texturizers", price: 9.99, description: "Complete no-lye crème relaxer system with neutralizing shampoo and replenishing pak." },
  { name: "African Pride Olive Miracle Deep Conditioning No-Lye Relaxer Kit", category: "Relaxers & Texturizers", price: 7.49, description: "Crème-on-crème no-lye relaxer enriched with extra virgin olive oil and shea butter." },
  { name: "Dark and Lovely Triple Nourished Silkening Relaxer Kit (Super)", category: "Relaxers & Texturizers", price: 9.49, description: "Shea butter, avocado, and olive oil no-lye relaxer for coarse hair textures." },
  { name: "S-Curl Texturizer Wave & Curl Creme Kit (Regular)", category: "Relaxers & Texturizers", price: 7.99, description: "Mild texturizing formula that loosens tight coils into soft S-shaped waves and curls." },
  { name: "SoftSheen-Carson Care Free Curl Chemical Free Texturizer", category: "Relaxers & Texturizers", price: 8.49, description: "Gentle curl-softening texturizer for manageable wash-and-go coil definition." },
  { name: "Design Essentials Honey Creme Moisture Retention Shampoo (12 oz)", category: "Shampoos, Conditioners & Moisturizers", price: 14.99, description: "Sulfate-free ultra-hydrating shampoo that detangles and softens dry curls." },
  { name: "Mielle Babassu & Mint Deep Conditioner Masque (8 oz)", category: "Shampoos, Conditioners & Moisturizers", price: 12.99, description: "Protein-moisture balanced deep conditioner that restores elasticity and shine." },
  { name: "SheaMoisture Coconut & Hibiscus Curl & Shine Conditioner (13 oz)", category: "Shampoos, Conditioners & Moisturizers", price: 11.99, description: "Silk protein and neem oil rinse-out conditioner for frizz-free curl hydration." },
  { name: "Pink Original Oil Moisturizer Hair Lotion (12 oz)", category: "Shampoos, Conditioners & Moisturizers", price: 6.99, description: "Classic vitamin E and provitamin B5 daily hair lotion for dry scalps and heat protection." },
  { name: "TGIN Butter Cream Daily Moisturizer for Natural Hair (12 oz)", category: "Shampoos, Conditioners & Moisturizers", price: 15.99, description: "Shea butter and vitamin E daily leave-in moisturizer for soft, defined twists." },
  { name: "Mielle Organics Rosemary Mint Scalp & Hair Oil (2 oz)", category: "Hair Care & Oils", price: 10.99, description: "Biotin-infused scalp and hair strengthening oil for protective styles and daily care." },
  { name: "Wild Growth Hair Oil Original Formula (4 oz)", category: "Hair Care & Oils", price: 9.49, description: "Concentrated botanical oil blend that thickens hair and softens new growth." },
  { name: "Bold Hold Extreme Creme Lace Wig Adhesive (1.3 oz)", category: "Wig Glue & Lace Care", price: 19.99, description: "Water-based waterproof lace adhesive engineered for humidity resistance." },
  { name: "Ebin Wonder Lace Bond Melting Spray Extreme Hold (8.45 oz)", category: "Wig Glue & Lace Care", price: 11.99, description: "Invisible glueless lace melting spray that blends wig lace seamlessly." },
  { name: "XL Double-Layered Reversible Satin Bonnet (Lavender/Rose)", category: "Bonnets, Tools & Essentials", price: 6.99, description: "Wide-band non-slip jumbo satin bonnet for long box braids and silk presses." },
  { name: "HD Breathable Wig Caps 2-Pack (Dark Brown)", category: "Bonnets, Tools & Essentials", price: 2.99, description: "Ultra-thin stretch nylon stocking caps for flat lace wig installs." },
];
const SHADES = [
  "1 Jet Black",
  "1B Off Black",
  "2 Dark Brown",
  "4 Medium Brown",
  "27 Honey Blonde",
  "30 Auburn",
  "33 Dark Auburn",
  "350 Copper Red",
  "613 Platinum Blonde",
  "Burgundy / Wine",
  "Blue Black",
  "Clear Gloss",
  "T1B/27 Ombre",
  "T1B/30 Ombre",
  "Dark & Lovely Cinnamon",
  "Chestnut Blonde",
  "Mahogany",
];

function buildCategorical600() {
  const items = [];
  let count = 1;
  while (items.length < 600) {
    const base = BASE_ITEMS[(count - 1) % BASE_ITEMS.length];
    const shade = SHADES[Math.floor((count - 1) / BASE_ITEMS.length) % SHADES.length];
    const fullName = count <= BASE_ITEMS.length ? base.name : `${base.name} — ${shade}`;
    items.push({
      id: `cb-${String(count).padStart(3, "0")}`,
      name: fullName,
      category: base.category,
      price: base.price,
      description: base.description,
      productUrl: `https://google.com{encodeURIComponent(fullName + " beauty supply")}`,
    });
    count++;
  }
  return items.sort((a, b) => CATEGORY_LIST.indexOf(a.category) - CATEGORY_LIST.indexOf(b.category));
}

export const STORE_CATALOG = buildCategorical600();

const HISTORY_KEY = "cb_beauty_search_history";
const CUSTOM_KEY = "cb_beauty_custom_items";
const BEAUTY_TERMS = [
  "hair", "wig", "lace", "braid", "edge", "gel", "oil", "shampoo", "conditioner",
  "bonnet", "lash", "nail", "acrylic", "glue", "tint", "loc", "twist", "crochet",
  "bundle", "closure", "frontal", "mousse", "spray", "comb", "brush", "cap",
  "scarf", "durag", "clip", "relaxer", "texturizer", "dye", "color", "gloss",
  "glaze", "henna", "semi", "permanent", "temporary", "serum", "butter", "cream",
  "mask", "moisturizer", "lotion", "pomade", "wax", "lip", "gloss", "brow", "makeup"
];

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
    description: notes.trim() || "Custom beauty supply item sourced in-store with live video/photo approval.",
    productUrl: `https://google.com{encodeURIComponent(name.trim() + " beauty supply")}`,
  };
  localStorage.setItem(CUSTOM_KEY, JSON.stringify([item, ...getCustomCatalogItems()]));
  return item;
}
