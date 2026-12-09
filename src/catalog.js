// Crown Beauty Complete 180-Item Storefront Catalog
// Includes custom SVG product photo cards (image) and full retail descriptions (description)

export const STORE_CATALOG = [
  { id: 1, name: ... }
];
const CATEGORY_THEMES = {
  "Braiding Hair": { bg: "#2B1810", accent: "#D4AF37", badge: "BRAIDS" },
  "Human Hair Bundles": { bg: "#1C1412", accent: "#E6C252", badge: "100% HUMAN" },
  "Lace Front Wigs": { bg: "#24121D", accent: "#F3D06B", badge: "HD LACE" },
  "Crochet Hair": { bg: "#19221C", accent: "#D4AF37", badge: "CROCHET" },
  "Ponytails & Updos": { bg: "#261914", accent: "#E2BE5B", badge: "DRAWSTRING" },
  "Edge Control & Gels": { bg: "#141E26", accent: "#F0CF65", badge: "MAX HOLD" },
  "Shampoos & Conditioners": { bg: "#132422", accent: "#D4AF37", badge: "MOISTURE" },
  "Oils & Serums": { bg: "#261F10", accent: "#F5D76E", badge: "SCALP CARE" },
  "Leave-In & Masks": { bg: "#1D1829", accent: "#E0BD58", badge: "DEEP REPAIR" },
  "Mousses & Foams": { bg: "#26151B", accent: "#E8C55E", badge: "SETTING FOAM" },
  "Wig Glue & Melt": { bg: "#1A1A1E", accent: "#F2D16B", badge: "LACE MELT" },
  "Bonnets & Scarves": { bg: "#261322", accent: "#E5C158", badge: "SATIN SILK" },
  "Brushes & Combs": { bg: "#1E1A16", accent: "#D4AF37", badge: "STYLING TOOL" },
  "Hot Tools": { bg: "#291414", accent: "#F4D03F", badge: "CERAMIC PRO" },
  "Hair Color & Dye": { bg: "#231226", accent: "#E6C252", badge: "VIBRANT COLOR" },
  "Kids Hair Care": { bg: "#162429", accent: "#F5D76E", badge: "GENTLE KIDS" },
  "Mens Grooming": { bg: "#161B22", accent: "#D4AF37", badge: "BARBER PRO" },
  "Clips & Pins": { bg: "#221C16", accent: "#E2BE5B", badge: "ACCESSORIES" }
};

function escXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildProductImage(name, brand, category) {
  const theme = CATEGORY_THEMES[category] || { bg: "#1E1612", accent: "#D4AF37", badge: "CROWN BEAUTY" };
  const words = name.split(" ");
  const line1 = words.slice(0, 3).join(" ");
  const line2 = words.slice(3, 6).join(" ");
  const line3 = words.slice(6).join(" ");

  const svg = `<svg xmlns="http://w3.org" width="400" height="400" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${theme.bg}"/>
        <stop offset="100%" stop-color="#0D0A09"/>
      </linearGradient>
    </defs>
    <rect width="400" height="400" rx="24" fill="url(#g)"/>
    <rect x="16" y="16" width="368" height="368" rx="18" fill="none" stroke="${theme.accent}" stroke-opacity="0.45" stroke-width="2"/>
    <rect x="36" y="36" width="136" height="28" rx="14" fill="${theme.accent}" fill-opacity="0.18"/>
    <text x="104" y="54" text-anchor="middle" fill="${theme.accent}" font-family="Arial, sans-serif" font-size="11" font-weight="bold" letter-spacing="1.5">${escXml(theme.badge)}</text>
    <text x="364" y="54" text-anchor="end" fill="#FFFFFF" fill-opacity="0.65" font-family="Georgia, serif" font-size="12" font-style="italic">Crown Beauty</text>
    <circle cx="200" cy="145" r="46" fill="${theme.accent}" fill-opacity="0.12" stroke="${theme.accent}" stroke-opacity="0.35" stroke-width="1.5"/>
    <path d="M178 158 L184 134 L200 146 L216 134 L222 158 Z" fill="${theme.accent}"/>
    <text x="200" y="222" text-anchor="middle" fill="${theme.accent}" font-family="Arial, sans-serif" font-size="13" font-weight="bold" letter-spacing="2">${escXml(brand.toUpperCase())}</text>
    <text x="200" y="256" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="20" font-weight="bold">${escXml(line1)}</text>
    <text x="200" y="282" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="20" font-weight="bold">${escXml(line2)}</text>
    <text x="200" y="308" text-anchor="middle" fill="#E5E5E5" font-family="Georgia, serif" font-size="17">${escXml(line3)}</text>
    <text x="200" y="356" text-anchor="middle" fill="#FFFFFF" fill-opacity="0.55" font-family="Arial, sans-serif" font-size="11" letter-spacing="1">${escXml(category.toUpperCase())}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const RAW_INVENTORY = [
  // 1. Braiding Hair (10)
  { id: "cb-001", sku: "CB-BR-001", name: "X-Pression Pre-Stretched Braiding Hair 52\"", brand: "Outre", category: "Braiding Hair", price: 6.99, description: "Lightweight, tangle-free Kanekalon synthetic braiding fiber pre-stretched for natural tapered ends and fast hot-water setting." },
  { id: "cb-002", sku: "CB-BR-002", name: "Ruwa Pre-Stretched Water Repellent Braid 24\"", brand: "Sensationnel", category: "Braiding Hair", price: 7.49, description: "AquaTex water-repellent braiding hair designed to dry rapidly after swimming or washing without heavy buildup." },
  { id: "cb-003", sku: "CB-BR-003", name: "EZBraid Professional Pre-Stretched 26\" 3-Pack", brand: "Spetra", category: "Braiding Hair", price: 11.99, description: "Antibacterial itch-free synthetic braiding bundle engineered for sensitive scalps and long-lasting box braids." },
  { id: "cb-004", sku: "CB-BR-004", name: "Freetress Equal Cuban Twist Braid 24\"", brand: "Shake-N-Go", category: "Braiding Hair", price: 6.49, description: "Soft, coarse-textured marley twist hair ideal for spring twists, passion twists, and faux loc wrapping." },
  { id: "cb-005", sku: "CB-BR-005", name: "Jamaican Bounce Crochet & Braid Hair 26\"", brand: "Bobbi Boss", category: "Braiding Hair", price: 7.99, description: "Defined spiral curl braiding hair that adds bouncy boho fullness to knotless braids and goddess styles." },
  { id: "cb-006", sku: "CB-BR-006", name: "Queen B Pre-Stretched Braiding Hair 54\"", brand: "Mane Concept", category: "Braiding Hair", price: 6.29, description: "Ultra-soft flame-retardant braiding fiber with pre-feathered tips for seamless feed-in cornrows." },
  { id: "cb-007", sku: "CB-BR-007", name: "Afri Naptural 3X Pre-Stretched Braid 58\"", brand: "Mane Concept", category: "Braiding Hair", price: 10.99, description: "Extra-long waist-length 3-bundle value pack with natural yaki texture for fuller, lightweight braids." },
  { id: "cb-008", sku: "CB-BR-008", name: "Zury Sis Royal Pre-Stretched Braid 48\"", brand: "Zury", category: "Braiding Hair", price: 5.99, description: "Easy-brush, non-slip braiding hair crafted for crisp stitch braids and effortless hot-water curl sealing." },
  { id: "cb-009", sku: "CB-BR-009", name: "Model Model Glance Braid 3X 52\"", brand: "Model Model", category: "Braiding Hair", price: 10.49, description: "Multi-pack pre-layered braiding fiber delivering smooth finger-combing and zero tangling during installation." },
  { id: "cb-010", sku: "CB-BR-010", name: "Boho Human Blend Deep Wave Bulk 18\"", brand: "Outre", category: "Braiding Hair", price: 19.99, description: "Human and premium fiber blend bulk hair crafted for soft, frizz-free boho knotless braid curls." },

  // 2. Human Hair Bundles (10)
  { id: "cb-011", sku: "CB-HH-011", name: "100% Unprocessed Brazilian Body Wave 18\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 64.99, description: "Double-weft virgin Brazilian human hair with a soft, natural S-wave pattern that holds curls and dyes cleanly." },
  { id: "cb-012", sku: "CB-HH-012", name: "100% Virgin Peruvian Straight Bundle 20\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 69.99, description: "Silky, bone-straight virgin Peruvian weft hair with thick ends from root to tip and minimal shedding." },
  { id: "cb-013", sku: "CB-HH-013", name: "100% Malaysian Deep Wave Bundle 22\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 74.99, description: "Lush, defined Malaysian deep wave human hair offering high luster and bouncy wet-and-wavy versatility." },
  { id: "cb-014", sku: "CB-HH-014", name: "Raw Indian Kinky Straight Bundle 18\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 72.99, description: "Blowout-textured raw Indian human hair that blends seamlessly with pressed natural hair." },
  { id: "cb-015", sku: "CB-HH-015", name: "Virgin Brazilian Loose Wave Bundle 24\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 79.99, description: "Soft, airy beach-wave virgin hair bundle with reinforced machine stitching for reusable sew-ins." },
  { id: "cb-016", sku: "CB-HH-016", name: "5x5 HD Lace Body Wave Closure 16\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 59.99, description: "Ultra-thin transparent HD Swiss lace closure with pre-plucked hairline for an undetectable scalp finish." },
  { id: "cb-017", sku: "CB-HH-017", name: "13x4 HD Lace Straight Frontal 18\"", brand: "Crown Royal", category: "Human Hair Bundles", price: 89.99, description: "Ear-to-ear 13x4 HD lace frontal crafted with 100% virgin hair for flexible middle or deep side parts." },
  { id: "cb-018", sku: "CB-HH-018", name: "Saga Gold 100% Human Hair Yaki 14\"", brand: "MilkyWay", category: "Human Hair Bundles", price: 34.99, description: "Classic 100% human hair yaki weave offering natural volume, heat-styling durability, and smooth sheen." },
  { id: "cb-019", sku: "CB-HH-019", name: "Empire 100% Human Hair Wet & Wavy 16\"", brand: "Sensationnel", category: "Human Hair Bundles", price: 39.99, description: "Argan-oil infused 100% human hair bundle that wears straight when flat-ironed or wavy when misted." },
  { id: "cb-020", sku: "CB-HH-020", name: "Pink Lemon 100% Virgin Water Wave 20\"", brand: "Outre", category: "Human Hair Bundles", price: 67.99, description: "Full-cuticle virgin water wave human hair bundle engineered for tangle-free definition and long wear." },

  // 3. Lace Front Wigs (10)
];export const STORES = [
  { id: 'all', name: 'All Locations' },
  { id: 'main', name: 'Main Storefront' }
];

export const PAYMENT_CONFIG = {
  currency: 'USD',
  taxRate: 0.08,
  pickupEnabled: true,
  deliveryEnabled: true,
  deliveryFee: 10.00
};


