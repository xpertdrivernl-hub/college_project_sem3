import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, Utensils, Home, Clock3 } from 'lucide-react';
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

export function OrdersPage({ user, onTrack, onLogin }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) return;
    try {
      const data = await http('/orders/mine', {}, user.token);
      setOrders(data.orders || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!user?.token) return;
    const socket = io(SOCKET_ORIGIN, { auth: { token: user.token } });
    socket.on('order:updated', () => {
      refresh();
    });
    return () => socket.disconnect();
  }, [user, refresh]);

  if (!user) {
    return (
      <main className="subpage">
        <div className="empty-state">
          <span>✿</span>
          <h2>Sign in to view your order history.</h2>
          <p>Track your active kitchen orders and past Bengali feasts in real-time.</p>
          <button className="button button-primary" onClick={onLogin}>
            Sign In <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="subpage">
      <div className="page-title">
        <span className="eyebrow">Your Culinary History</span>
        <h1>Order History & Tracking</h1>
        <p>Live status updates for your dine-in and home delivery orders.</p>
      </div>

      {loading ? (
        <p className="muted">Retrieving your order history...</p>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <span>🍽</span>
          <h2>No past orders found.</h2>
          <p>Explore our menu and place your first authentic Bengali meal!</p>
          <Link className="button button-primary" to="/#menu">
            Explore Menu <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          <AnimatePresence>
            {orders.map((order) => (
              <motion.button
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="order-history-card"
                key={order._id}
                onClick={() => onTrack(order)}
              >
                <span className="order-icon">
                  <ShoppingBag />
                </span>

                <div className="order-history-copy">
                  <strong>ORDER #{order._id.slice(-6).toUpperCase()}</strong>
                  <span>
                    <Clock3 size={12} /> {formatDate(order.createdAt)} · {order.items.length} Dish
                    {order.items.length > 1 ? 'es' : ''} ·{' '}
                    {order.deliveryType === 'dine-in'
                      ? `Table ${order.tableNumber}`
                      : 'Home Delivery'}
                  </span>
                  <small>{order.items.map((r) => `${r.quantity}× ${r.name}`).join(' · ')}</small>
                </div>

                <div className="order-state">
                  <span className={`status-tag status-${order.status}`}>
                    {order.status.replaceAll('-', ' ')}
                  </span>
                  <strong>₹{order.total}</strong>
                </div>

                <ArrowRight size={18} />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}
