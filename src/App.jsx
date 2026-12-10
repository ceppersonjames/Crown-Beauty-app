import React, { useState, useMemo, useEffect } from "react";
import {
  PAYMENT_CONFIG,
  STORE_CATALOG,
  CATEGORY_LIST,
  getClosestStores,
  isBeautySupplyItem,
  getSearchHistory,
  saveSearchTerm,
  getCustomCatalogItems,
  createCustomSourcedProduct,
} from "./catalog";

const ITEMS_PER_PAGE = 20;
const SHOPPER_PHONE = "312-555-0199";
const ORDER_STAGES = [
  "Order Received",
  "En Route to Store",
  "In-Store Shopping",
  "Checking Out",
  "En Route to Delivery",
  "Delivered",
];

function CrownLogo() {
  return (
    <svg width="42" height="42" viewBox="0 0 100 100" fill="none">
      <rect width="100" height="100" rx="24" fill="#EDE7FA" />
      <path d="M22 68 L28 36 L42 50 L50 28 L58 50 L72 36 L78 68 Z" fill="#B76E79" stroke="#7C83FD" strokeWidth="4" strokeLinejoin="round" />
      <rect x="24" y="73" width="52" height="7" rx="3.5" fill="#7C83FD" />
      <circle cx="50" cy="22" r="4" fill="#7C83FD" />
    </svg>
  );
}

function ThankYouKissBanner({ orderId }) {
  return (
    <div style={{ background: "linear-gradient(135deg, #EDE7FA 0%, #F9ECEE 100%)", border: "2px solid #B76E79", borderRadius: 16, padding: 16, marginBottom: 16, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
      <svg width="86" height="86" viewBox="0 0 120 120" fill="none" style={{ flexShrink: 0 }}>
        <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#B76E79" strokeWidth="3" />
        {/* Afro Puff & Hair */}
        <circle cx="60" cy="30" r="20" fill="#1F1826" />
        <path d="M35 58 C35 36, 85 36, 85 58 C85 78, 35 78, 35 58 Z" fill="#1F1826" />
        {/* Face */}
        <ellipse cx="60" cy="62" rx="18" ry="22" fill="#6F4432" />
        {/* Eyes & Lashes */}
        <path d="M49 56 Q53 52 57 56" stroke="#1F1826" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M63 56 Q67 52 71 56" stroke="#1F1826" strokeWidth="2.5" strokeLinecap="round" />
        {/* Rose Gold Kissing Lips */}
        <ellipse cx="60" cy="72" rx="4.5" ry="3.5" fill="#B76E79" />
        {/* Raised Hand Blowing Kiss */}
        <ellipse cx="75" cy="76" rx="7" ry="5" fill="#6F4432" transform="rotate(-20 75 76)" />
        {/* Floating Hearts / Kisses */}
        <path d="M90 54 C90 50, 96 50, 96 54 C96 58, 90 62, 90 62 C90 62, 84 58, 84 54 C84 50, 90 50, 90 54 Z" fill="#B76E79" />
        <path d="M102 40 C102 37, 106 37, 106 40 C106 43, 102 46, 102 46 C102 46, 98 43, 98 40 C98 37, 102 37, 102 40 Z" fill="#7C83FD" />
      </svg>
      <div style={{ flex: 1 }}>
        <span style={{ fontSize: 11, fontWeight: 800, color: "#7C83FD", textTransform: "uppercase" }}>Order #{orderId} Confirmed</span>
        <h3 style={{ fontSize: 19, color: "#B76E79", margin: "2px 0 4px" }}>Thank You for Your Order, Queen! 💋</h3>
        <p style={{ fontSize: 13, color: "#2D263B" }}>
          Your Crown Beauty shopper is preparing your glam delivery. Follow your live status updates below or edit your bag while we shop!
        </p>
      </div>
    </div>
  );
}

function getShadeHex(name) {
  const n = name.toLowerCase();
  if (n.includes("613") || n.includes("platinum")) return "#F3E5AB";
  if (n.includes("27") || n.includes("honey") || n.includes("chestnut")) return "#C68B59";
  if (n.includes("30") || n.includes("auburn") || n.includes("cinnamon")) return "#7B3F00";
  if (n.includes("350") || n.includes("copper")) return "#B84A27";
  if (n.includes("burgundy") || n.includes("wine") || n.includes("mahogany")) return "#5E1928";
  if (n.includes("dark brown") || n.includes("2 ")) return "#3B2314";
  if (n.includes("medium brown") || n.includes("4 ")) return "#5C3A21";
  return "#1D1924";
}

function ProductPicture({ item, compact = false }) {
  const h = compact ? 54 : 138;
  const cat = item.category;
  const tone = getShadeHex(item.name);
  const isRoseBg = cat.includes("Braid") || cat.includes("Glue") || cat.includes("Color");
  return (
    <svg width="100%" height={h} viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" style={{ display: "block", borderRadius: compact ? 8 : 0 }}>
      <rect width="400" height="220" fill={isRoseBg ? "#F9ECEE" : "#EDE7FA"} />
      {cat === "Edge Control, Gels & Pomades" && (
        <g><rect x="150" y="42" width="100" height="24" rx="6" fill="#B76E79" /><rect x="145" y="66" width="110" height="80" rx="14" fill="#7C83FD" /><circle cx="200" cy="106" r="22" fill="#FFFFFF" opacity="0.92" /></g>
      )}
      {cat === "Braiding & Crochet Hair" && (
        <g><path d="M170 32 C155 78, 185 115, 170 162 M200 32 C185 78, 215 115, 200 162 M230 32 C215 78, 245 115, 230 162" stroke={tone} strokeWidth="12" strokeLinecap="round" fill="none" /><rect x="160" y="58" width="80" height="18" rx="5" fill="#B76E79" /></g>
      )}
      {cat === "Wigs & Human Hair" && (
        <g><path d="M140 155 C140 58, 260 58, 260 155" stroke={tone} strokeWidth="25" strokeLinecap="round" fill="none" /><path d="M162 92 Q200 68 238 92" stroke="#B76E79" strokeWidth="5" strokeDasharray="6,4" fill="none" /></g>
      )}
      {(cat === "Hair Color, Gloss & Henna" || cat === "Relaxers & Texturizers") && (
        <g><rect x="155" y="38" width="90" height="116" rx="10" fill="#B76E79" /><rect x="168" y="58" width="64" height="54" rx="6" fill="#FFFFFF" opacity="0.94" /><circle cx="200" cy="85" r="16" fill={tone} /></g>
      )}
      {(cat === "Shampoos, Conditioners & Moisturizers" || cat === "Hair Care & Oils") && (
        <g><rect x="184" y="32" width="32" height="26" rx="6" fill="#B76E79" /><rect x="168" y="58" width="64" height="96" rx="16" fill="#7C83FD" /><path d="M200 84 C214 102, 214 122, 200 130 C186 122, 186 102, 200 84 Z" fill="#FFFFFF" /></g>
      )}
      {cat === "Wig Glue & Lace Care" && (
        <g><polygon points="180,40 220,40 214,64 186,64" fill="#B76E79" /><rect x="172" y="64" width="56" height="90" rx="10" fill="#5A62E0" /><rect x="182" y="86" width="36" height="40" rx="5" fill="#FFFFFF" opacity="0.92" /></g>
      )}
      {cat === "Bonnets, Tools & Essentials" && (
        <g><ellipse cx="200" cy="96" rx="60" ry="45" fill="#7C83FD" /><rect x="142" y="124" width="116" height="18" rx="9" fill="#B76E79" /></g>
      )}
      {!compact && <text x="200" y="196" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#2D263B" textAnchor="middle">{item.id.toUpperCase()} • {cat.toUpperCase()}</text>}
    </svg>
  );
}export default function App() {
  const [page, setPage] = useState("home"); // "home" | "category" | "cart" | "tracker"
  const [activeCategory, setActiveCategory] = useState(CATEGORY_LIST[0]);
  const [currentPageNum, setCurrentPageNum] = useState(1);
  const [userCoords, setUserCoords] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [customCat, setCustomCat] = useState(CATEGORY_LIST[0]);
  const [customNotes, setCustomNotes] = useState("");
  const [history, setHistory] = useState(() => getSearchHistory());
  const [customItems, setCustomItems] = useState(() => getCustomCatalogItems());
  const [cart, setCart] = useState([]);

  // Checkout, Delivery, Tip, Policy & Email Receipt State
  const [deliveryAddress, setDeliveryAddress] = useState("8700 S King Dr, Chicago, IL 60619");
  const [handoffMethod, setHandoffMethod] = useState("hand_direct"); // "hand_direct" | "designated_area"
  const [dropoffSpotNote, setDropoffSpotNote] = useState("");
  const [dropoffPhoto, setDropoffPhoto] = useState(null);
  const [isGift, setIsGift] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [cosmetologistLicense, setCosmetologistLicense] = useState("");
  const [isMonthlyMember, setIsMonthlyMember] = useState(false);
  const [driverTipPercent, setDriverTipPercent] = useState(15);
  const [posMethod, setPosMethod] = useState("cashapp");
  const [paymentSenderInfo, setPaymentSenderInfo] = useState("");
  const [replacementRule, setReplacementRule] = useState("live_video");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [agreedNoRefundPolicy, setAgreedNoRefundPolicy] = useState(false);

  // Live Order Tracking & Real-Time Editing State
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("CB-8492");
  const [stageIndex, setStageIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState([
    { sender: "shopper", text: "Hi Queen! I'm assigned to your Crown Beauty order. Call or message me anytime while I shop!" },
  ]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => { setCurrentPageNum(1); }, [activeCategory, searchQuery, page]);

  const canEditLiveOrder = !orderPlaced || stageIndex <= 2; // Editable until "Checking Out" (stage 3)

  const openCategoryPage = (categoryName) => {
    setActiveCategory(categoryName);
    setSearchQuery("");
    setPage("category");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sendChatMessage = (senderRole) => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [...prev, { sender: senderRole, text: chatInput.trim() }]);
    setChatInput("");
  };

  const detectLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
  };

  const nearestStores = useMemo(() => getClosestStores(userCoords?.lat, userCoords?.lng, 3), [userCoords]);
  const primaryHub = nearestStores[0];
  const catalog = useMemo(() => [...customItems, ...STORE_CATALOG], [customItems]);

  const displayedItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (q) return catalog.filter((item) => item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q));
    return catalog.filter((item) => item.category === activeCategory);
  }, [catalog, activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(displayedItems.length / ITEMS_PER_PAGE));
  const paginatedItems = useMemo(() => {
    const start = (currentPageNum - 1) * ITEMS_PER_PAGE;
    return displayedItems.slice(start, start + ITEMS_PER_PAGE);
  }, [displayedItems, currentPageNum]);

  const addToCart = (product) => {
    if (!canEditLiveOrder) return;
    setCart((prev) => {
      const found = prev.find((x) => x.id === product.id);
      if (found) return prev.map((x) => (x.id === product.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    if (!canEditLiveOrder) return;
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item)).filter((item) => item.qty > 0));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (isBeautySupplyItem(searchQuery)) setHistory(saveSearchTerm(searchQuery));
    setPage("category");
  };

  const handleCreateCustom = () => {
    if (!isBeautySupplyItem(searchQuery) || !canEditLiveOrder) return;
    setHistory(saveSearchTerm(searchQuery));
    const created = createCustomSourcedProduct(searchQuery, customCat, customNotes);
    if (!created) return;
    setCustomItems(getCustomCatalogItems());
    addToCart(created);
    setSearchQuery("");
    setCustomNotes("");
    setPage("cart");
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const rawSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const hasProDiscount = cosmetologistLicense.trim().length >= 5;
  const proDiscountAmount = hasProDiscount ? Number((rawSubtotal * PAYMENT_CONFIG.cosmetologistDiscountRate).toFixed(2)) : 0;
  const discountedSubtotal = Math.max(0, rawSubtotal - proDiscountAmount);
  const memberCharge = isMonthlyMember ? PAYMENT_CONFIG.monthlyMembershipFee : 0;
  const serviceFee = discountedSubtotal === 0 ? 0 : isMonthlyMember ? PAYMENT_CONFIG.memberServiceFee : discountedSubtotal <= 10 ? PAYMENT_CONFIG.smallOrderIndependentFee : PAYMENT_CONFIG.standardServiceFee;
  const deliveryFee = discountedSubtotal === 0 ? 0 : (isMonthlyMember && discountedSubtotal >= 15) || (!isMonthlyMember && discountedSubtotal >= 35) ? 0 : PAYMENT_CONFIG.deliveryFee;
  const tipAmount = Number(((discountedSubtotal * driverTipPercent) / 100).toFixed(2));
  const grandTotal = discountedSubtotal + memberCharge + serviceFee + deliveryFee + tipAmount;
  const activeWallet = PAYMENT_CONFIG.posMethods.find((m) => m.id === posMethod);
  const handlePlaceOrder = () => {
    setOrderId(`CB-${Math.floor(1000 + Math.random() * 9000)}`);
    setOrderPlaced(true);
    setStageIndex(0);
    setPage("tracker");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const receiptMailto = `mailto:${encodeURIComponent(customerEmail || "customer@example.com")}?subject=${encodeURIComponent(`Crown Beauty Digital Receipt — Order #${orderId}`)}&body=${encodeURIComponent(
    `Thank you for your Crown Beauty order (#${orderId})!\n\nItems:\n${cart.map((i) => `- ${i.name} x${i.qty}: $${(i.price * i.qty).toFixed(2)}`).join("\n")}\n\nTotal Paid (${activeWallet?.name}): $${grandTotal.toFixed(2)}\nDelivery Address: ${deliveryAddress}\nHandoff: ${handoffMethod === "hand_direct" ? "Hand Directly to Customer" : `Leave at Designated Area (${dropoffSpotNote || "Front Door"})`}\n\nPolicy: All sales are final. Strict no-refund and no-chargeback policy applies.`
  )}`;

  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: "14px 14px 60px" }}>
      <header style={{ background: "#FFFFFF", borderRadius: 16, padding: 14, marginBottom: 14, border: "1px solid #EDE7FA", boxShadow: "0 4px 14px rgba(124,131,253,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <div onClick={() => { setSearchQuery(""); setPage("home"); }} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <CrownLogo />
            <div>
              <h1 style={{ fontSize: 20, fontWeight: 800, color: "#B76E79", lineHeight: 1.1 }}>Crown Beauty</h1>
              <span style={{ fontSize: 11, color: "#6B627D" }}>600+ Items • Chicago Delivery</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button onClick={() => setPage("tracker")} style={{ padding: "8px 10px", borderRadius: 10, border: "1px solid #B76E79", background: page === "tracker" ? "#B76E79" : "#F9ECEE", color: page === "tracker" ? "#FFFFFF" : "#B76E79", fontWeight: 700, fontSize: 12 }}>
              {orderPlaced ? "Live Order" : "Shopper"}
            </button>
            <button onClick={() => setPage("cart")} style={{ padding: "9px 14px", borderRadius: 12, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <span>🛒 Cart</span>
              <span style={{ background: "#B76E79", color: "#FFFFFF", borderRadius: 999, padding: "1px 7px", fontSize: 12 }}>{totalItems}</span>
            </button>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 8, marginTop: 12 }}>
          <select
            value={page === "category" && !searchQuery ? activeCategory : ""}
            onChange={(e) => (e.target.value === "HOME" ? (setSearchQuery(""), setPage("home")) : e.target.value && openCategoryPage(e.target.value))}
            style={{ width: "100%", padding: "11px 12px", borderRadius: 10, border: "1px solid #7C83FD", background: "#EDE7FA", color: "#2D263B", fontWeight: 700, fontSize: 14 }}
          >
            <option value="">Browse Departments (All 9 Categories — 600 Items)</option>
            <option value="HOME">← All Departments Overview</option>
            {CATEGORY_LIST.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>

          <form onSubmit={handleSearch} style={{ display: "flex", gap: 8 }}>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search 600 items (hair color, relaxers, braiding hair, wigs, pomades)..." style={{ flex: 1, padding: "11px 12px", borderRadius: 10, border: "1px solid #D8CCF5", background: "#F6F3FC", fontSize: 14 }} />
            <button type="submit" style={{ padding: "11px 16px", borderRadius: 10, border: "none", background: "#B76E79", color: "#FFFFFF", fontWeight: 600 }}>Search</button>
          </form>
        </div>
      </header>

      {page === "home" && (
        <>
          <section style={{ background: "linear-gradient(135deg, #EDE7FA 0%, #F9ECEE 100%)", borderRadius: 16, padding: 18, marginBottom: 16, border: "1px solid #D8CCF5" }}>
            <h2 style={{ fontSize: 18, color: "#2D263B", marginBottom: 4 }}>Welcome to Crown Beauty — Chicago&apos;s On-Demand Beauty Supply</h2>
            <p style={{ fontSize: 13, color: "#6B627D", marginBottom: 10 }}>
              Select any department to browse <strong>600 beauty supply essentials</strong> (20 items per page) with <strong>live order tracking, real-time cart editing while shopping, and two-way video/voice calls</strong>. Licensed cosmetologists save <strong>12%</strong>!
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, fontSize: 12 }}>
              <span style={{ color: "#5A62E0", fontWeight: 600 }}>Closest Hub: {primaryHub?.name}</span>
              <button type="button" onClick={detectLocation} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 600 }}>
                {userCoords ? "GPS Active" : "Use My GPS Location"}
              </button>
            </div>
          </section>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {CATEGORY_LIST.map((cat) => {
              const sampleItem = catalog.find((x) => x.category === cat) || catalog[0];
              const count = catalog.filter((x) => x.category === cat).length;
              return (
                <div key={cat} onClick={() => openCategoryPage(cat)} style={{ background: "#FFFFFF", borderRadius: 16, overflow: "hidden", border: "1px solid #EDE7FA", cursor: "pointer" }}>
                  <ProductPicture item={sampleItem} />
                  <div style={{ padding: 14 }}>
                    <h4 style={{ fontSize: 15, color: "#2D263B", marginBottom: 4 }}>{cat}</h4>
                    <span style={{ fontSize: 12, color: "#B76E79", fontWeight: 700 }}>View All {count} Items →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {page === "category" && (
        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            <div>
              <h2 style={{ fontSize: 19, color: "#B76E79" }}>{searchQuery.trim() ? `Search: "${searchQuery}"` : activeCategory}</h2>
              <p style={{ fontSize: 12, color: "#6B627D" }}>Page {currentPageNum} of {totalPages} • {canEditLiveOrder ? "Live Order Editing Open" : "Order Locked (Checking Out)"}</p>
            </div>
            <button onClick={() => { setSearchQuery(""); setPage("home"); }} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #D8CCF5", background: "#FFFFFF", fontSize: 12, fontWeight: 600 }}>← All Departments</button>
          </div>

          {searchQuery.trim() && displayedItems.length === 0 && (
            <div style={{ background: "#FFFFFF", border: "2px dashed #B76E79", borderRadius: 14, padding: 14, marginBottom: 16 }}>
              {isBeautySupplyItem(searchQuery) ? (
                <>
                  <h3 style={{ color: "#B76E79", marginBottom: 6 }}>Add Custom Beauty Item: &ldquo;{searchQuery}&rdquo;</h3>
                  <select value={customCat} onChange={(e) => setCustomCat(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }}>
                    {CATEGORY_LIST.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input type="text" value={customNotes} onChange={(e) => setCustomNotes(e.target.value)} placeholder="Shade code, inches, brand..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }} />
                  <button type="button" onClick={handleCreateCustom} style={{ padding: "10px 14px", borderRadius: 10, border: "none", background: "#B76E79", color: "#FFFFFF", fontWeight: 700 }}>+ Add to Catalog &amp; Cart ($14.99 Est.)</button>
                </>
              ) : (
                <p style={{ color: "#B76E79", fontSize: 13 }}><strong>Beauty Supply Items Only:</strong> Include a beauty term (e.g., <em>hair, wig, lace, braid, color, relaxer, pomade, lash</em>).</p>
              )}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {paginatedItems.map((item) => (
              <article key={item.id} style={{ background: "#FFFFFF", borderRadius: 16, overflow: "hidden", border: "1px solid #EDE7FA", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <a href={item.productUrl} target="_blank" rel="noreferrer"><ProductPicture item={item} /></a>
                  <div style={{ padding: 12 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#7C83FD", textTransform: "uppercase" }}>{item.category}</span>
                    <h3 style={{ fontSize: 14, margin: "4px 0" }}><a href={item.productUrl} target="_blank" rel="noreferrer" style={{ color: "#2D263B", textDecoration: "none" }}>{item.name} ↗</a></h3>
                    <p style={{ fontSize: 12, color: "#6B627D" }}>{item.description}</p>
                  </div>
                </div>
                <div style={{ padding: "0 12px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 17, color: "#B76E79" }}>${item.price.toFixed(2)}</strong>
```javascript
      {page === "cart" && (
        <section style={{ background: "#FFFFFF", borderRadius: 16, padding: 18, border: "1px solid #EDE7FA" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, borderBottom: "1px solid #EDE7FA", paddingBottom: 10 }}>
            <h2 style={{ color: "#B76E79", fontSize: 19 }}>Your Shopping Cart ({totalItems} items)</h2>
            <button onClick={() => setPage("home")} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #D8CCF5", background: "#F6F3FC", fontSize: 12, fontWeight: 600 }}>← Add More Items</button>
          </div>

          {cart.length === 0 ? (
            <p style={{ padding: "20px 0", color: "#6B627D" }}>Your shopping cart is empty. Browse any department to add beauty supplies.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F6F3FC", gap: 10 }}>
                  <div style={{ width: 60, flexShrink: 0 }}><ProductPicture item={item} compact={true} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                    <div style={{ fontSize: 13, color: "#B76E79" }}>${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button disabled={!canEditLiveOrder} onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #D8CCF5", background: "#F6F3FC" }}>-</button>
                    <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button disabled={!canEditLiveOrder} onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #D8CCF5", background: "#F6F3FC" }}>+</button>
                  </div>
                </div>
              ))}

              {/* Address, Delivery Handoff & Gift Options */}
              <div style={{ marginTop: 14, padding: 14, background: "#F6F3FC", borderRadius: 12 }}>
                <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>Delivery Street Address:</label>
                <input type="text" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", background: "#FFFFFF", marginBottom: 10 }} />

                <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>Delivery Handoff Preference:</label>
                <select value={handoffMethod} onChange={(e) => setHandoffMethod(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", background: "#FFFFFF", marginBottom: 8 }}>
                  <option value="hand_direct">Hand Purchase Directly to Me</option>
                  <option value="designated_area">Leave in Designated Area (Requires Drop-Off Photo Confirmation)</option>
                </select>
                {handoffMethod === "designated_area" && (
                  <input type="text" value={dropoffSpotNote} onChange={(e) => setDropoffSpotNote(e.target.value)} placeholder="Designated drop-off spot (e.g., Front porch chair, Apartment lobby)..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #7C83FD", background: "#FFFFFF", marginBottom: 8 }} />
                )}

                <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
                  <input type="checkbox" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} />
                  Send these beauty supplies as a Gift
                </label>
                {isGift && (
                  <div style={{ marginTop: 8, display: "grid", gap: 8 }}>
                    <input type="text" value={giftRecipient} onChange={(e) => setGiftRecipient(e.target.value)} placeholder="Recipient Full Name..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", background: "#FFFFFF" }} />
                    <input type="text" value={giftMessage} onChange={(e) => setGiftMessage(e.target.value)} placeholder="Gift message note..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", background: "#FFFFFF" }} />
                  </div>
                )}
              </div>

              {/* 12% Cosmetologist Discount & Shopper Tip */}
              <div style={{ marginTop: 12, padding: 14, background: "#F9ECEE", borderRadius: 12, border: "1px solid #B76E79" }}>
                <label style={{ display: "block", fontWeight: 700, fontSize: 13, color: "#B76E79", marginBottom: 4 }}>Licensed Cosmetologist 12% Discount:</label>
                <input type="text" value={cosmetologistLicense} onChange={(e) => setCosmetologistLicense(e.target.value)} placeholder="Enter License # (min 5 chars) for 12% off..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #B76E79", background: "#FFFFFF", marginBottom: 10 }} />
                {hasProDiscount && <p style={{ fontSize: 12, color: "#065f46", fontWeight: 700, marginBottom: 8 }}>12% Stylist Discount Applied (-${proDiscountAmount.toFixed(2)})</p>}

                <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>100% Shopper / Driver Tip:</label>
                <div style={{ display: "flex", gap: 6 }}>
                  {[10, 15, 20, 25].map((pct) => (
                    <button key={pct} type="button" onClick={() => setDriverTipPercent(pct)} style={{ flex: 1, padding: 8, borderRadius: 8, border: driverTipPercent === pct ? "2px solid #7C83FD" : "1px solid #D8CCF5", background: driverTipPercent === pct ? "#EDE7FA" : "#FFFFFF", fontWeight: 700 }}>
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info for Live Calls, Digital Email Receipt & POS Wallet */}
              <div style={{ marginTop: 12 }}>
                <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Your Mobile # (for Two-Way Shopper Calls & Video)..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }} />
                <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="Your Email Address (for Digital Receipt)..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }} />

                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6, marginBottom: 8 }}>
                  {PAYMENT_CONFIG.posMethods.map((m) => (
                    <button key={m.id} type="button" onClick={() => setPosMethod(m.id)} style={{ padding: 8, borderRadius: 8, border: posMethod === m.id ? "2px solid #7C83FD" : "1px solid #D8CCF5", background: posMethod === m.id ? "#EDE7FA" : "#FFFFFF", fontWeight: 600 }}>{m.name}</button>
                  ))}
                </div>
                {activeWallet && (
                  <div style={{ fontSize: 12, background: "#F6F3FC", padding: 10, borderRadius: 8, marginBottom: 8 }}>
                    Send <strong>${grandTotal.toFixed(2)}</strong> via <strong>{activeWallet.name}</strong> to <strong>{activeWallet.handle}</strong>
                  </div>
                )}
                <input type="text" value={paymentSenderInfo} onChange={(e) => setPaymentSenderInfo(e.target.value)} placeholder={activeWallet?.prompt} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5" }} />
              </div>

              {/* Strict Refund & No-Chargeback Policy Agreement */}
              <div style={{ marginTop: 12, padding: 12, background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, fontSize: 12, color: "#991B1B" }}>
                <label style={{ display: "flex", alignItems: "flex-start", gap: 8, cursor: "pointer" }}>
                  <input type="checkbox" checked={agreedNoRefundPolicy} onChange={(e) => setAgreedNoRefundPolicy(e.target.checked)} style={{ marginTop: 3 }} />
                  <span>
                    <strong>Strict No-Refund &amp; No-Chargeback Policy:</strong> Due to hygiene and cosmetic safety regulations, all Crown Beauty purchases are final. By checking this box, I agree to zero refunds and zero payment chargebacks once my shopper begins fulfillment.
                  </span>
                </label>
              </div>

              <div style={{ marginTop: 12, fontSize: 13, lineHeight: 1.7, borderTop: "1px solid #EDE7FA", paddingTop: 10 }}>
                <div>Subtotal: ${rawSubtotal.toFixed(2)} {hasProDiscount && `(-$${proDiscountAmount.toFixed(2)} Pro)`}</div>
                <div>Service Fee: ${serviceFee.toFixed(2)} | Delivery: ${deliveryFee.toFixed(2)} | Driver Tip ({driverTipPercent}%): ${tipAmount.toFixed(2)}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#B76E79" }}>Total Due: ${grandTotal.toFixed(2)}</div>
              </div>

              <button
                disabled={!customerPhone.trim() || !customerEmail.trim() || !agreedNoRefundPolicy}
                onClick={handlePlaceOrder}
```javascript
      {page === "tracker" && (
        <section style={{ background: "#FFFFFF", borderRadius: 16, padding: 18, border: "1px solid #EDE7FA" }}>
          {orderPlaced && <ThankYouKissBanner orderId={orderId} />}

          {/* Live 6-Stage Order Status Notifications */}
          <div style={{ background: "#F6F3FC", borderRadius: 14, padding: 14, marginBottom: 14, border: "1px solid #D8CCF5" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#5A62E0" }}>LIVE STATUS NOTIFICATION</span>
              <span style={{ fontSize: 12, fontWeight: 800, color: "#B76E79" }}>{ORDER_STAGES[stageIndex]}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginBottom: 10 }}>
              {ORDER_STAGES.map((st, idx) => (
                <div key={st} style={{ padding: "6px 8px", borderRadius: 8, fontSize: 11, fontWeight: 700, textAlign: "center", background: idx <= stageIndex ? "#7C83FD" : "#FFFFFF", color: idx <= stageIndex ? "#FFFFFF" : "#6B627D", border: "1px solid #D8CCF5" }}>
                  {idx + 1}. {st}
                </div>
              ))}
            </div>
            {/* Shopper Stage Control Simulator */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button type="button" onClick={() => setStageIndex((s) => Math.min(ORDER_STAGES.length - 1, s + 1))} style={{ padding: "7px 12px", borderRadius: 8, border: "none", background: "#B76E79", color: "#FFFFFF", fontSize: 12, fontWeight: 700 }}>
                Shopper: Advance to Next Stage →
              </button>
              {canEditLiveOrder ? (
                <button type="button" onClick={() => setPage("home")} style={{ padding: "7px 12px", borderRadius: 8, border: "1px solid #7C83FD", background: "#FFFFFF", color: "#5A62E0", fontSize: 12, fontWeight: 700 }}>
                  + Edit / Add Items While Shopping
                </button>
              ) : (
                <span style={{ fontSize: 12, color: "#6B627D", padding: "6px 0" }}>Order locked at checkout.</span>
              )}
            </div>
          </div>

          {/* Two-Way Calling (Customer <-> Shopper) & Digital Email Receipt */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <a href={`tel:${SHOPPER_PHONE}`} style={{ flex: 1, minWidth: 140, textAlign: "center", padding: "10px 12px", borderRadius: 10, background: "#7C83FD", color: "#FFFFFF", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
              📞 Customer Call Shopper
            </a>
            {customerPhone.trim() && (
              <a href={`tel:${customerPhone}`} style={{ flex: 1, minWidth: 140, textAlign: "center", padding: "10px 12px", borderRadius: 10, background: "#5A62E0", color: "#FFFFFF", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                📞 Shopper Call Customer
              </a>
            )}
            <a href={receiptMailto} style={{ flex: 1, minWidth: 160, textAlign: "center", padding: "10px 12px", borderRadius: 10, background: "#F9ECEE", color: "#B76E79", border: "1px solid #B76E79", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
              ✉️ Send Digital Email Receipt
            </a>
          </div>

          {/* Drop-Off Confirmation Photo (For Designated Area Deliveries) */}
          <div style={{ padding: 12, background: "#F9ECEE", borderRadius: 12, marginBottom: 14, border: "1px solid #B76E79" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#2D263B", marginBottom: 4 }}>
              Handoff Method: {handoffMethod === "hand_direct" ? "Hand Directly to Customer" : `Leave at Designated Area (${dropoffSpotNote || "Front Door"})`}
            </div>
            {handoffMethod === "designated_area" && (
              <div style={{ marginTop: 6 }}>
                <label style={{ display: "inline-block", padding: "7px 12px", borderRadius: 8, background: "#B76E79", color: "#FFFFFF", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                  📸 Shopper: Upload Drop-Off Photo Confirmation
                  <input type="file" accept="image/*" capture="environment" onChange={(e) => e.target.files?.[0] && setDropoffPhoto(URL.createObjectURL(e.target.files[0]))} style={{ display: "none" }} />
                </label>
                {dropoffPhoto && <img src={dropoffPhoto} alt="Drop-off confirmation" style={{ display: "block", width: 140, height: 140, objectFit: "cover", borderRadius: 10, marginTop: 8, border: "2px solid #7C83FD" }} />}
              </div>
            )}
          </div>

          {/* Live Customer-Shopper Chat Box */}
          <h3 style={{ fontSize: 15, color: "#5A62E0", marginBottom: 6 }}>Live Shopping &amp; Replacement Chat</h3>
          <div style={{ background: "#F6F3FC", borderRadius: 12, padding: 12, maxHeight: 200, overflowY: "auto", marginBottom: 8, border: "1px solid #D8CCF5" }}>
            {chatMessages.map((msg, idx) => (
              <div key={idx} style={{ marginBottom: 6, textAlign: msg.sender === "customer" ? "right" : "left" }}>
                <span style={{ display: "inline-block", padding: "7px 11px", borderRadius: 10, fontSize: 13, background: msg.sender === "customer" ? "#7C83FD" : "#FFFFFF", color: msg.sender === "customer" ? "#FFFFFF" : "#2D263B" }}>
                  <strong>{msg.sender === "customer" ? "You: " : "Shopper: "}</strong>{msg.text}
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Message shopper during shopping..." style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #D8CCF5" }} />
            <button type="button" onClick={() => sendChatMessage("customer")} style={{ padding: "10px 14px", borderRadius: 8, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 600 }}>Send</button>
            <button type="button" onClick={() => sendChatMessage("shopper")} style={{ padding: "10px 10px", borderRadius: 8, border: "1px solid #B76E79", background: "#F9ECEE", color: "#B76E79", fontSize: 12, fontWeight: 600 }}>Shopper Reply</button>
          </div>
        </section>
      )}
    </div>
  );
          }
