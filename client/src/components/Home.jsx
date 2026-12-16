import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Flame, Leaf, CookingPot, Sparkles, ArrowDown, ArrowRight, Fish } from 'lucide-react';
import { DishCard } from './DishCard.jsx';

const categories = [
  'All',
  'Rice',
  'Bread',
  'Curries (Non-Veg)',
  'Veg Curries',
  'Fish (Bengali special)',
  'Desserts / Mishti',
  'Beverages',
];

export function Home({ menu, loading, category, setCategory, search, setSearch, add, onBrowse, apiAvailable }) {
  const filtered = useMemo(() => {
    return menu.filter((item) => {
      const matchCategory = category === 'All' || item.category === category;
      const matchSearch =
        !search ||
        `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [menu, category, search]);

  return (
    <>
      {/* Hero Section with Aesthetic Bengali Heritage Theme */}
      <section className="hero" id="story">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> Bonedi Heshel · বনেদি হেঁশেল
          </span>
          <h1>
            Authentic Flavours<br />
            of <em>Bengal.</em>
          </h1>
          <p>
            Experience heritage recipes from Kolkata aristocratic households — slow-cooked in mustard oil, ghee, and whole spices with love.
          </p>
          <div className="hero-button-group">
            <a className="button button-primary" href="#menu">
              Explore Our Menu <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-note">
            <span className="note-avatars">✿ 🌾 ✿</span>
            <span>
              <strong>100% Authentic Bengali Cuisine</strong> · Prepared Fresh Daily
            </span>
          </div>
        </div>

        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1200&q=88"
            alt="Authentic Bengali Biryani and Curries"
          />
          <span className="image-caption">
            <span>✦</span>
            <span>
              Heritage Kitchen<br />
              <strong>Est. Kolkata</strong>
            </span>
          </span>
          <div className="hero-stamp">
            EST.<br />
            <b>KOLKATA</b>
          </div>
        </div>

        <div className="hero-ornament" aria-hidden="true">
          ❊
        </div>
      </section>

      {/* Promise Strip */}
      <section className="promise-strip">
        <div>
          <Leaf />
          <span>Pure Mustard Oil & Ghee</span>
        </div>
        <i />
        <div>
          <CookingPot />
          <span>Heritage Slow Cooking</span>
        </div>
        <i />
        <div>
          <Sparkles />
          <span>No Artificial Preservatives</span>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-section" id="menu">
        {!apiAvailable && (
          <p className="service-notice" role="status">
            Showing sample offline menu. Start MongoDB to enable full user sessions and online ordering.
          </p>
        )}

        <div className="section-heading">
          <div>
            <span className="eyebrow">A Taste of Heritage</span>
            <h2>
              Explore <em>Bengali Delicacies</em>
            </h2>
          </div>

          <label className="search-box">
            <Search size={17} />
            <input
              aria-label="Search menu"
              placeholder="Search biryani, ilish, kosha..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </label>
        </div>

        {/* Category Scroller */}
        <div className="category-scroller">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              className={`category-pill ${category === name ? 'active' : ''}`}
            >
              {name.includes('Fish') && <Fish size={14} />} {name}
              {name === 'All' && <span>({menu.length})</span>}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        {loading ? (
          <div className="dish-grid">
            {Array.from({ length: 6 }).map((_, index) => (
              <div className="skeleton-card" key={index}>
                <div />
                <span />
                <i />
              </div>
            ))}
          </div>
        ) : filtered.length ? (
          <motion.div layout className="dish-grid">
            <AnimatePresence>
              {filtered.map((item) => (
                <DishCard key={item._id} item={item} add={add} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="no-results">
            <span>🍃</span>
            <h3>No dishes found under "{search || category}"</h3>
            <p>Try searching for another dish or clearing filters.</p>
            <button
              className="text-button"
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="menu-bottom-note">
          <span>✳</span> All dishes are prepared hot and fresh upon order. <span>✳</span>
        </div>
      </section>

      {/* Closing Callout Section */}
      <section className="closing-note">
        <span className="eyebrow">Experience Bonedi Heshel</span>
        <h2>
          Bring Bengal’s finest feasts<br />
          <em>to your dining table.</em>
        </h2>
        <button className="button button-cream" onClick={onBrowse}>
          View Full Menu <ArrowRight size={16} />
        </button>
        <span className="closing-flower">✿</span>
      </section>
    </>
  );
}
