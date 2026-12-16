import React from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

const formatDate = (date) =>
  new Date(date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export function OrderDetails({ order, close }) {
  const isHome = order.deliveryType === 'home-delivery';
  const stages = isHome
    ? ['queued', 'preparing', 'ready', 'out-for-delivery', 'delivered']
    : ['queued', 'preparing', 'ready', 'served'];

  const stageLabels = {
    queued: 'Queued',
    preparing: 'Cooking',
    ready: 'Ready',
    'out-for-delivery': 'Out for Delivery',
    served: 'Served at Table',
    delivered: 'Delivered',
  };

  const currentIndex = stages.indexOf(order.status);
  const currentStageLabel = stageLabels[order.status] || order.status;

  return createPortal(
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <motion.section
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="dialog order-dialog"
      >
        <button className="close-button" onClick={close} aria-label="Close">
          <X size={18} />
        </button>

        <span className="eyebrow">Live Kitchen Tracker</span>
        <h2>Order Status: {currentStageLabel}</h2>
        <p className="muted">
          Order <strong>#{order._id.slice(-6).toUpperCase()}</strong> ·{' '}
          {order.deliveryType === 'dine-in' ? `Table ${order.tableNumber}` : `Home Delivery (${order.phone})`}
        </p>

        <div className="progress-wrap">
          <div className="progress-heading">
            <span>Cooking & Fulfillment Progress</span>
            <strong>{order.progress || 10}%</strong>
          </div>
          <div className="progress-track">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${order.progress || 10}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
        </div>

        <div className="stage-list">
          {stages.map((stage, index) => {
            const isComplete = index <= currentIndex;
            return (
              <div key={stage} className={`stage ${isComplete ? 'complete' : ''}`}>
                <span>{index < currentIndex ? <Check size={12} /> : index + 1}</span>
                <small>{stageLabels[stage]}</small>
              </div>
            );
          })}
        </div>

        <div className="order-summary-box">
          <h3>Items in Order</h3>
          <ul>
            {order.items.map((item, idx) => (
              <li key={idx}>
                <span>
                  <strong>{item.quantity}x</strong> {item.name}
                </span>
                <span>₹{item.unitPrice * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="summary-total">
            <span>Total Amount Paid</span>
            <strong>₹{order.total}</strong>
          </div>
        </div>

        <div className="updates">
          <h3>Chef & Kitchen Log</h3>
          {(order.updates || []).length === 0 ? (
            <p className="muted">Kitchen status updates will appear here in real-time.</p>
          ) : (
            [...order.updates].reverse().map((update, index) => (
              <div className="update-line" key={index}>
                <span className="update-dot" />
                <div>
                  <p>{update.message}</p>
                  <small>
                    {formatDate(update.createdAt)} {update.author ? `• ${update.author}` : ''}
                  </small>
                </div>
              </div>
            ))
          )}
        </div>

        <button className="button button-outline full-button" onClick={close}>
          Close Tracking View
        </button>
      </motion.section>
    </div>,
    document.body
  );
}
