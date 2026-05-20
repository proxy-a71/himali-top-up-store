/* ============================================
   AUTH MODULE — Himali Top-Up Store
   Firebase Auth: Email/Pass + Google
   ============================================ */

import {
  auth, db,
  loginEmail, signupEmail, loginGoogle, logout,
  syncUserToFirestore, onAuthStateChanged
} from './firebase.js';

/* ── State ─────────────────────────────────────── */
let currentUser = null;

/* ── Modal HTML (injected into body) ──────────── */
const AUTH_MODAL_HTML = `
<div class="auth-overlay" id="authOverlay">
  <div class="auth-modal">
    <div class="auth-modal-header">
      <img src="../images/logo.webp" alt="Himali Top-Up" class="auth-logo"
        onerror="this.src='images/logo.webp'"/>
      <div class="auth-modal-title">Himali Top-Up Store</div>
      <div class="auth-modal-sub">Sign in to place orders &amp; track them</div>
    </div>

    <div class="auth-tabs">
      <button class="auth-tab active" id="tabLogin"  onclick="authSwitchTab('login')">Login</button>
      <button class="auth-tab"        id="tabSignup" onclick="authSwitchTab('signup')">Sign Up</button>
    </div>

    <div class="auth-body">

      <!-- ── LOGIN PANEL ── -->
      <div class="auth-panel active" id="panelLogin">
        <div class="auth-error"   id="loginError"></div>
        <div class="auth-success" id="loginSuccess"></div>

        <!-- Google -->
        <button class="btn-google" onclick="authGoogle()">
          <svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></svg>
          Continue with Google
        </button>

        <div class="auth-divider">or continue with email</div>

        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" id="loginEmail" type="email" placeholder="your@email.com" autocomplete="email"/>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="pass-wrap">
            <input class="form-input" id="loginPass" type="password" placeholder="••••••••" autocomplete="current-password"
              onkeydown="if(event.key==='Enter')authLoginEmail()"/>
            <button class="pass-toggle" onclick="togglePass('loginPass',this)" tabindex="-1">
              <svg id="eyeL" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <button class="btn btn-primary btn-full" id="loginBtn" onclick="authLoginEmail()" style="margin-top:6px">
          <span id="loginBtnText">Sign In</span>
          <div class="auth-spinner" id="loginSpinner"></div>
        </button>
        <div class="auth-footer-link">Don't have an account? <a onclick="authSwitchTab('signup')">Sign Up</a></div>
      </div>

      <!-- ── SIGNUP PANEL ── -->
      <div class="auth-panel" id="panelSignup">
        <div class="auth-error"   id="signupError"></div>
        <div class="auth-success" id="signupSuccess"></div>

        <!-- Google -->
        <button class="btn-google" onclick="authGoogle()">
          <svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/><path fill="none" d="M0 0h48v48H0z"/></svg>
          Sign Up with Google
        </button>

        <div class="auth-divider">or sign up with email</div>

        <div class="form-group">
          <label class="form-label">Username</label>
          <input class="form-input" id="signupName" type="text" placeholder="Your name" autocomplete="name"/>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" id="signupEmail" type="email" placeholder="your@email.com" autocomplete="email"/>
        </div>
        <div class="form-group">
          <label class="form-label">Phone Number</label>
          <input class="form-input" id="signupPhone" type="tel" placeholder="+977 98XXXXXXXX"/>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="pass-wrap">
            <input class="form-input" id="signupPass" type="password" placeholder="Min. 6 characters" autocomplete="new-password"/>
            <button class="pass-toggle" onclick="togglePass('signupPass',this)" tabindex="-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Confirm Password</label>
          <div class="pass-wrap">
            <input class="form-input" id="signupConf" type="password" placeholder="Repeat password" autocomplete="new-password"
              onkeydown="if(event.key==='Enter')authSignup()"/>
            <button class="pass-toggle" onclick="togglePass('signupConf',this)" tabindex="-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <button class="btn btn-primary btn-full" id="signupBtn" onclick="authSignup()" style="margin-top:6px">
          <span id="signupBtnText">Create Account</span>
          <div class="auth-spinner" id="signupSpinner"></div>
        </button>
        <div class="auth-footer-link">Already have an account? <a onclick="authSwitchTab('login')">Login</a></div>
      </div>

    </div>
  </div>
</div>`;

/* ── Inject modal ──────────────────────────────── */
function injectAuthModal() {
  if (document.getElementById('authOverlay')) return;
  // Fix logo path based on current page
  const isRoot = !window.location.pathname.includes('/pages/');
  const logoPath = isRoot ? 'images/logo.webp' : '../images/logo.webp';
  const html = AUTH_MODAL_HTML.replace(/src="[^"]*logo\.webp[^"]*"/g, `src="${logoPath}"`);
  document.body.insertAdjacentHTML('beforeend', html);
}

/* ── Open / Close ──────────────────────────────── */
function openAuthModal(tab = 'login') {
  injectAuthModal();
  document.getElementById('authOverlay').classList.add('open');
  authSwitchTab(tab);
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  document.getElementById('authOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on overlay click
document.addEventListener('click', e => {
  if (e.target.id === 'authOverlay') closeAuthModal();
});

/* ── Tab Switch ────────────────────────────────── */
function authSwitchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(tab === 'login' ? 'tabLogin' : 'tabSignup')?.classList.add('active');
  document.getElementById(tab === 'login' ? 'panelLogin' : 'panelSignup')?.classList.add('active');
}
window.authSwitchTab = authSwitchTab;

/* ── Password Toggle ──────────────────────────── */
function togglePass(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  btn.innerHTML = show
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
}
window.togglePass = togglePass;

/* ── Error / Success helpers ──────────────────── */
function showAuthMsg(id, msg, type = 'error') {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.className = `auth-${type} show`;
}
function clearAuthMsg(prefix) {
  ['Error','Success'].forEach(s => {
    const el = document.getElementById(prefix + s);
    if (el) el.className = `auth-${s.toLowerCase()}`;
  });
}

function setBtnLoading(prefix, loading) {
  const txt = document.getElementById(prefix + 'BtnText');
  const spin = document.getElementById(prefix + 'Spinner');
  const btn  = document.getElementById(prefix + 'Btn');
  if (txt)  txt.style.display  = loading ? 'none' : '';
  if (spin) spin.className     = loading ? 'auth-spinner show' : 'auth-spinner';
  if (btn)  btn.disabled       = loading;
}

/* ── Login Email ───────────────────────────────── */
async function authLoginEmail() {
  clearAuthMsg('login');
  const email = document.getElementById('loginEmail')?.value.trim();
  const pass  = document.getElementById('loginPass')?.value;
  if (!email || !pass) { showAuthMsg('loginError', 'Please fill in all fields.'); return; }
  setBtnLoading('login', true);
  try {
    await loginEmail(email, pass);
    showAuthMsg('loginSuccess', '✅ Logged in successfully!', 'success');
    setTimeout(closeAuthModal, 800);
  } catch(e) {
    const msgs = {
      'auth/user-not-found':    'No account found with this email.',
      'auth/wrong-password':    'Incorrect password.',
      'auth/invalid-credential':'Invalid email or password.',
      'auth/too-many-requests': 'Too many attempts. Try again later.',
    };
    showAuthMsg('loginError', msgs[e.code] || e.message);
  } finally {
    setBtnLoading('login', false);
  }
}
window.authLoginEmail = authLoginEmail;

/* ── Signup ────────────────────────────────────── */
async function authSignup() {
  clearAuthMsg('signup');
  const name  = document.getElementById('signupName')?.value.trim();
  const email = document.getElementById('signupEmail')?.value.trim();
  const phone = document.getElementById('signupPhone')?.value.trim();
  const pass  = document.getElementById('signupPass')?.value;
  const conf  = document.getElementById('signupConf')?.value;

  if (!name)            { showAuthMsg('signupError', 'Please enter your username.'); return; }
  if (!email)           { showAuthMsg('signupError', 'Please enter your email.'); return; }
  if (!phone)           { showAuthMsg('signupError', 'Please enter your phone number.'); return; }
  if (pass.length < 6)  { showAuthMsg('signupError', 'Password must be at least 6 characters.'); return; }
  if (pass !== conf)    { showAuthMsg('signupError', 'Passwords do not match.'); return; }

  setBtnLoading('signup', true);
  try {
    await signupEmail(email, pass, name, phone);
    showAuthMsg('signupSuccess', '✅ Account created! Welcome to Himali Top-Up!', 'success');
    setTimeout(closeAuthModal, 1000);
  } catch(e) {
    const msgs = {
      'auth/email-already-in-use': 'This email is already registered.',
      'auth/invalid-email':        'Invalid email address.',
      'auth/weak-password':        'Password is too weak.',
    };
    showAuthMsg('signupError', msgs[e.code] || e.message);
  } finally {
    setBtnLoading('signup', false);
  }
}
window.authSignup = authSignup;

/* ── Google Auth ───────────────────────────────── */
async function authGoogle() {
  try {
    await loginGoogle();
    showAuthMsg('loginSuccess', '✅ Signed in with Google!', 'success');
    setTimeout(closeAuthModal, 700);
  } catch(e) {
    showAuthMsg('loginError', e.message);
  }
}
window.authGoogle = authGoogle;

/* ── Logout ────────────────────────────────────── */
async function authLogout() {
  await logout();
  window.location.reload();
}
window.authLogout = authLogout;

/* ── Update Header UI ──────────────────────────── */
function updateHeaderAuth(user) {
  currentUser = user;
  const loginBtn    = document.getElementById('headerLoginBtn');
  const userWrap    = document.getElementById('headerUserWrap');
  const userNameEl  = document.getElementById('headerUserName');
  const userAvatarEl = document.getElementById('headerUserAvatar');

  if (user) {
    if (loginBtn)  loginBtn.style.display  = 'none';
    if (userWrap)  userWrap.style.display  = 'flex';
    if (userNameEl) userNameEl.textContent = user.displayName || user.email?.split('@')[0] || 'User';
    if (userAvatarEl) {
      if (user.photoURL) {
        userAvatarEl.innerHTML = `<img src="${user.photoURL}" alt="avatar"/>`;
      } else {
        const initials = (user.displayName || user.email || 'U').charAt(0).toUpperCase();
        userAvatarEl.textContent = initials;
      }
    }
  } else {
    if (loginBtn)  loginBtn.style.display  = '';
    if (userWrap)  userWrap.style.display  = 'none';
  }
}

/* ── Toggle user dropdown ──────────────────────── */
function toggleUserDropdown() {
  document.getElementById('userDropdown')?.classList.toggle('open');
}
window.toggleUserDropdown = toggleUserDropdown;
document.addEventListener('click', e => {
  if (!e.target.closest('.user-dropdown-wrap')) {
    document.getElementById('userDropdown')?.classList.remove('open');
  }
});

/* ── Auth state listener ──────────────────────── */
onAuthStateChanged(auth, user => {
  updateHeaderAuth(user);
  // Sync user profile to Firestore on every login (ensures user appears in admin)
  if (user) {
    syncUserToFirestore(user, {}).catch(e => console.warn('sync failed:', e.message));
  }
  // Dispatch custom event so checkout page can react
  document.dispatchEvent(new CustomEvent('authStateChanged', { detail: user }));
});

/* ── Expose helpers globally ──────────────────── */
window.openAuthModal  = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.getCurrentUser = () => currentUser;
