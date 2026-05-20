/* ============================================
   MAIN JS — GLOBAL UTILITIES
   ============================================ */

// TOAST
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'toast' + (type ? ' ' + type : '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// HEADER SCROLL
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// MOBILE MENU
function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('menuBtn');
  if (!nav) return;
  nav.classList.toggle('open');
  btn?.classList.toggle('active');
}

// ACTIVE NAV LINK
(function setActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-link, .mobile-nav a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') && path.endsWith(a.getAttribute('href').split('/').pop())) {
      a.classList.add('active');
    }
  });
})();

// RIPPLE EFFECT
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.btn-primary, .btn-buy, .checkout-btn');
  if (!btn) return;
  const ripple = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  ripple.style.cssText = `
    position:absolute;width:1px;height:1px;
    border-radius:50%;
    background:rgba(255,255,255,0.3);
    left:${e.clientX - rect.left}px;
    top:${e.clientY - rect.top}px;
    transform:scale(0);
    animation:ripple 0.5s ease-out;
    pointer-events:none;
  `;
  if (!document.getElementById('rippleStyle')) {
    const s = document.createElement('style');
    s.id = 'rippleStyle';
    s.textContent = '@keyframes ripple{to{transform:scale(200);opacity:0}}';
    document.head.appendChild(s);
  }
  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// LAZY IMAGE LOAD (fallback)
document.querySelectorAll('img[data-src]').forEach(img => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        img.src = img.dataset.src;
        obs.disconnect();
      }
    });
  });
  obs.observe(img);
});
