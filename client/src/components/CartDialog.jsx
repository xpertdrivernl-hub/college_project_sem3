import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ArrowRight, ArrowLeft, ShoppingBag, Utensils, Home, Phone, FileText, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';

const money = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const http = async (path, options = {}, token = '') => {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
};

export function CartDialog({ items, setItems, close, user, askAuth, onOrder, apiAvailable }) {
  const [checkout, setCheckout] = useState(false);
  const [deliveryType, setDeliveryType] = useState('home-delivery');
  const [busy, setBusy] = useState(false);

  const total = items.reduce((sum, row) => sum + row.price * row.quantity, 0);

  const changeQuantity = (id, amount) => {
    setItems((current) =>
      current
        .map((row) => (row._id === id ? { ...row, quantity: row.quantity + amount } : row))
        .filter((row) => row.quantity > 0)
    );
  };

  async function placeOrder(event) {
    event.preventDefault();
    if (!apiAvailable) {
      toast.error('Ordering requires backend API and MongoDB to be running.');
      return;
    }
    if (!user) {
      toast.info('Please sign in first to complete your checkout.');
      askAuth('login');
      return;
    }

    const form = new FormData(event.currentTarget);
    const phone = form.get('phone')?.toString().trim();
    const customerNote = form.get('customerNote')?.toString().trim();
    const tableNumber = form.get('tableNumber')?.toString().trim();
    const address = form.get('address')?.toString().trim();

    if (deliveryType === 'dine-in' && !tableNumber) {
      toast.error('Please enter your table number for Dine-in.');
      return;
    }
    if (deliveryType === 'home-delivery' && !address) {
      toast.error('Please enter your full delivery address.');
      return;
    }
    if (!phone) {
      toast.error('Please enter a valid contact phone number.');
      return;
    }

    const body = {
      items: items.map((item) => ({ menuItemId: item._id, quantity: item.quantity })),
      deliveryType,
      phone,
      customerNote,
    };

    if (deliveryType === 'dine-in') body.tableNumber = tableNumber;
    else body.address = address;

    setBusy(true);
    try {
      const data = await http('/orders', { method: 'POST', body }, user.token);
      setItems([]);
      onOrder(data.order);
      close();
      toast.success('🎉 Your order has been placed successfully & sent to the Bong Food Kitchen!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <motion.section
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="dialog cart-dialog"
      >
        <button className="close-button" onClick={close} aria-label="Close">
          <X size={18} />
        </button>

        <span className="eyebrow">Made with love & heritage spices</span>
        <h2>{checkout ? 'Choose Delivery Mode' : 'Your Order Bag'}</h2>

        {!checkout ? (
          <>
            {items.length === 0 ? (
              <div className="empty-cart">
                <span>🍚</span>
                <h3>Your food bag is empty.</h3>
                <p>Explore our authentic Bengali menu and add dishes to get started.</p>
                <button className="button button-outline" onClick={close}>
                  Explore Bengali Menu <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-lines">
                  {items.map((item) => (
                    <div className="cart-line" key={item._id}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-line-copy">
                        <strong>{item.name}</strong>
                        <span>{money(item.price)} each</span>
                      </div>
                      <div className="quantity">
                        <button onClick={() => changeQuantity(item._id, -1)} aria-label="Decrease quantity">
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item._id, 1)} aria-label="Increase quantity">
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="total-row">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <strong>{money(total)}</strong>
                </div>

                <button className="button button-primary full-button" onClick={() => setCheckout(true)}>
                  Proceed to Delivery & Checkout <ArrowRight size={17} />
                </button>
                <p className="fine-print">All taxes and GST included in listed prices.</p>
              </>
            )}
          </>
        ) : (
          <form onSubmit={placeOrder} className="form-stack checkout-form">
            {/* Dual Delivery Mode Toggle */}
            <div className="delivery-toggle">
              <button
                type="button"
                className={deliveryType === 'home-delivery' ? 'selected' : ''}
                onClick={() => setDeliveryType('home-delivery')}
              >
                <Home size={14} /> Home Delivery
              </button>
              <button
                type="button"
                className={deliveryType === 'dine-in' ? 'selected' : ''}
                onClick={() => setDeliveryType('dine-in')}
              >
                <Utensils size={14} /> Dine-in / Table
              </button>
            </div>

            {!apiAvailable && (
              <p className="service-notice" role="status">
                ⚠️ Backend API or MongoDB is currently offline. Start the server to place live orders.
              </p>
            )}

            {deliveryType === 'dine-in' ? (
              <label>
                Table Number <span className="req">*</span>
                <input name="tableNumber" required placeholder="e.g. Table 04" />
              </label>
            ) : (
              <label>
                Full Delivery Address <span className="req">*</span>
                <textarea
                  name="address"
                  rows="2"
                  required
                  placeholder="House/Flat No., Street, Locality, City, Landmark"
                />
              </label>
            )}

            <label>
              Contact Phone Number <span className="req">*</span>
              <input
                name="phone"
                type="tel"
                defaultValue={user?.phone || ''}
                required
                placeholder="10-digit mobile number for order updates"
              />
            </label>

            <label>
              Special Kitchen Notes <span className="optional">(optional)</span>
              <textarea
                name="customerNote"
                rows="2"
                maxLength="500"
                placeholder="e.g. Less spicy, extra lemon, or specific allergies."
              />
            </label>

            <div className="total-row">
              <span>Total Payable</span>
              <strong>{money(total)}</strong>
            </div>

            <button className="button button-primary full-button" disabled={busy}>
              {busy
                ? 'Sending to Kitchen…'
                : user
                ? 'Confirm & Place Order'
                : 'Sign In to Place Order'}
              <ArrowRight size={17} />
            </button>

            <button type="button" className="back-link" onClick={() => setCheckout(false)}>
              <ArrowLeft size={14} /> Back to Bag
            </button>
          </form>
        )}
      </motion.section>
    </div>
  );
}
