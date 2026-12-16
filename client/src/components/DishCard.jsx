import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame, Sparkles } from 'lucide-react';

const money = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

export function DishCard({ item, add }) {
  const [imgError, setImgError] = useState(false);
  const fallbackImg = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="dish-card"
    >
      <div className="dish-photo">
        <img
          src={imgError ? fallbackImg : item.image}
          alt={item.name}
          loading="lazy"
          onError={() => setImgError(true)}
        />

        {/* Veg / Non-Veg Indicator Badge */}
        <span
          className={`food-mark ${item.isVeg ? 'veg' : 'nonveg'}`}
          title={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
        >
          <i />
        </span>

        {/* Featured Tag */}
        {item.featured && (
          <span className="popular-tag">
            <Flame size={12} /> BONG FAVOURITE
          </span>
        )}

        {/* Price Badge over image */}
        <div className="card-price-tag">
          {money(item.price)}
        </div>
      </div>

      <div className="dish-info">
        <div className="dish-title-row">
          <h3>{item.name}</h3>
        </div>

        <p>{item.description}</p>

        <div className="dish-foot">
          <span className="category-label">
            <Sparkles size={11} className="cat-sparkle" /> {item.category}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="add-button"
            onClick={() => add(item)}
          >
            <Plus size={15} /> Add to Bag
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
