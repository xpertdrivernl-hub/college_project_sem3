import React, { useCallback, useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useAuth } from './state.jsx';
import { fallbackMenu } from './menuData.js';
import { Header } from './components/Header.jsx';
import { Home } from './components/Home.jsx';
import { Pantry } from './components/Pantry.jsx';
import { CartDialog } from './components/CartDialog.jsx';
import { OrderDetails } from './components/OrderDetails.jsx';
import { AuthDialog } from './components/AuthDialog.jsx';
import { ManageMenu } from './components/ManageMenu.jsx';
import { OrdersPage } from './components/OrdersPage.jsx';
import { HelpPage, SupportPage, CareersPage, FeedbackPage } from './components/InfoPages.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const SOCKET_ORIGIN = API.replace(/\/api\/?$/, '');

const http = async (path, options = {}, token = '') => {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
};

function AccessDenied() {
  return (
    <main className="subpage">
      <div className="empty-state">
        <span>🔒</span>
        <h2>Kitchen Access Restricted</h2>
        <p>This operational dashboard is restricted to Staff, Chef, and Admin accounts.</p>
        <Link className="button button-primary" to="/">
          Return to Menu
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  const { user, token, signIn, signOut } = useAuth();
  const [menu, setMenu] = useState([]);
  const [apiAvailable, setApiAvailable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bong-cart')) || [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [authMode, setAuthMode] = useState('');
  const [activeOrder, setActiveOrder] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  const reload = useCallback(async () => {
    try {
      const data = await http('/menu');
      if (data.items?.length) {
        setMenu(data.items);
        setApiAvailable(true);
      } else {
        setMenu(fallbackMenu);
        setApiAvailable(false);
      }
    } catch {
      setMenu(fallbackMenu);
      setApiAvailable(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    localStorage.setItem('bong-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!token) return undefined;
    const socket = io(SOCKET_ORIGIN, { auth: { token } });
    socket.on('order:updated', (order) => {
      setActiveOrder((current) => (current?._id === order._id ? order : current));
    });
    return () => socket.disconnect();
  }, [token]);

  useEffect(() => {
    if (location.hash === '#menu') {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(item) {
    setCart((current) => {
      const found = current.find((row) => row._id === item._id);
      return found
        ? current.map((row) => (row._id === item._id ? { ...row, quantity: row.quantity + 1 } : row))
        : [...current, { ...item, quantity: 1 }];
    });
    toast.success(`Added "${item.name}" to your bag.`, { autoClose: 1800 });
  }

  function handleLogout() {
    signOut();
    toast.info('You have been signed out.');
  }

  function showMenu() {
    navigate('/#menu');
    setTimeout(() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }), 50);
  }

  const canManagePantry = user && ['staff', 'chef', 'admin'].includes(user.role);

  return (
    <div className="app-shell">
      <Header
        user={user}
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
        onAuth={setAuthMode}
        signOut={handleLogout}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              menu={menu}
              loading={loading}
              category={category}
              setCategory={setCategory}
              search={search}
              setSearch={setSearch}
              add={addToCart}
              onBrowse={showMenu}
              apiAvailable={apiAvailable}
            />
          }
        />
        <Route
          path="/orders"
          element={
            <OrdersPage
              user={user}
              onTrack={setActiveOrder}
              onLogin={() => setAuthMode('login')}
            />
          }
        />
        <Route
          path="/pantry"
          element={canManagePantry ? <Pantry user={user} /> : <AccessDenied />}
        />
        <Route
          path="/manage"
          element={user?.role === 'admin' ? <ManageMenu user={user} menu={menu} reload={reload} /> : <AccessDenied />}
        />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/feedback" element={<FeedbackPage user={user} />} />
        <Route
          path="*"
          element={
            <Home
              menu={menu}
              loading={loading}
              category={category}
              setCategory={setCategory}
              search={search}
              setSearch={setSearch}
              add={addToCart}
              onBrowse={showMenu}
              apiAvailable={apiAvailable}
            />
          }
        />
      </Routes>

      <footer className="footer">
        <Link to="/" className="brand footer-brand" aria-label="Bonedi Heshel home">
          <div className="brand-mark"><span>B</span></div>
          <span className="brand-copy">Bonedi Heshel<small>বনেদি হেঁশেল · BONG FOOD</small></span>
        </Link>
        <div className="footer-links">
          <Link to="/help">Help</Link>
          <Link to="/support">Support</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/feedback">Feedback</Link>
        </div>
        <p>Aristocratic Bengali Kitchen · Taste of Bengal, served with love.</p>
        <span>© {new Date().getFullYear()} Bonedi Heshel · College Project 3rd Sem</span>
      </footer>

      {cartOpen && (
        <CartDialog
          items={cart}
          setItems={setCart}
          close={() => setCartOpen(false)}
          user={user}
          askAuth={setAuthMode}
          onOrder={setActiveOrder}
          apiAvailable={apiAvailable}
        />
      )}

      {authMode && (
        <AuthDialog
          mode={authMode}
          onClose={() => setAuthMode('')}
          onMode={setAuthMode}
          onSuccess={signIn}
        />
      )}

      {activeOrder && (
        <OrderDetails order={activeOrder} close={() => setActiveOrder(null)} />
      )}

      <ToastContainer position="bottom-right" autoClose={3000} theme="light" newestOnTop closeOnClick />
    </div>
  );
}
