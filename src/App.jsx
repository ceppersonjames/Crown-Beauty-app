import React, { useState, useMemo } from "react";
import {
  PAYMENT_CONFIG,
  STORE_CATALOG,
  getClosestStores,
  isBeautySupplyItem,
  getSearchHistory,
  saveSearchTerm,
  getCustomCatalogItems,
  createCustomSourcedProduct,
} from "./catalog";

const CATEGORIES = [
  "All",
  "Edge Control & Gels",
  "Hair Care & Oils",
  "Braiding & Crochet Hair",
  "Wigs & Human Hair",
  "Wig Glue & Lace Care",
  "Bonnets, Tools & Essentials",
];

export default function App() {
  const [viewMode, setViewMode] = useState("customer");
  const [userCoords, setUserCoords] = useState(null);
  const [locationStatus, setLocationStatus] = useState("Tap to detect closest Chicago store");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");
  const [customCat, setCustomCat] = useState(CATEGORIES[1]);
  const [customNotes, setCustomNotes] = useState("");
  const [history, setHistory] = useState(() => getSearchHistory());
  const [customItems, setCustomItems] = useState(() => getCustomCatalogItems());
  const [cart, setCart] = useState([]);
  const [pickedIds, setPickedIds] = useState([]);
  const [isMonthlyMember, setIsMonthlyMember] = useState(false);
  const [posMethod, setPosMethod] = useState("cashapp");
  const [replacementRule, setReplacementRule] = useState("live_video");
  const [customerPhone, setCustomerPhone] = useState("");
  const [livePhotoPreview, setLivePhotoPreview] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const detectCustomerLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("GPS unavailable on this browser");
      return;
    }
    setLocationStatus("Locating nearest beauty supply hubs...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationStatus("GPS Active — Routed to closest stores");
      },
      () => {
        setLocationStatus("Location blocked — Showing default Chicago hubs");
      }
    );
  };

  const nearestStores = useMemo(
    () => getClosestStores(userCoords?.lat, userCoords?.lng, 3),
    [userCoords]
  );

  const catalog = useMemo(() => [...customItems, ...STORE_CATALOG], [customItems]);
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return catalog.filter((item) => {
      const catOk = selectedCat === "All" || item.category === selectedCat;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [catalog, selectedCat, searchQuery]);

  const isBeautyValid = isBeautySupplyItem(searchQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    if (isBeautyValid) setHistory(saveSearchTerm(searchQuery));
  };

  const handleCreateCustom = () => {
    if (!isBeautyValid) return;
    setHistory(saveSearchTerm(searchQuery));
    const created = createCustomSourcedProduct(searchQuery, customCat, customNotes);
    if (!created) return;
    setCustomItems(getCustomCatalogItems());
    addToCart(created);
    setSearchQuery("");
    setCustomNotes("");
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((x) => x.id === product.id);
      if (found) {
        return prev.map((x) => (x.id === product.id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const togglePicked = (id) => {
    setPickedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const subtotal = cart.reduce((sum, x) => sum + x.price * x.qty, 0);
  const membershipCharge = isMonthlyMember ? PAYMENT_CONFIG.monthlyMembershipFee : 0;
  const independentServiceFee =
    subtotal === 0
      ? 0
      : isMonthlyMember
      ? PAYMENT_CONFIG.memberServiceFee
      : subtotal <= PAYMENT_CONFIG.smallOrderThreshold
      ? PAYMENT_CONFIG.smallOrderIndependentFee
      : PAYMENT_CONFIG.standardServiceFee;
  const deliveryFee =
    subtotal === 0
      ? 0
      : (isMonthlyMember && subtotal >= PAYMENT_CONFIG.memberFreeDeliveryThreshold) ||
        (!isMonthlyMember && subtotal >= PAYMENT_CONFIG.freeDeliveryThreshold)
      ? 0
      : PAYMENT_CONFIG.deliveryFee;
  const total = subtotal + membershipCharge + independentServiceFee + deliveryFee;
  const activeWallet = PAYMENT_CONFIG.posMethods.find((m) => m.id === posMethod);
  const cleanDigits = customerPhone.replace(/\D/g, "");
  const primaryHub = nearestStores[0];
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 960, margin: "0 auto", padding: 16 }}>
      <header style={{ borderBottom: "2px solid #111", paddingBottom: 12, marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22 }}>Crown Beauty — In-Store Shopping &amp; Delivery</h1>
            <p style={{ margin: "4px 0 0", color: "#555", fontSize: 13 }}>
              Chicagoland On-Demand Beauty Supply • Live Video/Photo Replacement Approval
            </p>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => setViewMode("customer")} style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #111", background: viewMode === "customer" ? "#111" : "#fff", color: viewMode === "customer" ? "#fff" : "#111", fontWeight: 600 }}>
              Customer Store
            </button>
            <button onClick={() => setViewMode("shopper")} style={{ padding: "8px 12px", borderRadius: 6, border: "1px solid #065f46", background: viewMode === "shopper" ? "#065f46" : "#fff", color: viewMode === "shopper" ? "#fff" : "#065f46", fontWeight: 600 }}>
              Shopper Console ({cart.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>

        <div style={{ marginTop: 10, padding: 10, background: "#f3f4f6", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div style={{ fontSize: 13 }}>
            <strong>Closest Hub:</strong> {primaryHub?.name}
            {primaryHub?.distanceMiles ? ` (${primaryHub.distanceMiles} mi away)` : ""} •{" "}
            <span style={{ color: "#4b5563" }}>{locationStatus}</span>
          </div>
          <button type="button" onClick={detectCustomerLocation} style={{ padding: "6px 12px", background: "#111", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
            Use My GPS Location
          </button>
        </div>
      </header>

      {viewMode === "shopper" ? (
        <section style={{ background: "#f8fafc", border: "2px solid #0f172a", borderRadius: 10, padding: 16, marginBottom: 24 }}>
          <h2 style={{ marginTop: 0 }}>In-Store Shopper Pick List &amp; GPS Routing</h2>
          <p style={{ fontSize: 13, color: "#475569" }}>
            Order Status: <strong>{orderPlaced ? "PAID & DISPATCHED" : "Awaiting Customer Checkout"}</strong> • Replacement Rule: <strong>{replacementRule}</strong>
          </p>

          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", padding: 10, borderRadius: 8, marginBottom: 12, fontSize: 13 }}>
            <strong>Closest Stores to Customer:</strong>
            {nearestStores.map((s) => (
              <div key={s.id} style={{ marginTop: 4 }}>
                • <strong>{s.name}</strong> {s.distanceMiles ? `(${s.distanceMiles} mi)` : ""} — {s.address}
              </div>
            ))}
          </div>

          {cart.length === 0 ? (
            <p>No active items in pick list. Add items in Customer Store view to test shopper routing.</p>
          ) : (
            cart.map((item) => {
              const isPicked = pickedIds.includes(item.id);
              return (
                <div key={item.id} style={{ background: "#fff", border: "1px solid #cbd5e1", borderRadius: 8, padding: 12, marginBottom: 8 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
                    <input type="checkbox" checked={isPicked} onChange={() => togglePicked(item.id)} />
                    <span style={{ textDecoration: isPicked ? "line-through" : "none" }}>{item.name} (Qty: {item.qty})</span>
                  </label>
                </div>
              );
            })
          )}

          <div style={{ borderTop: "1px solid #cbd5e1", paddingTop: 12, marginTop: 12 }}>
            <strong>Out-of-Stock Live Replacement Tools:</strong>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
              <label style={{ fontSize: 13, background: "#111", color: "#fff", padding: "8px 12px", borderRadius: 6, cursor: "pointer" }}>
                Snap Live Shelf Photo
                <input type="file" accept="image/*" capture="environment" onChange={(e) => e.target.files?.[0] && setLivePhotoPreview(URL.createObjectURL(e.target.files[0]))} style={{ display: "none" }} />
              </label>
              {cleanDigits && (
                <a href={`https://wa.me{cleanDigits}`} target="_blank" rel="noreferrer" style={{ fontSize: 13, background: "#059669", color: "#fff", padding: "8px 12px", borderRadius: 6, textDecoration: "none" }}>
                  Launch WhatsApp Video Call ({customerPhone})
                </a>
              )}
            </div>
            {livePhotoPreview && <img src={livePhotoPreview} alt="Live shelf replacement" style={{ width: 140, height: 140, objectFit: "cover", borderRadius: 6, marginTop: 10 }} />}
          </div>
        </section>
      ) : (
        <>
          <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search hair, wigs, braiding hair, edge gel, lashes, nails..." style={{ flex: 1, padding: 12, fontSize: 16, borderRadius: 8, border: "1px solid #ccc" }} />
            <button type="submit" style={{ padding: "12px 18px", background: "#111", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600 }}>Search</button>
          </form>

          {history.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: "#666" }}>Recent Searches:</span>
              {history.map((term) => (
                <button key={term} type="button" onClick={() => setSearchQuery(term)} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 999, border: "1px solid #ddd", background: "#f7f7f7" }}>{term}</button>
              ))}
            </div>
          )}

          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 10, marginBottom: 16 }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setSelectedCat(cat)} style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid #111", background: selectedCat === cat ? "#111" : "#fff", color: selectedCat === cat ? "#fff" : "#111", whiteSpace: "nowrap" }}>
                {cat}
              </button>
            ))}
          </div>
          {searchQuery.trim() && filtered.length === 0 && (
            isBeautyValid ? (
              <div style={{ border: "2px dashed #b45309", background: "#fffbeb", padding: 14, borderRadius: 10, marginBottom: 18 }}>
                <h3 style={{ margin: "0 0 6px" }}>Request In-Store Beauty Item: &ldquo;{searchQuery}&rdquo;</h3>
                <select value={customCat} onChange={(e) => setCustomCat(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 8, borderRadius: 6 }}>
                  {CATEGORIES.slice(1).map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <input type="text" value={customNotes} onChange={(e) => setCustomNotes(e.target.value)} placeholder="Shade code, inches, brand (e.g. Color 1B, 24 in)..." style={{ width: "100%", padding: 10, marginBottom: 8, borderRadius: 6, border: "1px solid #ccc", boxSizing: "border-box" }} />
                <button type="button" onClick={handleCreateCustom} style={{ padding: "10px 14px", background: "#b45309", color: "#fff", border: "none", borderRadius: 8, fontWeight: 600 }}>
                  + Add to App &amp; Bag ($14.99 Est.)
                </button>
              </div>
            ) : (
              <div style={{ border: "1px solid #fecaca", background: "#fef2f2", color: "#991b1b", padding: 12, borderRadius: 8, marginBottom: 18 }}>
                <strong>Beauty Supply Items Only:</strong> Include a beauty term (e.g., <em>hair, wig, lace, braid, edge gel, bonnet, lash, nail</em>) to add a custom request.
              </div>
            )
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 14, marginBottom: 26 }}>
            {filtered.slice(0, 30).map((item) => (
              <div key={item.id} style={{ border: "1px solid #e5e7eb", borderRadius: 10, padding: 12, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <img src={item.image} alt={item.name} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 6, marginBottom: 8 }} />
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280" }}>{item.category}</div>
                  <h3 style={{ margin: "4px 0", fontSize: 15 }}>{item.name}</h3>
                  <p style={{ fontSize: 13, color: "#4b5563", margin: "4px 0 8px" }}>{item.description}</p>
                  <div style={{ fontSize: 11, color: "#065f46", background: "#ecfdf5", padding: "4px 8px", borderRadius: 4 }}>
                    Sourced From: {primaryHub?.name} {primaryHub?.distanceMiles ? `(${primaryHub.distanceMiles} mi)` : ""}
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                  <strong style={{ fontSize: 17 }}>${item.price.toFixed(2)}</strong>
                  <button onClick={() => addToCart(item)} style={{ padding: "8px 12px", background: "#111", color: "#fff", border: "none", borderRadius: 6 }}>Add to Bag</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <section style={{ borderTop: "2px solid #111", paddingTop: 16 }}>
        <h2>Checkout, Membership &amp; Point of Sale ({cart.reduce((s, i) => s + i.qty, 0)} items)</h2>
        {cart.map((item) => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }}>
            <span>{item.name} x{item.qty}</span>
            <strong>${(item.price * item.qty).toFixed(2)}</strong>
          </div>
        ))}

        <label style={{ display: "block", background: "#f3f4f6", padding: 12, borderRadius: 8, margin: "12px 0", cursor: "pointer" }}>
          <input type="checkbox" checked={isMonthlyMember} onChange={(e) => setIsMonthlyMember(e.target.checked)} style={{ marginRight: 8 }} />
          <strong>Join Crown Beauty+ Monthly ($9.99/mo):</strong> $0 delivery on orders $15+ and reduced $1.99 service fee (vs. $3.99 small-order fee under $10).
        </label>

        <div style={{ border: "1px solid #d1d5db", padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <label style={{ display: "block", fontWeight: 600, marginBottom: 4 }}>Out-of-Stock Replacement Rule:</label>
          <select value={replacementRule} onChange={(e) => setReplacementRule(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 6, marginBottom: 8 }}>
            {PAYMENT_CONFIG.replacementOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>{opt.label}</option>
            ))}
          </select>
          <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Customer phone for Live Video Chat / Photo approval..." style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc", boxSizing: "border-box" }} />
        </div>

        <div style={{ border: "1px solid #d1d5db", padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <strong style={{ display: "block", marginBottom: 8 }}>Select Point of Sale (POS) Payment Method:</strong>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8, marginBottom: 8 }}>
            {PAYMENT_CONFIG.posMethods.map((m) => (
              <button key={m.id} type="button" onClick={() => setPosMethod(m.id)} style={{ padding: 10, borderRadius: 6, border: posMethod === m.id ? "2px solid #111" : "1px solid #ccc", background: posMethod === m.id ? "#f9fafb" : "#fff", fontWeight: posMethod === m.id ? 700 : 400 }}>
                {m.name}
              </button>
            ))}
          </div>
          {activeWallet && (
            <div style={{ fontSize: 13, background: "#eff6ff", padding: 10, borderRadius: 6 }}>
              Send <strong>${total.toFixed(2)}</strong> via <strong>{activeWallet.name}</strong> to <strong>{activeWallet.handle}</strong> ({activeWallet.note}).
            </div>
          )}
        </div>

        <div style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>
          <div>Items Subtotal: ${subtotal.toFixed(2)}</div>
          {isMonthlyMember && <div>Crown Beauty+ Monthly Membership: ${membershipCharge.toFixed(2)}</div>}
          <div>Independent Service / Small-Order Fee: ${independentServiceFee.toFixed(2)}</div>
          <div>Delivery Fee: ${deliveryFee.toFixed(2)}</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Total Due: ${total.toFixed(2)}</div>
        </div>

        <button disabled={cart.length === 0 || !customerPhone.trim()} onClick={() => setOrderPlaced(true)} style={{ width: "100%", padding: 14, background: cart.length === 0 ? "#9ca3af" : "#111", color: "#fff", border: "none", borderRadius: 8, fontSize: 16, fontWeight: 700 }}>
          Confirm {activeWallet?.name} Payment &amp; Dispatch In-Store Shopper
        </button>

        {orderPlaced && (
          <p style={{ color: "#065f46", fontWeight: 600, marginTop: 10 }}>
            Order dispatched! Switch to <strong>Shopper Console</strong> at the top to view the closest store pick list ({primaryHub?.name}) and launch live video/photo replacement checks.
          </p>
        )}
      </section>
    </div>
  );
}

