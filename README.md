# Bong Food · Bonedi Heshel (বনেদি হেঁশেল)

**Bonedi Heshel — Aristocratic Kitchen.** Taste of Bengal, served with love. Bong Food is a Bengali restaurant ordering, dual-delivery, and pantry kitchen-management application built with React, Vite, Express, MongoDB, Socket.IO, and Framer Motion. Its Bonedi Heshel identity celebrates heritage recipes from old Kolkata households, with custom terracotta-and-mustard visual theme and authentic Bengali delicacies.

---

## 🍽️ Key Features

### 1. Bengali Food Only (46 Authentic Dishes across 7 Categories)
- **Rice**: White Rice, Basmati Rice, Fried Rice, Pulao (Basanti Pulao), Veg Pulao, Kolkata Chicken Biryani, Mutton Biryani, Prawn Pulao.
- **Bread**: Tandoori Naan, Butter Naan, Garlic Naan, Paratha, Lachha Paratha, Roti, Bhatura, Koraishutir Kachori, Luchi.
- **Curries (Non-Veg)**: Chicken Curry, Chilli Chicken, Chicken Kasha, Mutton Curry, Mutton Kasha, Kosha Mangsho, Chicken Rezala.
- **Veg Curries**: Aloo Posto, Shukto, Cholar Dal, Aloo Gobi, Paneer Butter Masala, Dhokar Dalna, Begun Bhaja.
- **Fish (Bengali Special)**: Machher Jhol, Ilish Bhapa, Chingri Malai Curry, Doi Maach.
- **Desserts / Mishti**: Rosogolla, Sandesh, Mishti Doi, Payesh, Gulab Jamun, Chomchom.
- **Beverages**: Cha (Bengali tea), Lassi, Thandai, Aam Panna, Cold Coffee.
- Curated high-resolution food photography (Unsplash URLs), realistic INR (₹) prices, veg/non-veg indicator dots, and featured badges.

### 2. UI/UX — Aesthetic Bengali Heritage Theme
- Bengali cultural motifs: subtle alpana background patterns, terracotta seal, mustard accents, rounded cards, gradient price badges, soft shadows, and smooth hover animations via Framer Motion.
- Fully responsive across mobile, tablet, and desktop viewports.

### 3. 👨‍🍳 Pantry / Kitchen Management System (`/pantry`)
- Dedicated operational dashboard accessible only to `staff`, `chef`, and `admin` roles.
- Real-time updates powered by Socket.IO with automatic 10-second polling fallback.
- Live order status progression: **Queued (10%)** → **Cooking (45%)** → **Plating/Ready (80%)** → **Served / Out for Delivery (100%)**.
- Ability for kitchen staff/chefs to post updates/notes visible directly on the customer's order tracker.

### 4. 🚚 Dual Delivery Modes
- **Dine-in / Table Delivery**: Customer selects table number; order is routed to pantry and marked served when delivered to table.
- **Home Delivery**: Customer enters delivery address & phone number; status progresses through *Queued → Preparing → Ready → Out for Delivery → Delivered*.

### 5. Roles & Authentication
- JWT-based authentication with bcrypt password hashing.
- **Roles**: Customer, Staff, Chef, Admin.
- Protected routes: Pantry board (`/pantry`) for Staff/Chef/Admin, Menu Management (`/manage`) for Admin.

### 6. Additional Polish
- Persistent shopping bag stored in `localStorage`.
- Order history with live order tracking view (`/orders`).
- Category filters & search functionality.
- Toast notifications (React-Toastify).
- Skeleton loading states.

---

## 🔑 Quick Demo Login Credentials

For quick testing during college project demonstration, the seed script creates the following default accounts (Password: `password123`):

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@bongfood.com` | `password123` | Full access: Menu CRUD (`/manage`), Pantry (`/pantry`), Orders, Ordering |
| **Chef** | `chef@bongfood.com` | `password123` | Kitchen Pantry board (`/pantry`), Order status & note updates |
| **Staff** | `staff@bongfood.com` | `password123` | Kitchen Pantry board (`/pantry`), Order status & note updates |
| **Customer** | `customer@bongfood.com` | `password123` | Menu, Shopping Bag, Checkout, Order History & Tracking |

---

## 🛠️ Project Structure

```text
bong-food/
├── client/                     React + Vite SPA
│   ├── src/
│   │   ├── components/         Header, Home, DishCard, Pantry, CartDialog, OrderDetails, AuthDialog, ManageMenu, OrdersPage
│   │   ├── App.jsx             Main application routes & state
│   │   ├── menuData.js         Fallback Bengali menu items (46 dishes)
│   │   ├── state.jsx           Auth context provider
│   │   └── styles.css          Bengali terracotta visual theme
│   └── package.json
└── server/                     Express + MongoDB + Socket.IO server
    ├── src/
    │   ├── models/             User, MenuItem, Order schemas
    │   ├── routes/             Auth, Menu, Orders API routes
    │   ├── middleware/         JWT Auth & Role validation middleware
    │   └── index.js            Server entry point & Socket.IO initialization
    ├── scripts/
    │   └── seed.js             Populates 46 dishes & demo accounts
    └── package.json
```

---

## 🚀 How to Run the Project

### 1. Prerequisites
- Node.js (v18+ recommended)
- MongoDB installed locally or a MongoDB Atlas connection URI

### 2. Environment Setup
Create a `.env` file inside the `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bong-food
JWT_SECRET=bong_food_super_secret_jwt_key_2026
CLIENT_URL=http://localhost:5173
```

### 3. Install & Seed
From the project root (`D:\college project\3 rd sem\bong-food`):
```bash
npm install
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```
- Client App: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000)
