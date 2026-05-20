/* ============================================
   HOME PAGE JS — Himali Top-Up Store
   Only products from List.txt
   ============================================ */

let currentTab = 'topup';
let currentCat  = 'all';
let searchQuery = '';

// Verified local image map (matches data.js exactly)
const GAME_IMAGES = {
  mlbb:         'images/K7uyned04UQtNVwvjA8mvCiiUo8rca.webp',
  mlbb_double:  'images/zBBExaGjhOJD65MTdUsmZy5O6g5VWF.webp',
  mlbb_elite:   'images/LDxUdkiZcHiaEyQAPyKOHu8vlK9Zc6.webp',
  freefire:     'images/rGAYMa2KUtj7jk2sIpc753I9W2WQvk.webp',
  pubg:         'images/AJmKEF46xULLtwelI67hddmgzpxLJv.webp',
  pubg_growth:  'images/xI2oE6kUnR9RpgCTsjIhk2wx0VnhfY.webp',
  pubg_prime:   'images/kDc2VWIH6Yh0z8B4oZyQXR4wXWFncW.webp',
  wherewinds:   'images/rTTRErwYCpWaOA1Ovuptce2LYSYaOo.webp',
  coc:          'images/z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp',
  roblox:       'images/F0x3sgP01TSLzuLWSl3barJCy5myq4.webp',
  tiktok:       'images/3U4DlTZvse7ssWfDVw3by1TrIPhdCS.webp',
  discord:      'images/pTQz0vVs33xVlOqS8JENcrsxC9zsXh.webp',
  netflix:      'images/Ha30DW9TCso8cOqWGSdyoVBNrrsKLm.webp',
  efootball:    'images/HQzIiKOE1Z7z9EKeRUfbzCWlcBQRav.webp',
  capcut:       'images/jR55cEJlt4uRv1iojn02QL160hMEst.webp',
  steam:        'images/4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp',
  itunes:       'images/FUJ1aIL0hCPhzTkv87XuaUYllLOugj.webp',
};

function getImg(product) {
  return GAME_IMAGES[product.id] || product.image || 'images/default.png';
}

function renderProductCard(product) {
  const minPrice = Math.min(...product.variants.map(v => v.price));
  const img = getImg(product);
  return `
    <div class="product-card" onclick="goProduct('${product.id}')"
         data-cat="${product.category}"
         data-name="${product.name.toLowerCase()} ${product.brand.toLowerCase()}">
      <div class="product-card-img-wrap">
        <img class="product-card-img"
          src="${img}"
          alt="${product.name}"
          onerror="this.src='images/default.png'"/>
        ${product.badge ? `<span class="product-badge${product.badge==='NEW'?' new':product.badge==='HOT'?' sale':''}">${product.badge}</span>` : ''}
      </div>
      <div class="product-card-body">
        <div class="product-card-name">${product.shortName || product.name}</div>
        <div class="product-card-brand">${product.brand}</div>
        <div class="product-card-price">from <strong>Rs.${minPrice.toLocaleString()}</strong></div>
      </div>
    </div>`;
}

function filterProducts() {
  searchQuery = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const source = currentTab === 'topup' ? PRODUCTS : GIFT_CARDS;

  const filtered = source.filter(p => {
    const matchCat    = currentCat === 'all' || p.category === currentCat;
    const matchSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.brand.toLowerCase().includes(searchQuery) ||
      p.shortName.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  const gridId  = currentTab === 'topup' ? 'productsGrid' : 'giftGrid';
  const grid    = document.getElementById(gridId);
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text3)">
        <div style="font-size:40px;margin-bottom:12px">🔍</div>
        <div style="font-weight:700;font-size:16px;color:var(--text2);margin-bottom:6px">No products found</div>
        <div style="font-size:13px">Try a different search or category</div>
      </div>`;
  } else {
    grid.innerHTML = filtered.map(renderProductCard).join('');
  }
}

function filterCat(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  filterProducts();
}

function switchTab(tab, btn) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('topupSection').style.display  = tab === 'topup'    ? '' : 'none';
  document.getElementById('giftcardSection').style.display = tab === 'giftcard' ? '' : 'none';
  // Reset cat filter
  currentCat = 'all';
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  document.querySelector('.chip')?.classList.add('active');
  filterProducts();
}

function goProduct(id) {
  window.location.href = `pages/product.html?id=${id}`;
}

// ── Ticker ─────────────────────────────────────
function renderTicker() {
  const items = ALL_PRODUCTS.slice(0, 12)
    .map(p => `<span class="ticker-item">⚡ <span>${p.shortName}</span> — from Rs.${Math.min(...p.variants.map(v=>v.price)).toLocaleString()}</span>`)
    .join('');
  const el = document.querySelector('.ticker-inner');
  if (el) el.innerHTML = items + items;
}

// ── Init ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  filterProducts();

  // Inject ticker if not present
  const hero = document.querySelector('.hero');
  if (hero && !document.querySelector('.ticker-wrap')) {
    const t = document.createElement('div');
    t.className = 'ticker-wrap';
    t.innerHTML = '<div class="ticker-inner"></div>';
    hero.parentNode.insertBefore(t, hero.nextSibling);
  }
  renderTicker();
});
