import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ChefHat, Settings, UserCheck, LogOut, UtensilsCrossed } from 'lucide-react';

export function Header({ user, cartCount, onCart, onAuth, signOut }) {
  const location = useLocation();
  const isPantry = location.pathname === '/pantry';
  const isManage = location.pathname === '/manage';
  const isOrders = location.pathname === '/orders';

  const canManage = user && ['staff', 'chef', 'admin'].includes(user.role);

  return (
    <header className="topbar">
      <Link to="/" className="brand" aria-label="Bonedi Heshel home">
        <div className="brand-mark">
          <UtensilsCrossed size={22} color="#fff7e8" />
        </div>
        <span className="brand-copy">
          Bonedi Heshel
          <small>বনেদি হেঁশেল · BONG FOOD</small>
        </span>
      </Link>

      <nav className="nav-links">
        <Link to="/" className={location.pathname === '/' && !location.hash ? 'active-nav' : ''}>
          Our Menu
        </Link>

        {user && (
          <Link to="/orders" className={isOrders ? 'active-nav' : ''}>
            My Orders
          </Link>
        )}

        {canManage && (
          <Link to="/pantry" className={`pantry-nav-badge ${isPantry ? 'active-nav' : ''}`}>
            <ChefHat size={14} /> Pantry / Kitchen
          </Link>
        )}

        {user?.role === 'admin' && (
          <Link to="/manage" className={isManage ? 'active-nav' : ''}>
            <Settings size={14} /> Manage Menu
          </Link>
        )}
      </nav>

      <div className="nav-actions">
        {user ? (
          <div className="user-badge-wrap">
            <span className="welcome">
              <UserCheck size={14} className="user-icon" />
              <span>
                {user.name.split(' ')[0]} <small>({user.role})</small>
              </span>
            </span>
            <button className="text-button signOut-btn" onClick={signOut} title="Sign Out">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        ) : (
          <button className="text-button signIn-btn" onClick={() => onAuth('login')}>
            Sign in / Register
          </button>
        )}

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="cart-trigger"
          aria-label="Open cart"
          onClick={onCart}
        >
          <ShoppingBag size={18} />
          <span>Bag</span>
          {cartCount > 0 && <b className="cart-badge">{cartCount}</b>}
        </motion.button>
      </div>
    </header>
  );
}
