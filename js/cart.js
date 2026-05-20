/* ============================================
   CART MANAGEMENT
   ============================================ */

let cart = JSON.parse(localStorage.getItem('himali_cart') || '[]');

function saveCart() {
  localStorage.setItem('himali_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, variantId, accountData) {
  const product = getProductById(productId);
  if (!product) return;
  const variant = product.variants.find(v => v.id === variantId);
  if (!variant) return;

  const existingIdx = cart.findIndex(i => i.productId === productId && i.variantId === variantId);
  if (existingIdx > -1) {
    cart[existingIdx].qty = (cart[existingIdx].qty || 1) + 1;
  } else {
    cart.push({
      id: Date.now(),
      productId,
      variantId,
      productName: product.name,
      variantName: variant.name,
      price: variant.price,
      image: product.image,
      accountData: accountData || {},
      qty: 1
    });
  }
  saveCart();
  showToast(`✅ ${variant.name} added to cart!`, 'success');
  openCart();
}

function removeFromCart(cartItemId) {
  cart = cart.filter(i => i.id !== cartItemId);
  saveCart();
}

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  const count = cart.reduce((s, i) => s + (i.qty || 1), 0);

  if (countEl) {
    countEl.textContent = count;
    countEl.classList.toggle('visible', count > 0);
  }

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="cart-empty">
      <div style="font-size:40px;margin-bottom:12px">🛒</div>
      <div style="font-weight:700;color:var(--text2);margin-bottom:6px">Cart is empty</div>
      <div style="font-size:12px;color:var(--text3)">Browse products and add items</div>
    </div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="" onerror="this.src='images/default.png'">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.productName}</div>
        <div class="cart-item-variant">${item.variantName}</div>
        <div class="cart-item-price">Rs.${item.price.toLocaleString()} × ${item.qty || 1}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>
  `).join('');

  if (footerEl) footerEl.style.display = 'block';
  if (totalEl) totalEl.textContent = `Rs.${getCartTotal().toLocaleString()}`;
}

function openCart() {
  document.getElementById('cartSidebar')?.classList.add('open');
  document.getElementById('cartOverlay')?.classList.add('visible');
  updateCartUI();
}

function closeCart() {
  document.getElementById('cartSidebar')?.classList.remove('open');
  document.getElementById('cartOverlay')?.classList.remove('visible');
}

function clearCart() {
  cart = [];
  saveCart();
}

function proceedCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty!', 'error'); return; }
  window.location.href = 'pages/checkout.html';
}

// Init on load
document.addEventListener('DOMContentLoaded', updateCartUI);
