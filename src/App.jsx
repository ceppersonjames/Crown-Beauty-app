import React, { useState, useMemo } from 'react';

const STORE_CATALOG = [
  {
    id: 'outre-3x-52',
    name: 'Outre X-Pression 3X Pre-Stretched Braid 52"',
    brand: 'Outre',
    category: 'Braiding Hair',
    shelfPrice: 5.49,
    colors: ['1B', '1', '2', '4', '27', '30'],
  },
  {
    id: 'outre-6x-52',
    name: 'Outre X-Pression 6X Ultra Braid 52"',
    brand: 'Outre',
    category: 'Braiding Hair',
    shelfPrice: 8.99,
    colors: ['1B', '1', '2', '4'],
  },
  {
    id: 'outre-water-wave',
    name: 'Outre Twisted Up Water Wave Fro Twist 22"',
    brand: 'Outre',
    category: 'Crochet Hair',
    shelfPrice: 6.99,
    colors: ['1B', '2', 'T1B/27', 'T1B/30'],
  },
  {
    id: 'shine-n-jam',
    name: "Ampro Shine 'n Jam Magic Fingers Edge Control 4oz",
    brand: 'Ampro',
    category: 'Gels & Edge Control',
    shelfPrice: 8.49,
    colors: ['Standard'],
  },
  {
    id: 'ebin-edge-tamer',
    name: 'EBIN 24 Hour Edge Tamer Ultra Super Hold',
    brand: 'EBIN New York',
    category: 'Gels & Edge Control',
    shelfPrice: 6.99,
    colors: ['Standard'],
  },
  {
    id: 'got2b-spray',
    name: 'Got2b Glued Blasting Freeze Spray 12oz',
    brand: 'Got2b',
    category: 'Wig Styling',
    shelfPrice: 10.99,
    colors: ['Standard'],
  },
];

const PAYMENT_CONFIG = {
  cashAppHandle: '$CHATRIKA',
  cashAppSlug: 'CHATRIKA',
  zellePhone: '312-405-7444',
};

export default function App() {
  const [activeTab, setActiveTab] = useState('customer'); // 'customer' | 'driver'
  const [showOwnerControls, setShowOwnerControls] = useState(false);

  // Unit Economics & Platform Controls
  const [markupPct, setMarkupPct] = useState(25);
  const [deliveryFee, setDeliveryFee] = useState(6.99);
  const [serviceFee, setServiceFee] = useState(3.99);
  const [driverBasePay, setDriverBasePay] = useState(5.0);
  const [driverShopBonus, setDriverShopBonus] = useState(3.0);

  // Storefront & Checkout State
  const [selectedStore, setSelectedStore] = useState('DNA Beauty Supply (87th St)');
  const [selectedColors, setSelectedColors] = useState({});
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('cashapp'); // 'cashapp' | 'zelle' | 'cod'
  const [tipPreset, setTipPreset] = useState(5);
  const [customTip, setCustomTip] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Driver State
  const [pickedItems, setPickedItems] = useState({});
  const [driverStep, setDriverStep] = useState('shopping');

  const getCustomerPrice = (shelfPrice) =>
    Number((shelfPrice * (1 + markupPct / 100)).toFixed(2));

  const activeTip = useMemo(() => {
    if (customTip !== '' && !Number.isNaN(Number(customTip))) {
      return Math.max(0, Number(Number(customTip).toFixed(2)));
    }
    return tipPreset;
  }, [tipPreset, customTip]);

  const addToCart = (item) => {
    const color = selectedColors[item.id] || item.colors[0];
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.id === item.id && c.color === color);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx].qty += 1;
        return copy;
      }
      return [...prev, { ...item, color, qty: 1 }];
    });
  };

  const removeFromCart = (idx) => {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  const financials = useMemo(() => {
    const shelfTotal = cart.reduce((sum, i) => sum + i.shelfPrice * i.qty, 0);
    const subtotal = cart.reduce(
      (sum, i) => sum + getCustomerPrice(i.shelfPrice) * i.qty,
      0
    );
    const smallOrderFee = cart.length > 0 && subtotal < 25 ? 3.99 : 0;
    const customerTotal =
      cart.length > 0
        ? Number((subtotal + deliveryFee + serviceFee + smallOrderFee + activeTip).toFixed(2))
        : 0;

    const stripeCardLoad = Number((shelfTotal * 1.1).toFixed(2));
    const driverBaseTotal =
      cart.length > 0 ? driverBasePay + driverShopBonus + deliveryFee * 0.5 : 0;
    const driverPayout = Number((driverBaseTotal + activeTip).toFixed(2));

    const ownerNetProfit =
      cart.length > 0
        ? Number((customerTotal - shelfTotal - driverPayout).toFixed(2))
        : 0;

    return {
      shelfTotal,
      subtotal,
      smallOrderFee,
      customerTotal,
      stripeCardLoad,
      driverPayout,
      ownerNetProfit,
    };
  }, [cart, markupPct, deliveryFee, serviceFee, driverBasePay, driverShopBonus, activeTip]);

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    const orderId = `CB-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      store: selectedStore,
      address: customerAddress.trim() || 'Chicago Local Delivery',
      items: cart,
      paymentMethod,
      tip: activeTip,
      total: financials.customerTotal,
      cardLoad: financials.stripeCardLoad,
      driverPay: financials.driverPayout,
    };
    setConfirmedOrder(newOrder);
    setPickedItems({});
    setDriverStep('shopping');
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-4 md:p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Brand Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between bg-white p-6 rounded-2xl border border-stone-200 shadow-sm gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">👑</span>
              <h1 className="text-2xl font-extrabold tracking-tight text-stone-900">
                CROWN BEAUTY
              </h1>
            </div>
            <p className="text-xs text-rose-700 font-semibold uppercase tracking-wider mt-0.5">
              Developed by Designs of Grace LLC • Chicago On-Demand Beauty Delivery
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Cash App: <strong>{PAYMENT_CONFIG.cashAppHandle}</strong> • Zelle:{' '}
              <strong>{PAYMENT_CONFIG.zellePhone}</strong> • Cash on Delivery Available
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab('customer')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'customer'
                  ? 'bg-stone-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Customer Storefront
            </button>
            <button
              onClick={() => setActiveTab('driver')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === 'driver'
                  ? 'bg-rose-700 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              Driver View {confirmedOrder ? '(1 Active)' : ''}
            </button>
            <button
              onClick={() => setShowOwnerControls(!showOwnerControls)}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100"
            >
              {showOwnerControls ? 'Hide Owner Rates' : 'Owner Rates & Profit'}
            </button>
          </div>
        </header>

        {/* Collapsible Owner Pricing & Margin Panel */}
        {showOwnerControls && (
          <section className="bg-stone-900 text-white p-5 rounded-2xl grid grid-cols-2 md:grid-cols-5 gap-4 text-xs shadow-md">
            <div>
              <label className="block text-stone-400 mb-1">
                In-App Markup: <strong className="text-white">{markupPct}%</strong>
              </label>
              <input
                type="range"
                min="15"
                max="45"
                value={markupPct}
                onChange={(e) => setMarkupPct(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1">
                Delivery Fee: <strong className="text-white">${deliveryFee.toFixed(2)}</strong>
              </label>
              <input
                type="range"
                min="3.99"
                max="12.99"
                step="0.50"
                value={deliveryFee}
                onChange={(e) => setDeliveryFee(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1">
                Service Fee: <strong className="text-white">${serviceFee.toFixed(2)}</strong>
              </label>
              <input
                type="range"
                min="1.99"
                max="7.99"
                step="0.50"
                value={serviceFee}
                onChange={(e) => setServiceFee(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1">
                Driver Base Pay: <strong className="text-white">${driverBasePay.toFixed(2)}</strong>
              </label>
              <input
                type="range"
                min="3.00"
                max="8.00"
                step="0.50"
                value={driverBasePay}
                onChange={(e) => setDriverBasePay(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>
            <div>
              <label className="block text-stone-400 mb-1">
                Driver Shop Bonus: <strong className="text-white">${driverShopBonus.toFixed(2)}</strong>
              </label>
              <input
                type="range"
                min="1.50"
                max="6.00"
                step="0.50"
