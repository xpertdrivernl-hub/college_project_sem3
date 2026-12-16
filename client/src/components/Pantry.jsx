import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, Clock3, ArrowRight, Utensils, Home, RefreshCw, Send, CheckCircle2 } from 'lucide-react';
import { io } from 'socket.io-client';
import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const SOCKET_ORIGIN = API.replace(/\/api\/?$/, '');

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

const formatDate = (date) =>
  new Date(date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export function Pantry({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [noteInputs, setNoteInputs] = useState({});

  const refresh = useCallback(async () => {
    try {
      const data = await http(`/orders/pantry${showAll ? '?all=true' : ''}`, {}, user.token);
      setOrders(data.orders || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [user.token, showAll]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, 10000);
    const socket = io(SOCKET_ORIGIN, { auth: { token: user.token } });

    socket.on('order:new', (newOrder) => {
      toast.info(`🔔 New Order Received #${newOrder._id.slice(-6).toUpperCase()}!`);
      refresh();
    });

    socket.on('order:updated', () => {
      refresh();
    });

    return () => {
      clearInterval(interval);
      socket.disconnect();
    };
  }, [refresh, user.token]);

  async function updateStatus(order, nextStatus) {
    if (!nextStatus) return;
    try {
      const data = await http(
        `/orders/${order._id}/status`,
        { method: 'PATCH', body: { status: nextStatus, note: noteInputs[order._id] || '' } },
        user.token
      );
      toast.success(`Order #${order._id.slice(-6).toUpperCase()} moved to ${nextStatus.replaceAll('-', ' ')}`);
      setNoteInputs((prev) => ({ ...prev, [order._id]: '' }));
      refresh();
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function addKitchenNote(order) {
    const note = noteInputs[order._id]?.trim();
    if (!note) {
      toast.info('Write a note for the customer first.');
      return;
    }
    try {
      await http(`/orders/${order._id}/status`, { method: 'PATCH', body: { note } }, user.token);
      setNoteInputs((prev) => ({ ...prev, [order._id]: '' }));
      toast.success('Customer update sent.');
      refresh();
    } catch (error) {
      toast.error(error.message);
    }
  }

  const getNextStatus = (order) => {
    if (order.status === 'queued') return 'preparing';
    if (order.status === 'preparing') return 'ready';
    if (order.status === 'ready') {
      return order.deliveryType === 'dine-in' ? 'served' : 'out-for-delivery';
    }
    if (order.status === 'out-for-delivery') return 'delivered';
    return null;
  };

  const getNextButtonLabel = (order) => {
    if (order.status === 'queued') return 'Mark Preparing (Start Cooking)';
    if (order.status === 'preparing') return 'Mark Ready (Plating Done)';
    if (order.status === 'ready') {
      return order.deliveryType === 'dine-in' ? 'Serve to Table' : 'Dispatch for Delivery';
    }
    if (order.status === 'out-for-delivery') return 'Mark Delivered';
    return 'Order Completed';
  };

  return (
    <main className="subpage pantry-page">
      <div className="page-title pantry-title">
        <span className="eyebrow">
          <span className="live-dot" /> Kitchen & Pantry Operations Board
        </span>
        <h1>
          Bong Food <em>Pantry System</em>
        </h1>
        <p>Live kitchen management for staff, chefs, and restaurant managers.</p>

        <div className="pantry-controls">
          <span className="polling-note">
            <span /> Live Socket.IO Updates On
          </span>
          <button className="button button-outline" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show Active Orders Only' : 'Show All Order History'}
          </button>
          <button className="button button-outline" onClick={refresh} title="Refresh">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="dish-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="skeleton-card" key={i}>
              <div />
              <span />
              <i />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <span>👨‍🍳</span>
          <h2>All kitchen orders completed.</h2>
          <p>The pantry is clear! New incoming orders will appear here automatically.</p>
        </div>
      ) : (
        <div className="pantry-grid">
          <AnimatePresence>
            {orders.map((order) => {
              const nextStatus = getNextStatus(order);

              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="pantry-card"
                  key={order._id}
                >
                  <div className="pantry-card-top">
                    <div>
                      <span className="order-number">ORDER #{order._id.slice(-6).toUpperCase()}</span>
                      <h2>
                        {order.deliveryType === 'dine-in' ? (
                          <>
                            <Utensils size={18} className="pantry-icon" /> Table {order.tableNumber}
                          </>
                        ) : (
                          <>
                            <Home size={18} className="pantry-icon" /> Home Delivery
                          </>
                        )}
                      </h2>
                    </div>
                    <span className={`status-tag status-${order.status}`}>
                      {order.status.replaceAll('-', ' ')}
                    </span>
                  </div>

                  <div className="pantry-meta">
                    <span>
                      Customer: <strong>{order.user?.name || 'Guest'}</strong> ({order.phone})
                    </span>
                    <span>
                      <Clock3 size={13} /> {formatDate(order.createdAt)}
                    </span>
                  </div>

                  {/* Ordered Dish Items */}
                  <ul className="pantry-items">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        <span>
                          <b>{item.quantity}×</b> {item.name}
                        </span>
                        <span className={`food-mark mini ${item.isVeg ? 'veg' : 'nonveg'}`}>
                          <i />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Customer Note */}
                  {order.customerNote && (
                    <div className="customer-note">
                      <strong>Customer Special Note:</strong>
                      <p>“{order.customerNote}”</p>
                    </div>
                  )}

                  {/* Home Delivery Address */}
                  {order.deliveryType === 'home-delivery' && order.address && (
                    <p className="address-line">
                      <strong>Delivery Address:</strong> {order.address}
                    </p>
                  )}

                  {/* Progress Tracker Bar */}
                  <div className="progress-wrap">
                    <div className="progress-heading">
                      <span>Kitchen Cooking Progress</span>
                      <strong>{order.progress}%</strong>
                    </div>
                    <div className="progress-track">
                      <div style={{ width: `${order.progress}%` }} />
                    </div>
                    <div className="progress-caption">
                      <span>Queued (10%)</span>
                      <span>Cooking (45%)</span>
                      <span>Ready (80%)</span>
                      <span>Served/Dispatched (100%)</span>
                    </div>
                  </div>

                  {/* Kitchen Note Entry Input */}
                  <div className="note-entry">
                    <input
                      value={noteInputs[order._id] || ''}
                      onChange={(e) => setNoteInputs({ ...noteInputs, [order._id]: e.target.value })}
                      placeholder="Send update note to customer (e.g. Cooking fish curry now)..."
                      maxLength={300}
                    />
                    <button onClick={() => addKitchenNote(order)} title="Send Note">
                      <Send size={15} />
                    </button>
                  </div>

                  {/* Action Status Update Button */}
                  <button
                    className="button button-primary full-button"
                    disabled={!nextStatus}
                    onClick={() => updateStatus(order, nextStatus)}
                  >
                    {getNextButtonLabel(order)} <ArrowRight size={16} />
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}
