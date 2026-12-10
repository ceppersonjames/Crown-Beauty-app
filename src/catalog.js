export const PAYMENT_CONFIG = {
  currency: "USD",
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

function makeBadgeArt(label, bgHex, accentHex) {
  const svg = `<svg xmlns="http://w3.org" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="${bgHex}"/><circle cx="200" cy="105" r="54" fill="${accentHex}" opacity="0.22"/><text x="200" y="112" font-family="sans-serif" font-size="18" font-weight="bold" fill="#2D263B" text-anchor="middle">${label}</text><text x="200" y="195" font-family="sans-serif" font-size="12" fill="#B76E79" text-anchor="middle">CROWN BEAUTY VERIFIED</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CATEGORY_ART = {
  "Edge Control & Gels": makeBadgeArt("EDGE CONTROL & GELS", "#EDE7FA", "#7C83FD"),
  "Braiding & Crochet Hair": makeBadgeArt("BRAIDING & CROCHET", "#F9ECEE", "#B76E79"),
  "Wigs & Human Hair": makeBadgeArt("WIGS & BUNDLES", "#EAE8FF", "#5A62E0"),
  "Hair Care & Oils": makeBadgeArt("HAIR CARE & OILS", "#F3E8FF", "#9333EA"),
  "Wig Glue & Lace Care": makeBadgeArt("LACE GLUE & TINTS", "#FCE7F3", "#B76E79"),
  "Bonnets, Tools & Essentials": makeBadgeArt("BONNETS & TOOLS", "#EEF2FF", "#7C83FD"),
};
