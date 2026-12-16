import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, ArrowRight, KeyRound } from 'lucide-react';
import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const http = async (path, options = {}) => {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
};

export function AuthDialog({ mode, onClose, onMode, onSuccess }) {
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());

    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const data = await http(endpoint, { method: 'POST', body });
      onSuccess(data);
      onClose();
      toast.success(`Welcome back, ${data.user.name.split(' ')[0]}! (${data.user.role.toUpperCase()})`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  function fillDemo(email, pass) {
    const emailInput = document.getElementById('auth-email-input');
    const passInput = document.getElementById('auth-pass-input');
    if (emailInput) emailInput.value = email;
    if (passInput) passInput.value = pass;
  }

  return createPortal(
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.section
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="dialog auth-dialog"
      >
        <button className="close-button" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <span className="eyebrow">A Seat at Our Table</span>
        <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="muted">Experience Bengal's finest delicacies and real-time order tracking.</p>

        <form onSubmit={submit} className="form-stack">
          {mode === 'register' && (
            <label>
              Your Name <span className="req">*</span>
              <input name="name" autoComplete="name" required placeholder="e.g. Subhojit Mukherjee" />
            </label>
          )}

          <label>
            Email Address <span className="req">*</span>
            <input
              id="auth-email-input"
              name="email"
              autoComplete="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password <span className="req">*</span>
            <input
              id="auth-pass-input"
              name="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              type="password"
              minLength="8"
              required
              placeholder="At least 8 characters"
            />
          </label>

          {mode === 'register' && (
            <label>
              Phone Number <span className="optional">(optional)</span>
              <input name="phone" type="tel" placeholder="e.g. 9876543210" />
            </label>
          )}

          <button className="button button-primary full-button" disabled={busy}>
            {busy ? 'Verifying Session…' : mode === 'login' ? 'Sign In' : 'Create Account'}
            <ArrowRight size={17} />
          </button>
        </form>

        {mode === 'login' && (
          <div className="demo-accounts-box">
            <span className="demo-title">
              <KeyRound size={12} /> College Project Quick Demo Accounts (password: <code>password123</code>):
            </span>
            <div className="demo-chips">
              <button
                type="button"
                className="demo-chip"
                onClick={() => fillDemo('admin@bongfood.com', 'password123')}
              >
                Admin
              </button>
              <button
                type="button"
                className="demo-chip"
                onClick={() => fillDemo('chef@bongfood.com', 'password123')}
              >
                Chef
              </button>
              <button
                type="button"
                className="demo-chip"
                onClick={() => fillDemo('staff@bongfood.com', 'password123')}
              >
                Staff
              </button>
              <button
                type="button"
                className="demo-chip"
                onClick={() => fillDemo('customer@bongfood.com', 'password123')}
              >
                Customer
              </button>
            </div>
          </div>
        )}

        <p className="switch-auth">
          {mode === 'login' ? "Don't have an account?" : 'Already registered?'}{' '}
          <button type="button" onClick={() => onMode(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Create new account' : 'Sign in here'}
          </button>
        </p>
      </motion.section>
    </div>,
    document.body
  );
}
