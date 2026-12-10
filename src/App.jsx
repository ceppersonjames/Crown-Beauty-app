import React, { useState, useMemo } from "react";
import {
  PAYMENT_CONFIG,
  STORE_CATALOG,
  CATEGORY_ART,
  getClosestStores,
  isBeautySupplyItem,
  getSearchHistory,
  saveSearchTerm,
  getCustomCatalogItems,
  createCustomSourcedProduct,
} from "./catalog";

const CATEGORIES = ["All", ...Object.keys(CATEGORY_ART)];

function CrownLogo() {
  return (
    <svg width="38" height="38" viewBox="0 0 48 48" fill="none" xmlns="http://w3.org">
      <rect width="48" height="48" rx="14" fill="#EDE7FA" />
      <path d="M10 32L13 17L20 24L24 14L28 24L35 17L38 32H10Z" fill="#B76E79" stroke="#7C83FD" strokeWidth="2" strokeLinejoin="round" />
      <rect x="11" y="34" width="26" height="4" rx="2" fill="#7C83FD" />
    </svg>
  );
}

export default function App() {
  const [page, setPage] = useState("store"); // "store" | "cart" | "shopper"
  const [userCoords, setUserCoords] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [customCat, setCustomCat] = useState(CATEGORIES[1]);
  const [customNotes, setCustomNotes] = useState("");
  const [history, setHistory] = useState(() => getSearchHistory());
  const [customItems, setCustomItems] = useState(() => getCustomCatalogItems());
  const [cart, setCart] = useState([]);

  // Address, Gift & Cosmetologist 12% Discount State
  const [deliveryAddress, setDeliveryAddress] = useState("8700 S King Dr, Chicago, IL 60619");
  const [isGift, setIsGift] = useState(false);
  const [giftRecipient, setGiftRecipient] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [cosmetologistLicense, setCosmetologistLicense] = useState("");
  const [isMonthlyMember, setIsMonthlyMember] = useState(false);

  // Payment & Replacement State
  const [posMethod, setPosMethod] = useState("cashapp");
  const [paymentSenderInfo, setPaymentSenderInfo] = useState("");
  const [replacementRule, setReplacementRule] = useState("live_video");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Customer <-> Shopper Live Chat State
  const [chatMessages, setChatMessages] = useState([
    { sender: "shopper", text: "Hi! Your Crown Beauty shopper is ready. Let me know if you need specific shades or lace tints!" },
  ]);
  const [chatInput, setChatInput] = useState("");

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

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return catalog.filter((item) => {
      const catOk = selectedCat === "All" || item.category === selectedCat;
      const qOk = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [catalog, selectedCat, searchQuery]);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === product.id);
      if (found) return prev.map((x) => (x.id === product.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item)).filter((item) => item.qty > 0)
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (isBeautySupplyItem(searchQuery)) setHistory(saveSearchTerm(searchQuery));
  };

  const handleCreateCustom = () => {
    if (!isBeautySupplyItem(searchQuery)) return;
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
  const grandTotal = discountedSubtotal + memberCharge + serviceFee + deliveryFee;
  const activeWallet = PAYMENT_CONFIG.posMethods.find((m) => m.id === posMethod);
  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: "14px 14px 60px" }}>
      {/* Branded Header with Logo & Separate Page Navigation */}
      <header style={{ background: "#FFFFFF", borderRadius: 16, padding: 14, marginBottom: 14, border: "1px solid #EDE7FA", boxShadow: "0 4px 14px rgba(124,131,253,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div onClick={() => setPage("store")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <CrownLogo />
            <div>
              <h1 style={{ fontSize: 21, fontWeight: 800, color: "#B76E79", lineHeight: 1.1 }}>Crown Beauty</h1>
              <span style={{ fontSize: 12, color: "#6B627D" }}>On-Demand Beauty Delivery • Chicago</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <button onClick={() => setPage("store")} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #D8CCF5", background: page === "store" ? "#7C83FD" : "#F6F3FC", color: page === "store" ? "#FFFFFF" : "#2D263B", fontWeight: 600, fontSize: 13 }}>
              Shop Store
            </button>
            <button onClick={() => setPage("cart")} style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: page === "cart" ? "#B76E79" : "#7C83FD", color: "#FFFFFF", fontWeight: 700, fontSize: 13 }}>
              Open Cart ({totalItems})
            </button>
            <button onClick={() => setPage("shopper")} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #B76E79", background: page === "shopper" ? "#B76E79" : "#F9ECEE", color: page === "shopper" ? "#FFFFFF" : "#B76E79", fontWeight: 600, fontSize: 13 }}>
              Shopper Chat
            </button>
          </div>
        </div>
      </header>

      {/* Welcome Banner */}
      {page === "store" && (
        <section style={{ background: "linear-gradient(135deg, #EDE7FA 0%, #F9ECEE 100%)", borderRadius: 16, padding: 18, marginBottom: 16, border: "1px solid #D8CCF5" }}>
          <h2 style={{ fontSize: 18, color: "#2D263B", marginBottom: 4 }}>Welcome to Crown Beauty — Your Beauty Supply, Delivered Fast</h2>
          <p style={{ fontSize: 13, color: "#6B627D", marginBottom: 10 }}>
            From braiding hair and HD lace wigs to edge control and nail essentials, our local Chicago shoppers hand-pick your order with <strong>live video &amp; photo replacement approval</strong>. Licensed cosmetologists save <strong>12%</strong> at checkout!
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, fontSize: 12 }}>
            <span style={{ color: "#5A62E0", fontWeight: 600 }}>Closest Hub: {primaryHub?.name}</span>
            <button type="button" onClick={detectLocation} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 600 }}>
              {userCoords ? "GPS Location Active" : "Update My GPS Location"}
            </button>
          </div>
        </section>
      )}
      {page === "cart" && (
        <section style={{ background: "#FFFFFF", borderRadius: 16, padding: 18, border: "1px solid #EDE7FA" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, borderBottom: "1px solid #EDE7FA", paddingBottom: 10 }}>
            <h2 style={{ color: "#B76E79", fontSize: 20 }}>Your Shopping Cart &amp; Checkout ({totalItems} items)</h2>
            <button onClick={() => setPage("store")} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #D8CCF5", background: "#F6F3FC", fontSize: 12, fontWeight: 600 }}>
              ← Continue Shopping
            </button>
          </div>

          {cart.length === 0 ? (
            <p style={{ padding: "20px 0", color: "#6B627D" }}>Your shopping cart is empty. Go back to Shop Store to add beauty supplies.</p>
          ) : (
            <>
              {/* Editable Cart Items */}
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F6F3FC", gap: 10 }}>
                  <img src={item.image} alt={item.name} style={{ width: 56, height: 56, borderRadius: 8, objectFit: "cover" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                    <div style={{ fontSize: 13, color: "#B76E79" }}>${(item.price * item.qty).toFixed(2)} (${item.price.toFixed(2)} ea)</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #D8CCF5", background: "#F6F3FC" }}>-</button>
                    <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #D8CCF5", background: "#F6F3FC" }}>+</button>
                  </div>
                </div>
              ))}

              {/* Editable Delivery Address & Gift Option */}
              <div style={{ marginTop: 16, padding: 14, background: "#F6F3FC", borderRadius: 12 }}>
                <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>Delivery Street Address (Editable):</label>
                <input type="text" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", background: "#FFFFFF", marginBottom: 10 }} />

                <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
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

              {/* Licensed Cosmetologist 12% Discount Box */}
              <div style={{ marginTop: 12, padding: 14, background: "#F9ECEE", borderRadius: 12, border: "1px solid #B76E79" }}>
                <label style={{ display: "block", fontWeight: 700, fontSize: 13, color: "#B76E79", marginBottom: 4 }}>
                  Licensed Cosmetologist / Stylist 12% Discount:
                </label>
                <input
                  type="text"
                  value={cosmetologistLicense}
                  onChange={(e) => setCosmetologistLicense(e.target.value)}
                  placeholder="Enter Cosmetology License # (min 5 chars) for 12% off..."
                  style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #B76E79", background: "#FFFFFF" }}
                />
                {hasProDiscount && <p style={{ fontSize: 12, color: "#065f46", fontWeight: 700, marginTop: 4 }}>12% Stylist Discount Applied (-${proDiscountAmount.toFixed(2)})</p>}
              </div>

              {/* Membership, Live Video Rule & Payment Info */}
              <label style={{ display: "block", background: "#EDE7FA", padding: 12, borderRadius: 10, marginTop: 12, fontSize: 13 }}>
                <input type="checkbox" checked={isMonthlyMember} onChange={(e) => setIsMonthlyMember(e.target.checked)} style={{ marginRight: 8 }} />
                <strong>Crown Beauty+ ($9.99/mo):</strong> $0 delivery on $15+ &amp; reduced $1.99 service fee.
              </label>

              <div style={{ marginTop: 12 }}>
                <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 4 }}>Replacement Approval &amp; Phone:</label>
                <select value={replacementRule} onChange={(e) => setReplacementRule(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }}>
                  {PAYMENT_CONFIG.replacementOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
                <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Mobile # for Live Video / Photo check..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 10 }} />

                <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 6 }}>Enter Payment Information (POS Wallet):</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6, marginBottom: 8 }}>
                  {PAYMENT_CONFIG.posMethods.map((m) => (
                    <button key={m.id} type="button" onClick={() => setPosMethod(m.id)} style={{ padding: 8, borderRadius: 8, border: posMethod === m.id ? "2px solid #7C83FD" : "1px solid #D8CCF5", background: posMethod === m.id ? "#EDE7FA" : "#FFFFFF", fontWeight: 600 }}>
                      {m.name}
                    </button>
                  ))}
                </div>
                {activeWallet && (
                  <div style={{ fontSize: 12, background: "#F6F3FC", padding: 10, borderRadius: 8, marginBottom: 8 }}>
                    Send <strong>${grandTotal.toFixed(2)}</strong> via <strong>{activeWallet.name}</strong> to <strong>{activeWallet.handle}</strong>
                  </div>
                )}
                <input type="text" value={paymentSenderInfo} onChange={(e) => setPaymentSenderInfo(e.target.value)} placeholder={activeWallet?.prompt} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5" }} />
              </div>

              <div style={{ marginTop: 14, fontSize: 13, lineHeight: 1.7, borderTop: "1px solid #EDE7FA", paddingTop: 10 }}>
                <div>Items Subtotal: ${rawSubtotal.toFixed(2)}</div>
                {hasProDiscount && <div style={{ color: "#065f46" }}>Cosmetologist 12% Discount: -${proDiscountAmount.toFixed(2)}</div>}
                {isMonthlyMember && <div>Crown Beauty+ Membership: ${memberCharge.toFixed(2)}</div>}
                <div>Service / Small-Order Fee: ${serviceFee.toFixed(2)}</div>
                <div>Delivery Fee: ${deliveryFee.toFixed(2)}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#B76E79" }}>Total Due: ${grandTotal.toFixed(2)}</div>
              </div>

              <button
                disabled={!customerPhone.trim() || !deliveryAddress.trim()}
                onClick={() => setOrderPlaced(true)}
                style={{ width: "100%", marginTop: 12, padding: 14, borderRadius: 12, border: "none", background: customerPhone.trim() ? "#B76E79" : "#D8CCF5", color: "#FFFFFF", fontSize: 15, fontWeight: 700 }}
              >
                Submit Order &amp; Open Shopper Chat
              </button>
              {orderPlaced && (
                <p style={{ marginTop: 10, padding: 10, borderRadius: 8, background: "#EDE7FA", color: "#5A62E0", fontSize: 13, fontWeight: 600 }}>
                  Order confirmed for {deliveryAddress}! Tap &ldquo;Shopper Chat&rdquo; above to message your shopper live.
                </p>
              )}
            </>
          )}
        </section>
      )}
      {page === "shopper" && (
        <section style={{ background: "#FFFFFF", borderRadius: 16, padding: 18, border: "1px solid #EDE7FA" }}>
          <h2 style={{ color: "#5A62E0", marginBottom: 6 }}>Customer &amp; Shopper Live Chat Box</h2>
          <p style={{ fontSize: 13, color: "#6B627D", marginBottom: 12 }}>
            Sourcing Hub: <strong>{primaryHub?.name}</strong> • Delivering to: <strong>{deliveryAddress}</strong>
          </p>

          <div style={{ background: "#F6F3FC", borderRadius: 12, padding: 12, maxHeight: 260, overflowY: "auto", marginBottom: 10, border: "1px solid #D8CCF5" }}>
            {chatMessages.map((msg, idx) => (
              <div key={idx} style={{ marginBottom: 8, textAlign: msg.sender === "customer" ? "right" : "left" }}>
                <span style={{ display: "inline-block", padding: "8px 12px", borderRadius: 12, fontSize: 13, background: msg.sender === "customer" ? "#7C83FD" : "#FFFFFF", color: msg.sender === "customer" ? "#FFFFFF" : "#2D263B", border: "1px solid #EDE7FA" }}>
                  <strong>{msg.sender === "customer" ? "You: " : "Shopper: "}</strong>{msg.text}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Type message about shades, lace tint, or replacements..." style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #D8CCF5" }} />
            <button type="button" onClick={() => sendChatMessage("customer")} style={{ padding: "10px 14px", borderRadius: 8, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 600 }}>Send</button>
            <button type="button" onClick={() => sendChatMessage("shopper")} style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #B76E79", background: "#F9ECEE", color: "#B76E79", fontSize: 12, fontWeight: 600 }}>Shopper Reply</button>
          </div>
        </section>
      )}

      {page === "store" && (
        <>
          <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search braiding hair, wigs, edge control, lashes, nails..." style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #D8CCF5", background: "#FFFFFF", fontSize: 15 }} />
            <button type="submit" style={{ padding: "12px 18px", borderRadius: 10, border: "none", background: "#B76E79", color: "#FFFFFF", fontWeight: 600 }}>Search</button>
          </form>

          {history.length > 0 && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
              {history.map((term) => (
                <button key={term} type="button" onClick={() => setSearchQuery(term)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 999, border: "1px solid #D8CCF5", background: "#EDE7FA", color: "#5A62E0" }}>
                  {term}
                </button>
              ))}
            </div>
          )}

          <nav style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 10, marginBottom: 14 }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setSelectedCat(cat)} style={{ padding: "8px 14px", borderRadius: 999, border: selectedCat === cat ? "none" : "1px solid #D8CCF5", background: selectedCat === cat ? "#7C83FD" : "#FFFFFF", color: selectedCat === cat ? "#FFFFFF" : "#2D263B", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>
                {cat}
              </button>
            ))}
          </nav>

          {searchQuery.trim() && filtered.length === 0 && (
            <div style={{ background: "#FFFFFF", border: "2px dashed #B76E79", borderRadius: 14, padding: 14, marginBottom: 16 }}>
              {isBeautySupplyItem(searchQuery) ? (
                <>
                  <h3 style={{ color: "#B76E79", marginBottom: 6 }}>Request Custom Beauty Item: &ldquo;{searchQuery}&rdquo;</h3>
                  <select value={customCat} onChange={(e) => setCustomCat(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }}>
                    {CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input type="text" value={customNotes} onChange={(e) => setCustomNotes(e.target.value)} placeholder="Shade code, inches, brand..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }} />
                  <button type="button" onClick={handleCreateCustom} style={{ padding: "10px 14px", borderRadius: 10, border: "none", background: "#B76E79", color: "#FFFFFF", fontWeight: 700 }}>
                    + Add to Catalog &amp; Open Cart ($14.99 Est.)
                  </button>
                </>
              ) : (
                <p style={{ color: "#B76E79", fontSize: 13 }}><strong>Beauty Supply Items Only:</strong> Include a beauty term (e.g., <em>hair, wig, lace, braid, edge gel, bonnet, lash, nail</em>).</p>
              )}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {filtered.slice(0, 36).map((item) => (
              <article key={item.id} style={{ background: "#FFFFFF", borderRadius: 16, overflow: "hidden", border: "1px solid #EDE7FA", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <a href={item.productUrl} target="_blank" rel="noreferrer">
                    <img src={item.image} alt={item.name} style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }} />
                  </a>
                  <div style={{ padding: 12 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#7C83FD", textTransform: "uppercase" }}>{item.category}</span>
                    <h3 style={{ fontSize: 15, margin: "4px 0" }}>
                      <a href={item.productUrl} target="_blank" rel="noreferrer" style={{ color: "#2D263B", textDecoration: "none" }}>{item.name} ↗</a>
                    </h3>
                    <p style={{ fontSize: 13, color: "#6B627D" }}>{item.description}</p>
                  </div>
                </div>
                <div style={{ padding: "0 12px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: 17, color: "#B76E79" }}>${item.price.toFixed(2)}</strong>
                  <button onClick={() => addToCart(item)} style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 700, fontSize: 13 }}>
                    + Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
