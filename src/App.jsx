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

export default function App() {
  const [viewMode, setViewMode] = useState("store");
  const [cartOpen, setCartOpen] = useState(false);
  const [userCoords, setUserCoords] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [customCat, setCustomCat] = useState(CATEGORIES[1]);
  const [customNotes, setCustomNotes] = useState("");
  const [history, setHistory] = useState(() => getSearchHistory());
  const [customItems, setCustomItems] = useState(() => getCustomCatalogItems());
  const [cart, setCart] = useState([]);
  const [isMonthlyMember, setIsMonthlyMember] = useState(false);
  const [posMethod, setPosMethod] = useState("cashapp");
  const [replacementRule, setReplacementRule] = useState("live_video");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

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
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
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
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const memberCharge = isMonthlyMember ? PAYMENT_CONFIG.monthlyMembershipFee : 0;
  const serviceFee = subtotal === 0 ? 0 : isMonthlyMember ? PAYMENT_CONFIG.memberServiceFee : subtotal <= 10 ? PAYMENT_CONFIG.smallOrderIndependentFee : PAYMENT_CONFIG.standardServiceFee;
  const deliveryFee = subtotal === 0 ? 0 : (isMonthlyMember && subtotal >= 15) || (!isMonthlyMember && subtotal >= 35) ? 0 : PAYMENT_CONFIG.deliveryFee;
  const grandTotal = subtotal + memberCharge + serviceFee + deliveryFee;
  const activeWallet = PAYMENT_CONFIG.posMethods.find((m) => m.id === posMethod);
  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: "16px 16px 80px" }}>
      {/* Top Navigation Bar */}
      <header style={{ background: "#FFFFFF", borderRadius: 16, padding: 16, marginBottom: 16, boxShadow: "0 4px 16px rgba(124,131,253,0.1)", border: "1px solid #EDE7FA" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#B76E79", letterSpacing: 0.3 }}>Crown Beauty</h1>
            <p style={{ fontSize: 13, color: "#6B627D" }}>Chicago On-Demand Beauty Supply • {primaryHub?.name}</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={detectLocation} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #7C83FD", background: "#F6F3FC", color: "#5A62E0", fontSize: 12, fontWeight: 600 }}>
              {userCoords ? "GPS Active" : "Nearest Store"}
            </button>
            <button onClick={() => setViewMode(viewMode === "store" ? "shopper" : "store")} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #B76E79", background: "#F9ECEE", color: "#B76E79", fontSize: 12, fontWeight: 600 }}>
              {viewMode === "store" ? "Shopper Mode" : "Back to Store"}
            </button>
            <button onClick={() => setCartOpen(true)} style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: "#7C83FD", color: "#FFFFFF", fontSize: 13, fontWeight: 700 }}>
              Cart ({totalItems})
            </button>
          </div>
        </div>

        {/* Progressive Search Bar */}
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search braiding hair, wigs, edge control, lashes, nails..."
            style={{ flex: 1, padding: "11px 14px", borderRadius: 10, border: "1px solid #D8CCF5", background: "#F6F3FC", fontSize: 15 }}
          />
          <button type="submit" style={{ padding: "11px 18px", borderRadius: 10, border: "none", background: "#B76E79", color: "#FFFFFF", fontWeight: 600 }}>
            Search
          </button>
        </form>

        {history.length > 0 && (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
            {history.map((term) => (
              <button key={term} type="button" onClick={() => setSearchQuery(term)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 999, border: "1px solid #D8CCF5", background: "#EDE7FA", color: "#5A62E0" }}>
                {term}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Clean Department Tabs */}
      <nav style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 10, marginBottom: 16 }}>
        {CATEGORIES.map((cat) => {
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              style={{
                padding: "8px 14px",
                borderRadius: 999,
                border: active ? "none" : "1px solid #D8CCF5",
                background: active ? "#7C83FD" : "#FFFFFF",
                color: active ? "#FFFFFF" : "#2D263B",
                fontSize: 13,
                fontWeight: active ? 700 : 500,
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          );
        })}
      </nav>

      {/* Unlisted Beauty Item Request Box */}
      {searchQuery.trim() && filtered.length === 0 && (
        <div style={{ background: "#FFFFFF", border: "2px dashed #B76E79", borderRadius: 14, padding: 16, marginBottom: 18 }}>
          {isBeautySupplyItem(searchQuery) ? (
            <>
              <h3 style={{ color: "#B76E79", marginBottom: 6 }}>Request Custom Beauty Item: &ldquo;{searchQuery}&rdquo;</h3>
              <select value={customCat} onChange={(e) => setCustomCat(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }}>
                {CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input type="text" value={customNotes} onChange={(e) => setCustomNotes(e.target.value)} placeholder="Shade code, inches, brand (e.g. Color 1B, 24 in)..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 10 }} />
              <button type="button" onClick={handleCreateCustom} style={{ padding: "10px 16px", borderRadius: 10, border: "none", background: "#B76E79", color: "#FFFFFF", fontWeight: 700 }}>
                + Add to Catalog &amp; Cart ($14.99 Est.)
              </button>
            </>
          ) : (
            <p style={{ color: "#B76E79", fontSize: 14 }}><strong>Beauty Supply Items Only:</strong> Include a beauty term (e.g., <em>hair, wig, lace, braid, edge gel, bonnet, lash, nail</em>) to add a request.</p>
          )}
        </div>
      )}

      {/* Shopper Mode vs Storefront Grid */}
      {viewMode === "shopper" ? (
        <section style={{ background: "#FFFFFF", borderRadius: 16, padding: 18, border: "1px solid #D8CCF5" }}>
          <h2 style={{ color: "#5A62E0", marginBottom: 8 }}>In-Store Shopper Pick List</h2>
          <p style={{ fontSize: 13, color: "#6B627D", marginBottom: 12 }}>Primary Store: <strong>{primaryHub?.name}</strong> ({primaryHub?.address})</p>
          {cart.length === 0 ? <p>No items in cart yet.</p> : cart.map((item) => (
            <div key={item.id} style={{ padding: "10px 0", borderBottom: "1px solid #EDE7FA", display: "flex", justifyContent: "space-between" }}>
              <span>{item.name} (x{item.qty})</span>
              <strong>${(item.price * item.qty).toFixed(2)}</strong>
            </div>
          ))}
        </section>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          {filtered.slice(0, 36).map((item) => (
            <article key={item.id} style={{ background: "#FFFFFF", borderRadius: 16, overflow: "hidden", border: "1px solid #EDE7FA", boxShadow: "0 4px 12px rgba(45,38,59,0.04)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <a href={item.productUrl} target="_blank" rel="noreferrer" style={{ display: "block", textDecoration: "none" }}>
                  <img src={item.image} alt={item.name} style={{ width: "100%", height: 135, objectFit: "cover", display: "block" }} />
                </a>
                <div style={{ padding: 14 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#7C83FD", textTransform: "uppercase" }}>{item.category}</span>
                  <h3 style={{ fontSize: 15, margin: "4px 0 6px" }}>
                    <a href={item.productUrl} target="_blank" rel="noreferrer" style={{ color: "#2D263B", textDecoration: "none" }}>
                      {item.name} ↗
                    </a>
                  </h3>
                  <p style={{ fontSize: 13, color: "#6B627D" }}>{item.description}</p>
                </div>
              </div>
              <div style={{ padding: "0 14px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ fontSize: 17, color: "#B76E79" }}>${item.price.toFixed(2)}</strong>
                <button onClick={() => addToCart(item)} style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: "#7C83FD", color: "#FFFFFF", fontWeight: 700, fontSize: 13 }}>
                  + Add
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      {/* Slide-Out Working Cart & POS Drawer */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(45,38,59,0.45)", zIndex: 50, display: "flex", justifyContent: "flex-end" }}>
          <div style={{ width: "100%", maxWidth: 420, background: "#FFFFFF", height: "100%", overflowY: "auto", padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #EDE7FA", paddingBottom: 12, marginBottom: 14 }}>
              <h2 style={{ fontSize: 18, color: "#B76E79" }}>Your Beauty Bag ({totalItems})</h2>
              <button onClick={() => setCartOpen(false)} style={{ padding: "6px 12px", borderRadius: 8, border: "1px solid #D8CCF5", background: "#F6F3FC", fontWeight: 600 }}>
                Close ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p style={{ color: "#6B627D", padding: "20px 0" }}>Your bag is empty. Tap &ldquo;+ Add&rdquo; on any beauty item to begin.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F6F3FC", gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: 13, color: "#B76E79" }}>${(item.price * item.qty).toFixed(2)}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #D8CCF5", background: "#F6F3FC" }}>-</button>
                      <span style={{ fontWeight: 700, minWidth: 18, textAlign: "center" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #D8CCF5", background: "#F6F3FC" }}>+</button>
                    </div>
                  </div>
                ))}

                <label style={{ display: "block", background: "#EDE7FA", padding: 12, borderRadius: 10, margin: "14px 0", fontSize: 13 }}>
                  <input type="checkbox" checked={isMonthlyMember} onChange={(e) => setIsMonthlyMember(e.target.checked)} style={{ marginRight: 8 }} />
                  <strong>Crown Beauty+ ($9.99/mo):</strong> $0 delivery on $15+ &amp; reduced $1.99 service fee.
                </label>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 4 }}>Replacement Approval Method:</label>
                  <select value={replacementRule} onChange={(e) => setReplacementRule(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5", marginBottom: 8 }}>
                    {PAYMENT_CONFIG.replacementOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                  </select>
                  <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Mobile # for Live Video / Photo check..." style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #D8CCF5" }} />
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Select POS Payment Wallet:</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 8 }}>
                    {PAYMENT_CONFIG.posMethods.map((m) => (
                      <button key={m.id} type="button" onClick={() => setPosMethod(m.id)} style={{ padding: 8, borderRadius: 8, border: posMethod === m.id ? "2px solid #7C83FD" : "1px solid #D8CCF5", background: posMethod === m.id ? "#EDE7FA" : "#FFFFFF", fontWeight: posMethod === m.id ? 700 : 500 }}>
                        {m.name}
                      </button>
                    ))}
                  </div>
                  {activeWallet && (
                    <div style={{ fontSize: 12, background: "#F9ECEE", color: "#2D263B", padding: 10, borderRadius: 8 }}>
                      Send <strong>${grandTotal.toFixed(2)}</strong> via <strong>{activeWallet.name}</strong> to <strong>{activeWallet.handle}</strong>
                    </div>
                  )}
                </div>

                <div style={{ fontSize: 13, color: "#6B627D", lineHeight: 1.7, marginBottom: 12 }}>
                  <div>Subtotal: ${subtotal.toFixed(2)}</div>
                  {isMonthlyMember && <div>Crown Beauty+ Membership: ${memberCharge.toFixed(2)}</div>}
                  <div>Service / Small-Order Fee: ${serviceFee.toFixed(2)}</div>
                  <div>Delivery Fee: ${deliveryFee.toFixed(2)}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#2D263B" }}>Total: ${grandTotal.toFixed(2)}</div>
                </div>

                <button
                  disabled={!customerPhone.trim()}
                  onClick={() => setOrderPlaced(true)}
                  style={{ width: "100%", padding: 14, borderRadius: 12, border: "none", background: customerPhone.trim() ? "#B76E79" : "#D8CCF5", color: "#FFFFFF", fontSize: 15, fontWeight: 700 }}
                >
                  Confirm {activeWallet?.name} &amp; Dispatch Shopper
                </button>

                {orderPlaced && (
                  <p style={{ marginTop: 10, padding: 10, borderRadius: 8, background: "#EDE7FA", color: "#5A62E0", fontSize: 13, fontWeight: 600 }}>
                    Order sent! Your shopper at {primaryHub?.name} will text/video call {customerPhone} for any replacements.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
