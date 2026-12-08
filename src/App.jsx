import React, { useState, useMemo } from 'react';
import { STORE_CATALOG, STORES, PAYMENT_CONFIG } from './catalog.js';

export default function App() {
  const [tab, setTab] = useState('customer');
  const [showRates, setShowRates] = useState(false);
  const [markup, setMarkup] = useState(25);
  const [delivFee, setDelivFee] = useState(6.99);
  const [svcFee, setSvcFee] = useState(3.99);
  const [driverBase, setDriverBase] = useState(5.0);
  const [shopBonus, setShopBonus] = useState(3.0);

  const [store, setStore] = useState(STORES[0]);
  const [colors, setColors] = useState({});
  const [cart, setCart] = useState([]);
  const [payMethod, setPayMethod] = useState('cashapp');
  const [tip, setTip] = useState(5);
  const [address, setAddress] = useState('');
  const [order, setOrder] = useState(null);
  const [picked, setPicked] = useState({});
  const [step, setStep] = useState('shopping');

  const price = (p) => Number((p * (1 + markup / 100)).toFixed(2));

  const addItem = (item) => {
    const color = colors[item.id] || item.colors[0];
    setCart((prev) => {
      const i = prev.findIndex((x) => x.id === item.id && x.color === color);
      if (i > -1) {
        const copy = [...prev];
        copy[i].qty += 1;
        return copy;
      }
      return [...prev, { ...item, color, qty: 1 }];
    });
  };

  const totals = useMemo(() => {
    const shelf = cart.reduce((s, i) => s + i.shelfPrice * i.qty, 0);
    const sub = cart.reduce((s, i) => s + price(i.shelfPrice) * i.qty, 0);
    const smallFee = cart.length > 0 && sub < 25 ? 3.99 : 0;
    const total = cart.length ? Number((sub + delivFee + svcFee + smallFee + tip).toFixed(2)) : 0;
    const driverPay = cart.length ? Number((driverBase + shopBonus + delivFee * 0.5 + tip).toFixed(2)) : 0;
    return {
      shelf,
      sub,
      smallFee,
      total,
      cardLoad: Number((shelf * 1.1).toFixed(2)),
      driverPay,
      profit: cart.length ? Number((total - shelf - driverPay).toFixed(2)) : 0,
    };
  }, [cart, markup, delivFee, svcFee, driverBase, shopBonus, tip]);

  const placeOrder = () => {
    if (!cart.length) return;
    setOrder({
      id: `CB-${Math.floor(1000 + Math.random() * 9000)}`,
      store,
      address: address.trim() || 'Chicago Local Delivery',
      items: cart,
      payMethod,
      tip,
      total: totals.total,
      cardLoad: totals.cardLoad,
      driverPay: totals.driverPay,
    });
    setPicked({});
    setStep('shopping');
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-4 font-sans">
      <div className="max-w-5xl mx-auto space-y-5">
        <header className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">👑 CROWN BEAUTY</h1>
            <p className="text-xs text-rose-700 font-semibold">
              Developed by Designs of Grace LLC • Cash App {PAYMENT_CONFIG.cashAppHandle} • Zelle {PAYMENT_CONFIG.zellePhone}
            </p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setTab('customer')} className={`px-3 py-2 rounded-xl text-xs font-bold ${tab === 'customer' ? 'bg-stone-900 text-white' : 'bg-stone-100'}`}>Storefront</button>
            <button onClick={() => setTab('driver')} className={`px-3 py-2 rounded-xl text-xs font-bold ${tab === 'driver' ? 'bg-rose-700 text-white' : 'bg-stone-100'}`}>Driver View</button>
            <button onClick={() => setShowRates(!showRates)} className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-100 text-amber-900">Owner Rates</button>
          </div>
        </header>

        {showRates && (
          <div className="bg-stone-900 text-white p-4 rounded-2xl grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
            <label>Markup {markup}%<input type="range" min="15" max="45" value={markup} onChange={(e) => setMarkup(+e.target.value)} className="w-full" /></label>
            <label>Delivery ${delivFee}<input type="range" min="3.99" max="12.99" step="0.5" value={delivFee} onChange={(e) => setDelivFee(+e.target.value)} className="w-full" /></label>
            <label>Service ${svcFee}<input type="range" min="1.99" max="7.99" step="0.5" value={svcFee} onChange={(e) => setSvcFee(+e.target.value)} className="w-full" /></label>
            <label>Driver Base ${driverBase}<input type="range" min="3" max="8" step="0.5" value={driverBase} onChange={(e) => setDriverBase(+e.target.value)} className="w-full" /></label>
            <label>Shop Bonus ${shopBonus}<input type="range" min="1.5" max="6" step="0.5" value={shopBonus} onChange={(e) => setShopBonus(+e.target.value)} className="w-full" /></label>
          </div>
        )}

        {order && (
          <div className="bg-emerald-950 text-white p-5 rounded-2xl space-y-2">
            <div className="flex justify-between items-center">
              <h2 className="font-extrabold">Order #{order.id} Confirmed • Total: ${order.total.toFixed(2)}</h2>
              <button onClick={() => setTab('driver')} className="bg-emerald-600 px-3 py-1.5 rounded-lg text-xs font-bold">Driver View &rarr;</button>
            </div>
            {order.payMethod === 'cashapp' && (
              <p className="text-xs">Send <strong>${order.total.toFixed(2)}</strong> to <strong>{PAYMENT_CONFIG.cashAppHandle}</strong> — <a href={`https://cash.app{PAYMENT_CONFIG.cashAppSlug}/${order.total.toFixed(2)}`} target="_blank" rel="noreferrer" className="underline font-bold">Tap to Open Cash App</a></p>
            )}
            {order.payMethod === 'zelle' && <p className="text-xs">Send <strong>${order.total.toFixed(2)}</strong> via Zelle to <strong>{PAYMENT_CONFIG.zellePhone}</strong> (Memo #{order.id}).</p>}
            {order.payMethod === 'cod' && <p className="text-xs text-amber-300 font-bold">Cash on Delivery: Have ${order.total.toFixed(2)} exact cash ready at {order.address}.</p>}
          </div>
        )}

        {tab === 'customer' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white p-4 rounded-xl border flex justify-between items-center">
                <span className="text-xs font-bold">Store:</span>
                <select value={store} onChange={(e) => setStore(e.target.value)} className="border rounded-lg px-3 py-1.5 text-sm">
                  {STORES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {STORE_CATALOG.map((item) => {
                  const activeColor = colors[item.id] || item.colors[0];
                  return (
                    <div key={item.id} className="bg-white p-4 rounded-2xl border flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">{item.category}</span>
                        <h3 className="font-bold text-sm mt-2">{item.name}</h3>
                        <p className="text-lg font-extrabold mt-1">${price(item.shelfPrice).toFixed(2)}</p>
                        {item.colors.length > 1 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {item.colors.map((c) => (
                              <button key={c} onClick={() => setColors({ ...colors, [item.id]: c })} className={`text-xs px-2 py-0.5 rounded border ${activeColor === c ? 'bg-stone-900 text-white' : 'bg-stone-50'}`}>{c}</button>
                            ))}
                          </div>
                        )}
                      </div>
                      <button onClick={() => addItem(item)} className="mt-3 w-full bg-rose-700 text-white font-bold py-2 rounded-xl text-xs">+ Add to Bag</button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border space-y-4 h-fit">
              <h2 className="font-bold border-b pb-2">Your Beauty Bag</h2>
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs border-b pb-2">
                  <div><p className="font-bold">{item.qty}x {item.name}</p><p className="text-stone-500">Shade: {item.color}</p></div>
                  <div className="text-right">
                    <p className="font-bold">${(price(item.shelfPrice) * item.qty).toFixed(2)}</p>
                    <button onClick={() => setCart(cart.filter((_, i) => i !== idx))} className="text-red-600">Remove</button>
                  </div>
                </div>
              ))}
              <input type="text" placeholder="Chicago Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-xs" />
              <div>
                <p className="text-xs font-bold mb-1">Driver Tip (100% to Driver): ${tip}</p>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 3, 5, 8].map((t) => (
                    <button key={t} onClick={() => setTip(t)} className={`py-1.5 rounded-lg text-xs font-bold border ${tip === t ? 'bg-stone-900 text-white' : 'bg-stone-50'}`}>${t}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-xs">
                <button onClick={() => setPayMethod('cashapp')} className={`p-2 rounded-xl border font-bold ${payMethod === 'cashapp' ? 'bg-emerald-50 border-emerald-600' : ''}`}>Cash App<span className="block text-[10px]">{PAYMENT_CONFIG.cashAppHandle}</span></button>
                                <button onClick={() => setPayMethod('zelle')} className={`p-2 rounded-xl border font-bold ${payMethod === 'zelle' ? 'bg-purple-50 border-purple-600' : ''}`}>Zelle<span className="block text-[10px]">{PAYMENT_CONFIG.zellePhone}</span></button>
                <button onClick={() => setPayMethod('cod')} className={`p-2 rounded-xl border font-bold ${payMethod === 'cod' ? 'bg-amber-50 border-amber-600' : ''}`}>Cash<span className="block text-[10px]">On Delivery</span></button>
              </div>
              <div className="bg-stone-50 p-3 rounded-xl text-xs space-y-1 border">
                <div className="flex justify-between"><span>Subtotal:</span><span>${totals.sub.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Delivery + Service:</span><span>${cart.length ? (delivFee + svcFee).toFixed(2) : '0.00'}</span></div>
                {totals.smallFee > 0 && <div className="flex justify-between text-amber-700"><span>Small-Order Fee (&lt;$25):</span><span>${totals.smallFee.toFixed(2)}</span></div>}
                <div className="flex justify-between text-emerald-700"><span>Driver Tip:</span><span>${cart.length ? tip.toFixed(2) : '0.00'}</span></div>
                <div className="flex justify-between font-extrabold text-sm border-t pt-1"><span>Total Due:</span><span>${totals.total.toFixed(2)}</span></div>
                {showRates && cart.length > 0 && <div className="flex justify-between text-emerald-700 font-bold border-t pt-1"><span>Owner Net Margin:</span><span>${totals.profit.toFixed(2)}</span></div>}
              </div>
              <button onClick={placeOrder} disabled={!cart.length} className="w-full bg-stone-900 disabled:bg-stone-300 text-white font-bold py-3 rounded-xl text-xs">Place Order</button>
            </div>
          </div>
        ) : (
          <div className="bg-white p-5 rounded-2xl border max-w-xl mx-auto space-y-4">
            {!order ? <p className="text-center text-stone-500 py-8 text-sm">Place an order on the Storefront tab first.</p> : (
              <>
                <div className="flex justify-between border-b pb-3">
                  <div><p className="text-xs font-bold text-rose-700">#{order.id} • {order.address}</p><h2 className="font-extrabold">{order.store}</h2></div>
                  <p className="font-extrabold text-emerald-700">Driver Pay: ${order.driverPay.toFixed(2)}</p>
                </div>
                <p className="text-xs p-3 rounded-xl bg-amber-50 border border-amber-200 font-semibold">
                  {order.payMethod === 'cod' ? `COLLECT $${order.total.toFixed(2)} CASH AT DROP-OFF` : `Prepaid (${order.payMethod.toUpperCase()}) • Virtual Card Limit: $${order.cardLoad.toFixed(2)}`}
                </p>
                {order.items.map((item, idx) => (
                  <label key={idx} className="flex items-center gap-3 p-3 rounded-xl border text-xs">
                    <input type="checkbox" checked={!!picked[idx]} onChange={() => setPicked({ ...picked, [idx]: !picked[idx] })} />
                    <span><strong>{item.qty}x {item.name}</strong> — Shade: {item.color}</span>
                  </label>
                ))}
                <div className="flex gap-2">
                  <button onClick={() => setStep('checkout')} className="flex-1 bg-stone-900 text-white py-2 rounded-xl text-xs font-bold">2. Receipt Logged</button>
                  <button onClick={() => setStep('delivered')} className="flex-1 bg-emerald-700 text-white py-2 rounded-xl text-xs font-bold">3. Delivered</button>
                </div>
                {step !== 'shopping' && <p className="text-xs text-emerald-800 font-bold">Status updated: {step.toUpperCase()}</p>}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

