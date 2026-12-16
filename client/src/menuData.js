// Authentic Bengali food items with high quality Unsplash photography & realistic INR prices
export const dishes = [
  // Rice
  {
    name: 'White Rice',
    category: 'Rice',
    description: 'A comforting bowl of fragrant, fluffy steamed white rice, a staple of every Bengali meal.',
    price: 99,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Basmati Rice',
    category: 'Rice',
    description: 'Aromatic long-grain aged basmati rice, slow-steamed to perfection with subtle cardamom.',
    price: 139,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Fried Rice',
    category: 'Rice',
    description: 'Bengali style wok-tossed fried rice with finely diced garden vegetables, raisins, and mild spices.',
    price: 189,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Pulao',
    category: 'Rice',
    description: 'Golden sweet-savoury Basanti Pulao infused with saffron, cashew nuts, and golden raisins.',
    price: 249,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Veg Pulao',
    category: 'Rice',
    description: 'Fragrant basmati rice gently cooked with fresh green peas, carrots, beans, and whole ghee spices.',
    price: 199,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Chicken Biryani',
    category: 'Rice',
    description: 'Kolkata-style dum biryani with succulent chicken, spiced boiled egg, and signature melt-in-mouth potato.',
    price: 329,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Mutton Biryani',
    category: 'Rice',
    description: 'Heritage Kolkata mutton biryani simmered with fragrant basmati, aromatic meetha atar, egg, and potato.',
    price: 429,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Prawn Pulao',
    category: 'Rice',
    description: 'Delicate tiger prawns folded into aromatic ghee-seasoned basmati rice with whole spices.',
    price: 389,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    featured: false
  },

  // Bread
  {
    name: 'Tandoori Naan',
    category: 'Bread',
    description: 'Traditional clay-oven baked flatbread with a smoky, crisp exterior and soft interior.',
    price: 59,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Butter Naan',
    category: 'Bread',
    description: 'Warm, fluffy tandoor-baked naan generously brushed with melted dairy butter.',
    price: 69,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Garlic Naan',
    category: 'Bread',
    description: 'Tandoor-baked naan infused with minced fresh garlic, coriander, and golden butter.',
    price: 79,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Paratha',
    category: 'Bread',
    description: 'Golden pan-fried whole wheat paratha with crisp flaky layers, ideal with curry.',
    price: 49,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Lachha Paratha',
    category: 'Bread',
    description: 'Multi-layered spiral paratha pan-fried in desi ghee to a crisp, golden crust.',
    price: 69,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Roti',
    category: 'Bread',
    description: 'Freshly puffed whole wheat tawa roti, light and wholesome.',
    price: 29,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Bhatura',
    category: 'Bread',
    description: 'Deep-fried puffed leavened bread, soft on the inside with a golden crispy exterior.',
    price: 69,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Kachori',
    category: 'Bread',
    description: 'Crisp Bengali Koraishutir (Green Peas) stuffed puri fried in pure ghee.',
    price: 79,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Luchi',
    category: 'Bread',
    description: 'Classic puffed white-flour Bengali puris, soft, airy, and fried golden.',
    price: 69,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=800&q=80',
    featured: true
  },

  // Curries (Non-Veg)
  {
    name: 'Chicken Curry',
    category: 'Curries (Non-Veg)',
    description: 'Homestyle Bengali chicken curry cooked with tender chicken pieces, potatoes, and onion-ginger gravy.',
    price: 289,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Chilli Chicken',
    category: 'Curries (Non-Veg)',
    description: 'Kolkata Tangra-style Indo-Chinese chicken tossed with bell peppers, onions, and green chillies.',
    price: 299,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Chicken Kasha',
    category: 'Curries (Non-Veg)',
    description: 'Chicken slow-braised in a thick, semi-dry caramelized onion, garlic, and mustard oil masala.',
    price: 319,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Mutton Curry',
    category: 'Curries (Non-Veg)',
    description: 'Traditional Sunday Bengali mutton curry with large potatoes in a deeply fragrant, light gravy.',
    price: 399,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Mutton Kasha',
    category: 'Curries (Non-Veg)',
    description: 'Slow-cooked tender goat meat in a rich, dark roasted spice and caramelized onion reduction.',
    price: 429,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Kosha Mangsho',
    category: 'Curries (Non-Veg)',
    description: 'Iconic Bengali celebration delicacy: slow-roasted mutton in dark, aromatic, clingy spices.',
    price: 449,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Chicken Rezala',
    category: 'Curries (Non-Veg)',
    description: 'Royal Mughlai-Bengali chicken stew cooked in a velvety white yoghurt, poppy seed, and cashew sauce.',
    price: 339,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
    featured: false
  },

  // Veg Curries
  {
    name: 'Aloo Posto',
    category: 'Veg Curries',
    description: 'Diced potatoes gently sauteed in a lush, nutty poppy seed (posto) paste and green chillies.',
    price: 189,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Shukto',
    category: 'Veg Curries',
    description: 'Traditional bittersweet Bengali starter curry with raw banana, bitter gourd, drumsticks, and bori.',
    price: 199,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Cholar Dal',
    category: 'Veg Curries',
    description: 'Chana dal cooked with coconut bites, ginger, ghee, and whole spices, traditionally served with Luchi.',
    price: 159,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Aloo Gobi',
    category: 'Veg Curries',
    description: 'Potatoes and tender cauliflower florets cooked with cumin, ginger, and turmeric.',
    price: 189,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Paneer Butter Masala',
    category: 'Veg Curries',
    description: 'Soft cottage cheese cubes in a silky, rich tomato, cream, and butter gravy.',
    price: 269,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Dhokar Dalna',
    category: 'Veg Curries',
    description: 'Spiced lentil cakes fried and simmered in a comforting ginger-cumin curry.',
    price: 219,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Begun Bhaja',
    category: 'Veg Curries',
    description: 'Thick aubergine rounds marinated in turmeric & salt, shallow-fried golden in mustard oil.',
    price: 169,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=800&q=80',
    featured: false
  },

  // Fish (Bengali special)
  {
    name: 'Machher Jhol',
    category: 'Fish (Bengali special)',
    description: 'Fresh freshwater carp (Rui/Katla) in a light, comforting turmeric, cumin, and potato broth.',
    price: 329,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Ilish Bhapa',
    category: 'Fish (Bengali special)',
    description: 'Prime Hilsa fish steamed in a pungent yellow mustard paste, green chillies, and pure mustard oil.',
    price: 499,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Chingri Malai Curry',
    category: 'Fish (Bengali special)',
    description: 'Succulent Golda/Bagda prawns simmered in a creamy, mild coconut milk curry with whole spices.',
    price: 429,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Doi Maach',
    category: 'Fish (Bengali special)',
    description: 'Fish steaks gently simmered in a silky, mildly spiced curd and onion gravy.',
    price: 359,
    isVeg: false,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    featured: false
  },

  // Desserts / Mishti
  {
    name: 'Rosogolla',
    category: 'Desserts / Mishti',
    description: 'Spongy, snow-white fresh chhena balls soaked in a light, fragrant cardamom sugar syrup.',
    price: 99,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Sandesh',
    category: 'Desserts / Mishti',
    description: 'Delicate hand-kneaded chhena sweet flavoured with Nolen Gur (date palm jaggery) or cardamom.',
    price: 109,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Mishti Doi',
    category: 'Desserts / Mishti',
    description: 'Traditional earthen-pot slow-fermented sweet yoghurt with caramelized milk notes.',
    price: 119,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    featured: true
  },
  {
    name: 'Payesh',
    category: 'Desserts / Mishti',
    description: 'Creamy Govindobhog rice pudding simmered in milk, date palm jaggery, and fried cashews.',
    price: 139,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Gulab Jamun',
    category: 'Desserts / Mishti',
    description: 'Warm, melt-in-mouth golden milk-solid dumplings soaked in rose-infused sugar syrup.',
    price: 99,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Chomchom',
    category: 'Desserts / Mishti',
    description: 'Classic dense Bengali sweet made of cottage cheese, rolled in mawa and pistachios.',
    price: 119,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    featured: false
  },

  // Beverages
  {
    name: 'Cha (Bengali tea)',
    category: 'Beverages',
    description: 'Strong, aromatic earthen-cup (kulhad) milk tea brewed with crushed ginger and cardamom.',
    price: 49,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Lassi',
    category: 'Beverages',
    description: 'Thick, chilled sweet curd lassi topped with malai, crushed pistachios, and rose syrup.',
    price: 89,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Thandai',
    category: 'Beverages',
    description: 'Refreshing chilled milk infused with saffron, melon seeds, almonds, and aromatic spices.',
    price: 119,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Aam Panna',
    category: 'Beverages',
    description: 'Refreshing summer drink made from roasted raw green mangoes, mint, black salt, and cumin.',
    price: 79,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    featured: false
  },
  {
    name: 'Cold Coffee',
    category: 'Beverages',
    description: 'Rich, creamy iced coffee blended with dark cocoa and topped with smooth milk foam.',
    price: 109,
    isVeg: true,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    featured: false
  }
];

export const fallbackMenu = dishes.map((dish, index) => ({
  _id: `sample-${index + 1}`,
  ...dish,
  available: true
}));
