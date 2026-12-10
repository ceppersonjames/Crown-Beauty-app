export const PAYMENT_CONFIG = {
  currency: "USD",
  launchMode: "IN_STORE_SHOPPING_DELIVERY",
  monthlyMembershipFee: 9.99,
  smallOrderThreshold: 10.0,
  smallOrderIndependentFee: 3.99,
  standardServiceFee: 2.49,
  memberServiceFee: 1.99,
  deliveryFee: 7.99,
  freeDeliveryThreshold: 35.0,
  memberFreeDeliveryThreshold: 15.0,
  posMethods: [
    { id: "cashapp", name: "Cash App", handle: "$CrownBeautyChi", note: "Include Order # in note" },
    { id: "zelle", name: "Zelle", handle: "pay@crownbeauty.app", note: "Instant bank transfer" },
    { id: "venmo", name: "Venmo", handle: "@CrownBeautyChi", note: "Mobile wallet checkout" },
    { id: "paypal", name: "PayPal", handle: "paypal.me/CrownBeautyChi", note: "Fast wallet checkout" },
  ],
  replacementOptions: [
    { id: "live_video", label: "Live Video Chat Approval (FaceTime / WhatsApp)", default: true },
    { id: "live_photo", label: "Send Live Photo via Text/SMS Before Checkout", default: false },
    { id: "similar_sub", label: "Allow Similar Brand/Shade of Equal Value", default: false },
    { id: "refund", label: "Refund Item if Out of Stock", default: false },
  ],
};

export const STORES = [
  { id: "dna_87th", name: "DNA Beauty Supply (Chatham)", address: "712 E 87th St Ste D1A, Chicago, IL 60619", zip: "60619", lat: 41.7366, lng: -87.6067, hours: "Mon–Sat 8 AM–10 PM, Sun 8 AM–8 PM" },
  { id: "dna_halsted", name: "DNA Beauty Supply (Auburn Gresham)", address: "7858 S Halsted St, Chicago, IL 60620", zip: "60620", lat: 41.7509, lng: -87.6442, hours: "Mon–Sat 8 AM–9 PM, Sun 8 AM–8 PM" },
  { id: "sistar_lafayette", name: "Sistar Beauty", address: "8900 S Lafayette Ave, Chicago, IL 60620", zip: "60620", lat: 41.7324, lng: -87.6254, hours: "Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM" },
  { id: "rose_79th", name: "Rose Beauty Supply #4", address: "615 E 79th St, Chicago, IL 60619", zip: "60619", lat: 41.7512, lng: -87.6095, hours: "Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM" },
  { id: "beauty_trends_wentworth", name: "Beauty Trends Beauty Supply", address: "5401 S Wentworth Ave #1E, Chicago, IL 60609", zip: "60609", lat: 41.7963, lng: -87.6305, hours: "Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM" },
  { id: "express_79th", name: "Express Beauty Supply", address: "51 W 79th St, Chicago, IL 60620", zip: "60620", lat: 41.7508, lng: -87.6267, hours: "Mon–Sat 8 AM–8 PM, Sun 9 AM–7 PM" },
  { id: "west_madison", name: "West Side Beauty Hub (Garfield Park)", address: "4010 W Madison St, Chicago, IL 60624", zip: "60624", lat: 41.8808, lng: -87.7263, hours: "Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM" },
  { id: "north_broadway", name: "North Side Beauty Hub (Uptown)", address: "4612 N Broadway, Chicago, IL 60640", zip: "60640", lat: 41.9658, lng: -87.6581, hours: "Mon–Sat 9 AM–8 PM, Sun 10 AM–6 PM" },
  { id: "south_suburb_calumet", name: "South Suburb Beauty Hub (Calumet City)", address: "1550 Torrence Ave, Calumet City, IL 60409", zip: "60409", lat: 41.6098, lng: -87.5592, hours: "Mon–Sat 9 AM–9 PM, Sun 10 AM–6 PM" },
];

export function calculateMiles(lat1, lon1, lat2, lon2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const R = 3958.8; // Earth radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Number((R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))).toFixed(1));
}

export function getClosestStores(userLat, userLng, limit = 3) {
  if (!userLat || !userLng) return STORES.slice(0, limit);
  return [...STORES]
    .map((store) => ({ ...store, distanceMiles: calculateMiles(userLat, userLng, store.lat, store.lng) }))
    .sort((a, b) => a.distanceMiles - b.distanceMiles)
    .slice(0, limit);
}

const IMG = {
  edge: "https://unsplash.com",
  care: "https://unsplash.com",
  braid: "https://unsplash.com",
  wig: "https://unsplash.com",
  lace: "https://unsplash.com",
  acc: "https://unsplash.com",
};

const CORE_PRODUCTS = [
  { id: "cb-001", name: "Diamond Edges Black Panther Strong Edge Control (4 oz)", category: "Edge Control & Gels", price: 9.99, image: IMG.edge, description: "24-hour extreme hold vegan edge pomade with Biotin. Non-flaking formula for sleek edges and twists.", sourcingStoreIds: ["dna_87th", "dna_halsted", "sistar_lafayette"] },
  { id: "cb-002", name: "African Pride Black Castor Miracle Hold & Cover Edges (2.25 oz)", category: "Edge Control & Gels", price: 6.49, image: IMG.edge, description: "Black castor and coconut oil edge gel that tames frizz and covers sparse edges with natural black tint.", sourcingStoreIds: ["dna_87th", "beauty_trends_wentworth", "express_79th"] },
  { id: "cb-003", name: "Ampro Shine 'n Jam Magic Fingers Edge Magic (4 oz)", category: "Edge Control & Gels", price: 8.49, image: IMG.edge, description: "Braider-formulated conditioning gel with silk proteins for clean parting and frizz-free box braids.", sourcingStoreIds: ["dna_87th", "sistar_lafayette", "rose_79th"] },
  { id: "cb-004", name: "Mielle Organics Rosemary Mint Scalp & Hair Oil (2 oz)", category: "Hair Care & Oils", price: 10.99, image: IMG.care, description: "Biotin-infused scalp and hair strengthening oil for protective styles, braids, and daily moisture.", sourcingStoreIds: ["dna_87th", "beauty_trends_wentworth", "sistar_lafayette"] },
  { id: "cb-005", name: "The Doux Mousse Def Texture Foam (7 oz)", category: "Hair Care & Oils", price: 13.99, image: IMG.care, description: "All-in-one curl definition and silk wrap styling foam that dries fast with zero crunch.", sourcingStoreIds: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"] },
  { id: "cb-006", name: "Outre X-Pression Pre-Stretched Braiding Hair 3X (52 in - 1B)", category: "Braiding & Crochet Hair", price: 7.49, image: IMG.braid, description: "3-bundle value pack of tangle-free pre-feathered Kanekalon braiding fiber. Hot-water set ready.", sourcingStoreIds: ["sistar_lafayette", "dna_87th", "rose_79th"] },
  { id: "cb-007", name: "Outre Melted Hairline HD Lace Front Wig - Martina (1B)", category: "Wigs & Human Hair", price: 46.99, image: IMG.wig, description: "Soft HD transparent 13x4 lace wig with pre-plucked hairline, baby hairs, and 400F heat-safe fibers.", sourcingStoreIds: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"] },
  { id: "cb-008", name: "Bold Hold Extreme Creme Lace Wig Adhesive (1.3 oz)", category: "Wig Glue & Lace Care", price: 19.99, image: IMG.lace, description: "Water-based waterproof lace adhesive engineered for oily skin and humidity resistance.", sourcingStoreIds: ["dna_87th", "sistar_lafayette"] },
  { id: "cb-009", name: "XL Double-Layered Reversible Satin Bonnet (Black/Gold)", category: "Bonnets, Tools & Essentials", price: 6.99, image: IMG.acc, description: "Wide-band non-slip jumbo satin bonnet sized for long box braids, faux locs, and silk presses.", sourcingStoreIds: ["dna_87th", "dna_halsted", "express_79th"] },
];

const TEMPLATES = [
  { base: "Outre X-Pression Pre-Stretched 3X Braids", cat: "Braiding & Crochet Hair", price: 7.49, img: IMG.braid, stores: ["sistar_lafayette", "dna_87th", "rose_79th"], lens: ["42 in", "52 in"], cols: ["1 Jet Black", "2 Dark Brown", "4 Med Brown", "27 Honey Blonde", "30 Auburn", "33 Dark Auburn", "350 Copper", "613 Blonde", "T1B/27 Ombre", "T1B/30 Ombre", "T1B/Burgundy"] },
  { base: "Sensationnel Ruwa Pre-Stretched 3X Braids", cat: "Braiding & Crochet Hair", price: 6.99, img: IMG.braid, stores: ["sistar_lafayette", "dna_halsted", "rose_79th"], lens: ["24 in", "30 in"], cols: ["1 Jet Black", "2 Dark Brown", "4 Med Brown", "27 Honey Blonde", "30 Auburn", "613 Blonde", "T1B/27", "T1B/30", "T1B/Bug"] },
  { base: "Freetress Synthetic Crochet Braid", cat: "Braiding & Crochet Hair", price: 7.99, img: IMG.braid, stores: ["sistar_lafayette", "dna_87th", "beauty_trends_wentworth"], lens: ["18 in Deep Twist", "20 in Bohemian", "22 in Water Wave", "24 in Goddess"], cols: ["1", "1B", "2", "4", "27", "30", "T1B/27", "T1B/30"] },
  { base: "Saga Brazilian 100% Remy Human Hair Bundle", cat: "Wigs & Human Hair", price: 69.99, img: IMG.wig, stores: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"], lens: ["14 in", "16 in", "18 in", "20 in", "22 in", "24 in", "26 in"], cols: ["Straight", "Body Wave", "Deep Wave", "Water Wave"] },
  { base: "Style Factor Edge Booster Pomade (3.4 oz)", cat: "Edge Control & Gels", price: 7.49, img: IMG.edge, stores: ["dna_87th", "dna_halsted", "sistar_lafayette"], lens: ["3.4 oz Jar"], cols: ["Pineapple", "Strawberry", "Coconut", "Sweet Peach", "Aloe", "Watermelon", "Vanilla", "Mango"] },
];

const STAPLES = [
  ["Eco Style Olive Oil Gel (16 oz)", "Edge Control & Gels", 5.99, IMG.edge, ["dna_87th", "express_79th"]],
  ["Ebin 24 Hour Edge Tamer Extreme Hold (2.7 oz)", "Edge Control & Gels", 7.99, IMG.edge, ["dna_87th", "sistar_lafayette"]],
  ["Got2b Glued Blasting Freeze Spray (12 oz)", "Edge Control & Gels", 9.49, IMG.edge, ["dna_87th", "dna_halsted"]],
  ["SheaMoisture Curl Enhancing Smoothie (12 oz)", "Hair Care & Oils", 13.99, IMG.care, ["beauty_trends_wentworth", "sistar_lafayette"]],
  ["Wild Growth Hair Oil Original (4 oz)", "Hair Care & Oils", 9.49, IMG.care, ["dna_87th", "rose_79th"]],
  ["Design Essentials Chebe Shampoo (12 oz)", "Hair Care & Oils", 17.49, IMG.care, ["beauty_trends_wentworth", "sistar_lafayette"]],
  ["tgin Honey Miracle Hair Mask (12 oz)", "Hair Care & Oils", 17.99, IMG.care, ["beauty_trends_wentworth", "sistar_lafayette"]],
  ["Ghost Bond XL Waterproof Lace Glue (1.3 oz)", "Wig Glue & Lace Care", 16.99, IMG.lace, ["dna_87th", "sistar_lafayette"]],
  ["Ebin Wonder Lace Bond Melting Spray (8.45 oz)", "Wig Glue & Lace Care", 11.99, IMG.lace, ["dna_87th", "dna_halsted"]],
  ["Ebin Tinted Lace Spray - Med Dark Brown", "Wig Glue & Lace Care", 8.99, IMG.lace, ["dna_87th", "rose_79th"]],
  ["Sensationnel Cloud 9 13x6 Frontal Wig - Kiyari (1B)", "Wigs & Human Hair", 54.99, IMG.wig, ["dna_87th", "sistar_lafayette"]],
  ["Bobbi Boss Nu Locs Crochet Faux Locs (24 in - 1B)", "Braiding & Crochet Hair", 8.99, IMG.braid, ["sistar_lafayette", "dna_87th"]],
  ["HD Breathable Wig Caps 2-Pack (Dark Brown)", "Bonnets, Tools & Essentials", 2.99, IMG.acc, ["dna_87th", "sistar_lafayette"]],
  ["Style Factor 3-in-1 Edge Brush & Rat Tail Comb", "Bonnets, Tools & Essentials", 4.99, IMG.acc, ["dna_87th", "rose_79th"]],
  ["25mm Fluffy 3D Faux Mink Strip Lashes 3-Pack", "Bonnets, Tools & Essentials", 8.99, IMG.acc, ["dna_87th", "express_79th"]],
];
const IMG = {
  edge: "https://unsplash.com",
  care: "https://unsplash.com",
  braid: "https://unsplash.com",
  wig: "https://unsplash.com",
  lace: "https://unsplash.com",
  acc: "https://unsplash.com",
};

const CORE_PRODUCTS = [
  { id: "cb-001", name: "Diamond Edges Black Panther Strong Edge Control (4 oz)", category: "Edge Control & Gels", price: 9.99, image: IMG.edge, description: "24-hour extreme hold vegan edge pomade with Biotin. Non-flaking formula for sleek edges and twists.", sourcingStoreIds: ["dna_87th", "dna_halsted", "sistar_lafayette"] },
  { id: "cb-002", name: "African Pride Black Castor Miracle Hold & Cover Edges (2.25 oz)", category: "Edge Control & Gels", price: 6.49, image: IMG.edge, description: "Black castor and coconut oil edge gel that tames frizz and covers sparse edges with natural black tint.", sourcingStoreIds: ["dna_87th", "beauty_trends_wentworth", "express_79th"] },
  { id: "cb-003", name: "Ampro Shine 'n Jam Magic Fingers Edge Magic (4 oz)", category: "Edge Control & Gels", price: 8.49, image: IMG.edge, description: "Braider-formulated conditioning gel with silk proteins for clean parting and frizz-free box braids.", sourcingStoreIds: ["dna_87th", "sistar_lafayette", "rose_79th"] },
  { id: "cb-004", name: "Mielle Organics Rosemary Mint Scalp & Hair Oil (2 oz)", category: "Hair Care & Oils", price: 10.99, image: IMG.care, description: "Biotin-infused scalp and hair strengthening oil for protective styles, braids, and daily moisture.", sourcingStoreIds: ["dna_87th", "beauty_trends_wentworth", "sistar_lafayette"] },
  { id: "cb-005", name: "The Doux Mousse Def Texture Foam (7 oz)", category: "Hair Care & Oils", price: 13.99, image: IMG.care, description: "All-in-one curl definition and silk wrap styling foam that dries fast with zero crunch.", sourcingStoreIds: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"] },
  { id: "cb-006", name: "Outre X-Pression Pre-Stretched Braiding Hair 3X (52 in - 1B)", category: "Braiding & Crochet Hair", price: 7.49, image: IMG.braid, description: "3-bundle value pack of tangle-free pre-feathered Kanekalon braiding fiber. Hot-water set ready.", sourcingStoreIds: ["sistar_lafayette", "dna_87th", "rose_79th"] },
  { id: "cb-007", name: "Outre Melted Hairline HD Lace Front Wig - Martina (1B)", category: "Wigs & Human Hair", price: 46.99, image: IMG.wig, description: "Soft HD transparent 13x4 lace wig with pre-plucked hairline, baby hairs, and 400F heat-safe fibers.", sourcingStoreIds: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"] },
  { id: "cb-008", name: "Bold Hold Extreme Creme Lace Wig Adhesive (1.3 oz)", category: "Wig Glue & Lace Care", price: 19.99, image: IMG.lace, description: "Water-based waterproof lace adhesive engineered for oily skin and humidity resistance.", sourcingStoreIds: ["dna_87th", "sistar_lafayette"] },
  { id: "cb-009", name: "XL Double-Layered Reversible Satin Bonnet (Black/Gold)", category: "Bonnets, Tools & Essentials", price: 6.99, image: IMG.acc, description: "Wide-band non-slip jumbo satin bonnet sized for long box braids, faux locs, and silk presses.", sourcingStoreIds: ["dna_87th", "dna_halsted", "express_79th"] },
];

const TEMPLATES = [
  { base: "Outre X-Pression Pre-Stretched 3X Braids", cat: "Braiding & Crochet Hair", price: 7.49, img: IMG.braid, stores: ["sistar_lafayette", "dna_87th", "rose_79th"], lens: ["42 in", "52 in"], cols: ["1 Jet Black", "2 Dark Brown", "4 Med Brown", "27 Honey Blonde", "30 Auburn", "33 Dark Auburn", "350 Copper", "613 Blonde", "T1B/27 Ombre", "T1B/30 Ombre", "T1B/Burgundy"] },
  { base: "Sensationnel Ruwa Pre-Stretched 3X Braids", cat: "Braiding & Crochet Hair", price: 6.99, img: IMG.braid, stores: ["sistar_lafayette", "dna_halsted", "rose_79th"], lens: ["24 in", "30 in"], cols: ["1 Jet Black", "2 Dark Brown", "4 Med Brown", "27 Honey Blonde", "30 Auburn", "613 Blonde", "T1B/27", "T1B/30", "T1B/Bug"] },
  { base: "Freetress Synthetic Crochet Braid", cat: "Braiding & Crochet Hair", price: 7.99, img: IMG.braid, stores: ["sistar_lafayette", "dna_87th", "beauty_trends_wentworth"], lens: ["18 in Deep Twist", "20 in Bohemian", "22 in Water Wave", "24 in Goddess"], cols: ["1", "1B", "2", "4", "27", "30", "T1B/27", "T1B/30"] },
  { base: "Saga Brazilian 100% Remy Human Hair Bundle", cat: "Wigs & Human Hair", price: 69.99, img: IMG.wig, stores: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"], lens: ["14 in", "16 in", "18 in", "20 in", "22 in", "24 in", "26 in"], cols: ["Straight", "Body Wave", "Deep Wave", "Water Wave"] },
  { base: "Style Factor Edge Booster Pomade (3.4 oz)", cat: "Edge Control & Gels", price: 7.49, img: IMG.edge, stores: ["dna_87th", "dna_halsted", "sistar_lafayette"], lens: ["3.4 oz Jar"], cols: ["Pineapple", "Strawberry", "Coconut", "Sweet Peach", "Aloe", "Watermelon", "Vanilla", "Mango"] },
];

const STAPLES = [
  ["Eco Style Olive Oil Gel (16 oz)", "Edge Control const baseProducts = [
      { id: 1, name: "X-Pression Pre-Stretched Braiding Hair 52\"", category: "Braiding Hair", storePrice: 6.99, desc: "Flame-retardant synthetic fiber, tangle-free, hot water settable.", img: "https://unsplash.com" },
      { id: 2, name: "Ebin 24 Hour Edge Tamer Extra Mega Hold", category: "Edge Control & Gels", storePrice: 7.99, desc: "Extreme firm hold without flaking or white residue.", img: "https://unsplash.com" },
      { id: 3, name: "Eco Style Olive Oil Styling Gel 32oz", category: "Edge Control & Gels", storePrice: 5.49, desc: "Alcohol-free maximum hold gel infused with 100% pure olive oil.", img: "https://unsplash.com" },
      { id: 4, name: "Mielle Rosemary Mint Scalp & Hair Oil 2oz", category: "Hair Care & Oils", storePrice: 9.99, desc: "Biotin-infused nourishing oil for length retention and dry scalp.", img: "https://unsplash.com" },
      { id: 5, name: "HD Transparent Lace Frontal Wig 13x4 Body Wave", category: "Wigs & Bundles", storePrice: 89.99, desc: "100% virgin human hair, pre-plucked hairline, 180% density.", img: "https://unsplash.com" },
      { id: 6, name: "25mm 3D Mink Wispy Strip Lashes (5 Pack)", category: "Lashes & Cosmetics", storePrice: 8.99, desc: "Reusable lightweight cotton band dramatic volume lashes.", img: "https://unsplash.com" },
      { id: 7, name: "Satin Bonnet Double-Layered Reversible XL", category: "Nails & Accessories", storePrice: 4.99, desc: "Wide elastic band protects braids, locs, and silk presses overnight.", img: "https://unsplash.com" },
      { id: 8, name: "Got2b Glued Blasting Freeze Spray 12oz", category: "Wigs & Bundles", storePrice: 8.49, desc: "Wind-tunnel tested spiking and lace wig melt holding spray.", img: "https://unsplash.com" }
    ];

    const products = [];
    const shades = ["1B Off Black", "1 Jet Black", "2 Dark Brown", "4 Medium Brown", "27 Honey Blonde", "30 Auburn", "Burgundy 99J"];
    let skuCounter = 1;
    while (products.length < 300) {
      const template = baseProducts[(skuCounter - 1) % baseProducts.length];
      const shade = shades[(skuCounter - 1) % shades.length];
      products.push({
        id: skuCounter,
        name: `${template.name} - ${shade} (#${skuCounter})`,
        category: template.category,
        price: parseFloat(getCustomerPrice(template.storePrice + (skuCounter % 4))),
        desc: template.desc,
        img: template.img
      });
      skuCounter++;
    }

    let cart = [];

    function renderProducts() {
      const query = document.getElementById("search-input").value.toLowerCase();
      const cat = document.getElementById("category-filter").value;
      const grid = document.getElementById("product-grid");
      const filtered = products.filter(p =>
        (cat === "All" || p.category === cat) &&
        (p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query))
      );

      grid.innerHTML = filtered.slice(0, 60).map(p => `
        <div class="bg-white rounded-xl shadow-sm border p-3 flex flex-col justify-between">
          <div>
            <img src="${p.img}" alt="${p.name}" class="w-full h-36 object-cover rounded-lg mb-2" />
            <span class="text-[10px] uppercase font-bold text-amber-600">${p.category}</span>
            <h3 class="font-semibold text-sm leading-snug mt-1">${p.name}</h3>
            <p class="text-xs text-gray-500 mt-1 line-clamp-2">${p.desc}</p>
          </div>
          <div class="mt-3 flex items-center justify-between">
            <span class="font-bold text-base">$${p.price.toFixed(2)}</span>
            <button onclick="addToCart(${p.id})" class="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-amber-500 hover:text-gray-900 font-semibold">
              + Add
            </button>
          </div>
        </div>
      `).join("");
    }

    function addToCart(id) {
      const item = products.find(p => p.id === id);
      cart.push(item);
      updateCartUI();
    }
function buildFull300Catalog() {
  const list = [...CORE_PRODUCTS];
  let n = list.length + 1;

  for (const t of TEMPLATES) {
    for (const len of t.lens) {
      for (const col of t.cols) {
        if (list.length >= 300) break;
        const id = String(n).padStart(3, "0");
        list.push({
          id: `cb-${id}`,
          name: `${t.base} (${len} - ${col})`,
          category: t.cat,
          price: t.price,
          image: t.img,
          description: `${t.base} in ${len}, shade ${col}. Sourced locally in Chicago with live video/photo replacement protection.`,
          sourcingStoreIds: t.stores,
        });
        n++;
      }
    }
  }

  let i = 0;
  while (list.length < 300) {
    const [title, cat, price, img, stores] = STAPLES[i % STAPLES.length];
    const batch = Math.floor(i / STAPLES.length) + 1;
    const label = batch > 1 ? `${title} — Bundle #${batch}` : title;
    const id = String(n).padStart(3, "0");
    list.push({
      id: `cb-${id}`,
      name: label,
      category: cat,
      price: batch > 1 ? Number((price * batch * 0.95).toFixed(2)) : price,
      image: img,
      description: `${label}. Local Chicago beauty supply staple with driver live video/photo check.`,
      sourcingStoreIds: stores,
    });
    n++;
    i++;
  }
  return list;
}

export const STORE_CATALOG = buildFull300Catalog();

export function getSourcingStoresForProduct(productId) {
  const product = STORE_CATALOG.find((item) => item.id === productId);
  if (!product) return STORES.slice(0, 2);
  return STORES.filter((store) => product.sourcingStoreIds.includes(store.id));
}

const HISTORY_KEY = "cb_beauty_search_history";
const CUSTOM_KEY = "cb_beauty_custom_items";
const BEAUTY_TERMS = [
  "hair", "wig", "lace", "braid", "edge", "gel", "oil", "shampoo", "conditioner",
  "bonnet", "lash", "nail", "acrylic", "glue", "tint", "loc", "twist", "crochet",
  "bundle", "closure", "frontal", "weave", "mousse", "spray", "comb", "brush",
  "cap", "scarf", "durag", "clip", "relaxer", "dye", "color", "serum", "butter",
  "cream", "mask", "leave-in", "moisturizer", "pomade", "wax", "rollers", "lip",
  "gloss", "brow", "makeup", "skin", "soap", "cuticle", "monomer"
];

export function isBeautySupplyItem(q) {
  const text = q.toLowerCase().trim();
  return text.length > 0 && BEAUTY_TERMS.some((w) => text.includes(w));
}

export function getSearchHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; }
}

export function saveSearchTerm(term) {
  const clean = term.trim();
  if (!isBeautySupplyItem(clean)) return getSearchHistory();
  const next = [clean, ...getSearchHistory().filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  return next;
}

export function getCustomCatalogItems() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || []; } catch { return []; }
}

export function createCustomSourcedProduct(name, category, notes = "") {
  if (!isBeautySupplyItem(name)) return null;
  const current = getCustomCatalogItems();
  const item = {
    id: `cb-custom-${Date.now()}`,
    name: `${name.trim()} (Custom Beauty Request)`,
    category,
    price: 14.99,
    image: IMG.braid,
    description: notes.trim() || "On-demand beauty supply request sourced locally in Chicago with live video/photo approval.",
    sourcingStoreIds: ["dna_87th", "sistar_lafayette", "beauty_trends_wentworth"],
  };
  localStorage.setItem(CUSTOM_KEY, JSON.stringify([item, ...current]));
  return item;
}
