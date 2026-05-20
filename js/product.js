/* ============================================
   PRODUCT PAGE JS — Himali Top-Up Store
   ============================================ */

// Verified local image map for pages/ context
const GAME_IMAGES_PROD = {
  mlbb: '../images/K7uyned04UQtNVwvjA8mvCiiUo8rca.webp',
  mlbb_double: '../images/zBBExaGjhOJD65MTdUsmZy5O6g5VWF.webp',
  mlbb_elite: '../images/LDxUdkiZcHiaEyQAPyKOHu8vlK9Zc6.webp',
  freefire: '../images/rGAYMa2KUtj7jk2sIpc753I9W2WQvk.webp',
  pubg: '../images/AJmKEF46xULLtwelI67hddmgzpxLJv.webp',
  pubg_growth: '../images/xI2oE6kUnR9RpgCTsjIhk2wx0VnhfY.webp',
  pubg_prime: '../images/kDc2VWIH6Yh0z8B4oZyQXR4wXWFncW.webp',
  wherewinds: '../images/rTTRErwYCpWaOA1Ovuptce2LYSYaOo.webp',
  coc: '../images/z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp',
  roblox: '../images/F0x3sgP01TSLzuLWSl3barJCy5myq4.webp',
  tiktok: '../images/3U4DlTZvse7ssWfDVw3by1TrIPhdCS.webp',
  discord: '../images/pTQz0vVs33xVlOqS8JENcrsxC9zsXh.webp',
  netflix: '../images/Ha30DW9TCso8cOqWGSdyoVBNrrsKLm.webp',
  efootball: '../images/HQzIiKOE1Z7z9EKeRUfbzCWlcBQRav.webp',
  capcut: '../images/jR55cEJlt4uRv1iojn02QL160hMEst.webp',
  steam: '../images/4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp',
  itunes: '../images/FUJ1aIL0hCPhzTkv87XuaUYllLOugj.webp',
};

let selectedVariantId = null;
let currentProduct    = null;

function getProductImg(product) {
  return GAME_IMAGES_PROD[product.id] || product.image || '../images/default.png';
}

// ── Select Variant ──────────────────────────────
function selectVariant(variantId) {
  selectedVariantId = variantId;
  const variant = currentProduct?.variants.find(v => v.id === variantId);
  if (!variant) return;

  document.querySelectorAll('.variant-item').forEach(el =>
    el.classList.toggle('selected', el.dataset.vid === variantId));

  const priceEl = document.getElementById('totalPriceVal');
  if (priceEl) priceEl.textContent = `Rs.${variant.price.toLocaleString()}`;

  const discRow = document.getElementById('discountRow');
  if (discRow) {
    if (variant.originalPrice) {
      discRow.style.display = '';
      discRow.querySelector('.price-val').textContent =
        `-Rs.${(variant.originalPrice - variant.price).toLocaleString()}`;
    } else {
      discRow.style.display = 'none';
    }
  }
}

// ── Render Variant Item ─────────────────────────
function renderVariantIcon(v) {
  // v.icon is always a local image path in the new data
  if (v.icon && (v.icon.includes('/') || v.icon.includes('.'))) {
    return `<img class="variant-icon" src="${v.icon}"
              alt="${v.name}"
              onerror="this.style.display='none'"/>`;
  }
  return `<div class="variant-icon-emoji">${v.icon || '💎'}</div>`;
}

// ── Render Full Product Page ────────────────────
function renderProduct(product) {
  currentProduct    = product;
  selectedVariantId = product.variants[0]?.id || null;
  const firstVariant = product.variants[0];
  const img = getProductImg(product);

  const accountFieldsHTML = product.accountFields.map(f => `
    <div class="form-group order-form">
      <div class="form-row">
        <label>${f.label}</label>
        <input class="form-input" id="field_${f.name}"
          name="${f.name}" placeholder="${f.placeholder}" autocomplete="off"/>
      </div>
    </div>`).join('');

  const variantsHTML = product.variants.map((v, i) => {
    const isFirst = i === 0;
    const savedHtml = v.originalPrice
      ? `<span class="variant-saved">-Rs.${(v.originalPrice - v.price).toLocaleString()}</span>` : '';
    const oldPriceHtml = v.originalPrice
      ? `<div class="variant-old-price">Rs.${v.originalPrice.toLocaleString()}</div>` : '';
    return `
      <div class="variant-item${isFirst ? ' selected' : ''}"
           data-vid="${v.id}" onclick="selectVariant('${v.id}')">
        ${renderVariantIcon(v)}
        <div class="variant-info">
          <div class="variant-name">${v.name}</div>
          ${oldPriceHtml}
        </div>
        ${savedHtml}
        <div class="variant-price">Rs.${v.price.toLocaleString()}</div>
      </div>`;
  }).join('');

  const discountDisplay = firstVariant?.originalPrice
    ? `<div class="price-row" id="discountRow">
         <span class="price-label">Discount</span>
         <span class="price-val discount">-Rs.${(firstVariant.originalPrice - firstVariant.price).toLocaleString()}</span>
       </div>`
    : `<div class="price-row" id="discountRow" style="display:none">
         <span class="price-label">Discount</span>
         <span class="price-val discount"></span>
       </div>`;

  const descHTML = (product.description || '')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>');

  const guideHTML = (product.guide || 'No guide available.')
    .split('\n')
    .map((line, i) => `
      <div style="display:flex;gap:10px;margin-bottom:10px">
        <span style="width:24px;height:24px;background:var(--primary);border-radius:6px;
          display:flex;align-items:center;justify-content:center;
          font-size:11px;font-weight:700;color:#fff;flex-shrink:0">${i+1}</span>
        <span style="color:var(--text2);font-size:14px;line-height:1.6">
          ${line.replace(/^\d+\.\s*/, '')}
        </span>
      </div>`).join('');

  document.getElementById('productContent').innerHTML = `
    <!-- PRODUCT HERO -->
    <div class="product-hero-card">
      <img class="product-hero-img" src="${img}" alt="${product.name}"
        onerror="this.src='../images/default.png'"/>
      <div class="product-hero-info">
        <div class="product-hero-name">${product.name}</div>
        <div class="product-hero-meta">
          <span class="product-hero-brand" style="color:${product.brandColor||'var(--primary)'}">
            ${product.brand}
          </span>
          <span class="product-hero-region">${product.regionFlag} ${product.region}</span>
        </div>
        ${product.note ? `<div class="product-hero-note">⚠️ ${product.note}</div>` : ''}
      </div>
    </div>

    <!-- STEP 1: ACCOUNT DATA -->
    <div class="step-card">
      <div class="step-header">
        <div class="step-num">
          <div class="step-badge">1</div>
          <span class="step-title">Enter Your Account Data</span>
        </div>
        <button class="guide-btn" onclick="switchProdTab('guide')">ℹ️ Guide</button>
      </div>
      <div class="step-body">
        ${accountFieldsHTML}
        <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border2)">
          <div class="price-row">
            <span class="price-label">Total Price</span>
            <span class="price-val total" id="totalPriceVal">
              Rs.${firstVariant ? firstVariant.price.toLocaleString() : '0'}
            </span>
          </div>
          ${discountDisplay}
        </div>
        <button class="btn-buy" style="margin-top:16px" onclick="placeOrder()">
          Buy Now
        </button>
        <p style="text-align:center;font-size:11px;color:var(--text3);margin-top:10px">
          🔒 Secure Payment · eSewa · Khalti · IME Pay · FonePay
        </p>
      </div>
    </div>

    <!-- STEP 2: SELECT AMOUNT -->
    <div class="step-card">
      <div class="step-header">
        <div class="step-num">
          <div class="step-badge">2</div>
          <span class="step-title">Select the Amount You Want to Buy</span>
        </div>
      </div>
      <div class="step-body">
        <div class="variant-list">${variantsHTML}</div>
      </div>
    </div>

    <!-- TABS -->
    <div class="product-tabs">
      <button class="prod-tab active" onclick="switchProdTab('desc',this)">📋 Description</button>
      <button class="prod-tab"        onclick="switchProdTab('guide',this)">📖 Guide</button>
      <button class="prod-tab"        onclick="switchProdTab('reviews',this)">⭐ Reviews</button>
    </div>

    <div class="tab-panel active card" id="tab-desc">
      <div class="desc-content"><p>${descHTML}</p></div>
    </div>

    <div class="tab-panel card" id="tab-guide">
      <div class="desc-content">
        <h4 style="margin-bottom:14px">📖 How to Top Up</h4>
        ${guideHTML}
        <div style="margin-top:16px;padding:12px 14px;
          background:rgba(249,115,22,0.07);border:1px solid var(--border);border-radius:10px">
          <p style="font-size:13px;color:var(--text2)">
            Need help? Contact us on
            <a href="https://wa.me/977XXXXXXXXX" style="color:var(--primary);font-weight:700">WhatsApp</a>
            or
            <a href="#" style="color:var(--primary);font-weight:700">Facebook</a>
          </p>
        </div>
      </div>
    </div>

    <div class="tab-panel card" id="tab-reviews">
      <div class="desc-content">
        <h4 style="margin-bottom:16px">⭐ Customer Reviews</h4>
        <div style="text-align:center;padding:30px;color:var(--text3)">
          <div style="font-size:36px;margin-bottom:10px">⭐⭐⭐⭐⭐</div>
          <div style="font-weight:700;color:var(--text2);margin-bottom:4px">No reviews yet</div>
          <div style="font-size:12px">Be the first to review this product!</div>
        </div>
      </div>
    </div>
  `;

  document.title = `${product.name} — Himali Top-Up Store`;
}

// ── Tab Switch ──────────────────────────────────
function switchProdTab(tabName, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.prod-tab').forEach(b => b.classList.remove('active'));
  document.getElementById(`tab-${tabName}`)?.classList.add('active');
  if (btn) {
    btn.classList.add('active');
  } else {
    document.querySelectorAll('.prod-tab').forEach(b => {
      if (b.getAttribute('onclick')?.includes(`'${tabName}'`)) b.classList.add('active');
    });
  }
}

// ── Account Data ────────────────────────────────
function getAccountData() {
  const data = {};
  currentProduct?.accountFields.forEach(f => {
    const el = document.getElementById(`field_${f.name}`);
    if (el) data[f.name] = el.value.trim();
  });
  return data;
}

function validateAccountData() {
  let valid = true;
  currentProduct?.accountFields.forEach(f => {
    const el = document.getElementById(`field_${f.name}`);
    if (el && !el.value.trim()) {
      el.style.borderColor = 'var(--danger)';
      el.style.boxShadow   = '0 0 0 3px rgba(239,68,68,0.1)';
      valid = false;
      setTimeout(() => { el.style.borderColor = ''; el.style.boxShadow = ''; }, 2500);
    }
  });
  return valid;
}

// ── Place Order ─────────────────────────────────
function placeOrder() {
  if (!currentProduct)    { return; }
  if (!selectedVariantId) { showToast('Please select an amount first!', 'error'); return; }
  if (!validateAccountData()) { showToast('Please fill in all required fields!', 'error'); return; }

  const variant = currentProduct.variants.find(v => v.id === selectedVariantId);
  if (!variant) return;

  const order = {
    id:          'ORD-' + Date.now(),
    productId:   currentProduct.id,
    productName: currentProduct.name,
    variantId:   selectedVariantId,
    variantName: variant.name,
    price:       variant.price,
    image:       getProductImg(currentProduct),
    brand:       currentProduct.brand,
    accountData: getAccountData(),
    status:      'pending',
    paymentMethod: '',
    date:        new Date().toISOString(),
    note:        ''
  };

  localStorage.setItem('himali_pending_order', JSON.stringify(order));
  window.location.href = 'checkout.html';
}

// ── Init ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const params  = new URLSearchParams(window.location.search);
  const id      = params.get('id');

  const notFound = (msg) => {
    document.getElementById('productContent').innerHTML = `
      <div style="text-align:center;padding:80px 20px;color:var(--text3)">
        <div style="font-size:40px;margin-bottom:12px">😕</div>
        <div style="font-weight:700;font-size:18px;color:var(--text2);margin-bottom:10px">${msg}</div>
        <a href="../index.html" class="btn btn-primary btn-sm">← Back to Home</a>
      </div>`;
  };

  if (!id) { notFound('No product specified'); return; }
  const product = getProductById(id);
  if (!product) { notFound('Product not found'); return; }
  renderProduct(product);
});
