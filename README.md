# ⛰️ Himali Top-Up Store

Nepal's #1 Gaming Top-Up Store — Professional Multi-Page Website

---

## 📁 Project Structure

```
himali-topup/
├── index.html              ← Main homepage (all products)
├── assets/
│   └── favicon.svg
├── css/
│   ├── main.css            ← Global styles, header, footer, cart
│   ├── home.css            ← Hero, product grid styles
│   ├── product.css         ← Product detail page styles
│   └── admin.css           ← Admin dashboard styles
├── js/
│   ├── data.js             ← ALL product & price data (18% markup)
│   ├── cart.js             ← Cart (localStorage)
│   ├── main.js             ← Global utilities (toast, header)
│   ├── home.js             ← Homepage product rendering & search
│   └── product.js          ← Product detail page logic
└── pages/
    ├── product.html        ← Product detail page (dynamic)
    ├── checkout.html       ← Checkout with payment selection
    ├── orders.html         ← Customer order tracking
    ├── gift-cards.html     ← Gift cards listing
    └── admin.html          ← Full admin dashboard
```

---

## 🎮 Products Included

### Top-Up Games
- Mobile Legends Bang Bang (21 variants)
- MLBB Double Diamond (first purchase)
- MLBB Limited Elite Bundle
- Free Fire Nepal (18 variants)
- Free Fire Bangladesh
- PUBG Mobile (9 UC packs)
- PUBG First Purchase Pack
- PUBG Prime Plus
- Clash of Clans (7 items)
- Roblox (10 packs)
- Rainbow Six Mobile
- Telegram Premium
- Last Island of Survival
- Where Winds Meet
- Poppo Live Coins
- TikTok Coins
- Genshin Impact (8 packs)
- ChatGPT Plus
- Honor of Kings
- Netflix Shared Account
- Discord Nitro
- Delta Force
- eFootball Coins
- CapCut Pro

### Gift Cards
- iTunes Gift Cards
- Steam Wallet (Global USD)
- Google Play Gift Card
- Prepaid MasterCard (Dollar Card)

---

## 💰 Pricing

All prices are **18% above base prices** (within the 10–26% markup range specified).

To change the markup, edit `js/data.js`:
```js
const MARKUP = 0.18; // Change this value (0.10 to 0.26)
```

---

## 🔐 Admin Panel

**URL:** `pages/admin.html`

**Default Credentials:**
- Username: `admin`
- Password: `himali2025`

**Features:**
- 📊 Dashboard with live stats (total orders, revenue, pending)
- 📦 All orders table with search + filter
- ⏳ Pending orders quick-action panel
- ✅ Completed orders history
- 🎮 Products overview
- ⚙️ Store settings (name, WhatsApp, social links)
- 🔑 Change admin credentials securely
- 📥 Export orders to CSV

---

## 🛒 Customer Features

- Browse all games by category
- Search products
- View product detail with variant selection
- Place orders with account data entry
- Checkout with payment method selection (eSewa, Khalti, IME Pay, FonePay, Bank, Cash)
- Track orders by Order ID
- Cart sidebar

---

## 💳 Payment Methods

- eSewa
- Khalti
- IME Pay
- FonePay
- Bank Transfer
- Cash on Delivery

---

## 🚀 How to Use

1. Open `index.html` in a browser (or serve with any static server)
2. All data is stored in `localStorage` (no backend needed)
3. For production, host on Netlify, Vercel, or GitHub Pages

**Local server (optional):**
```bash
npx serve .
# or
python -m http.server 8080
```

---

## ✏️ Customization

- **Add products:** Edit `js/data.js` → `PRODUCTS` array
- **Change prices:** Edit base prices in `data.js` or change `MARKUP`
- **Change WhatsApp:** Search `977XXXXXXXXX` and replace
- **Change colors:** Edit CSS variables in `css/main.css` `:root`
- **Admin password:** Change in Admin Panel → Credentials tab

---

Made with ❤️ in Nepal 🇳🇵
