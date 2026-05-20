/* ============================================
   HIMALI TOP-UP STORE — FIREBASE CONFIG
   ============================================ */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics }  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import {
  getAuth, onAuthStateChanged,
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  GoogleAuthProvider, signInWithPopup, signOut, updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore, collection, addDoc, getDocs, getDoc, setDoc,
  doc, updateDoc, deleteDoc, query, where, orderBy,
  serverTimestamp, increment, writeBatch
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
// Firebase Storage not used — Supabase handles file uploads

const firebaseConfig = {
  apiKey:            "AIzaSyChkU06prBE4AHzCgOzqlHktkXfj81p2I0",
  authDomain:        "himali-top-up-store.firebaseapp.com",
  databaseURL:       "https://himali-top-up-store-default-rtdb.firebaseio.com",
  projectId:         "himali-top-up-store",
  storageBucket:     "himali-top-up-store.firebasestorage.app",
  messagingSenderId: "1043938081484",
  appId:             "1:1043938081484:web:17695830bbcf025422e069",
  measurementId:     "G-09LF1QJS3E"
};

const app  = initializeApp(firebaseConfig);
getAnalytics(app);
const auth    = getAuth(app);
const db      = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

/* ──────────────────────────────────────────────
   AUTH HELPERS
────────────────────────────────────────────── */
async function loginEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

async function signupEmail(email, password, displayName, phone) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName });
  // Always sync to Firestore — non-blocking
  syncUserToFirestore(cred.user, { phone, balance: 0 });
  return cred;
}

async function loginGoogle() {
  const cred = await signInWithPopup(auth, googleProvider);
  // Sync user on every Google login (creates if not exists, updates if exists)
  syncUserToFirestore(cred.user, {});
  return cred;
}

async function logout() { return signOut(auth); }

/* ──────────────────────────────────────────────
   SYNC USER TO FIRESTORE
   Always called on login/signup — ensures every
   authenticated user has a Firestore profile doc.
   Uses uid as document ID for fast lookups.
────────────────────────────────────────────── */
async function syncUserToFirestore(user, extra = {}) {
  try {
    const userRef = doc(db, 'users', user.uid);
    const snap    = await getDoc(userRef);
    if (!snap.exists()) {
      // First time — create full profile
      await setDoc(userRef, {
        uid:         user.uid,
        email:       user.email || '',
        displayName: user.displayName || '',
        phone:       extra.phone || '',
        photoURL:    user.photoURL || '',
        balance:     extra.balance ?? 0,
        provider:    user.providerData?.[0]?.providerId || 'email',
        createdAt:   serverTimestamp(),
        updatedAt:   serverTimestamp()
      });
    } else {
      // Update mutable fields on each login
      await updateDoc(userRef, {
        email:       user.email || snap.data().email || '',
        displayName: user.displayName || snap.data().displayName || '',
        photoURL:    user.photoURL    || snap.data().photoURL    || '',
        updatedAt:   serverTimestamp()
      });
    }
  } catch(e) {
    console.warn('syncUserToFirestore failed:', e.message);
  }
}

/* ──────────────────────────────────────────────
   USER PROFILE & BALANCE
────────────────────────────────────────────── */
async function getUserProfile(uid) {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) return { id: snap.id, ...snap.data() };
    return null;
  } catch(e) {
    console.warn('getUserProfile error:', e.message);
    return null;
  }
}

async function getAllUsers() {
  try {
    const snap = await getDocs(collection(db, 'users'));
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch(e) {
    console.warn('getAllUsers error:', e.message);
    return [];
  }
}

async function updateUserProfile(uid, data) {
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...data,
      updatedAt: serverTimestamp()
    });
    return true;
  } catch(e) {
    console.warn('updateUserProfile error:', e.message);
    return false;
  }
}

async function deleteUserFromFirestore(uid) {
  try {
    await deleteDoc(doc(db, 'users', uid));
    return true;
  } catch(e) {
    console.warn('deleteUser error:', e.message);
    return false;
  }
}

async function addUserBalance(uid, amount) {
  try {
    await updateDoc(doc(db, 'users', uid), {
      balance:   increment(amount),
      updatedAt: serverTimestamp()
    });
    return true;
  } catch(e) {
    console.warn('addUserBalance error:', e.message);
    return false;
  }
}

async function deductUserBalance(uid, amount) {
  return addUserBalance(uid, -amount);
}

/* ──────────────────────────────────────────────
   ORDERS
────────────────────────────────────────────── */
async function createOrder(orderData) {
  try {
    const ref = await addDoc(collection(db, 'orders'), {
      ...orderData,
      createdAt: serverTimestamp()
    });
    return ref;
  } catch(e) {
    console.error('createOrder error:', e.code, e.message);
    throw e;
  }
}

async function getUserOrders(uid) {
  try {
    const q    = query(collection(db, 'orders'), where('uid', '==', uid));
    const snap = await getDocs(q);
    const orders = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    orders.sort((a, b) => {
      const ta = a.createdAt?.toDate?.() || new Date(a.createdAt || 0);
      const tb = b.createdAt?.toDate?.() || new Date(b.createdAt || 0);
      return tb - ta;
    });
    return orders;
  } catch(e) {
    console.warn('getUserOrders:', e.code, e.message);
    return [];
  }
}



async function getAllOrders() {
  try {
    const snap = await getDocs(collection(db, 'orders'));
    const orders = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    orders.sort((a, b) => {
      const ta = a.createdAt?.toDate?.() || new Date(a.createdAt || 0);
      const tb = b.createdAt?.toDate?.() || new Date(b.createdAt || 0);
      return tb - ta;
    });
    return orders;
  } catch(e) {
    console.warn('getAllOrders:', e.code, e.message);
    return [];
  }
}



async function updateOrderStatus(orderId, status, note = '') {
  return updateDoc(doc(db, 'orders', orderId), {
    status, note, updatedAt: serverTimestamp()
  });
}

async function updateOrderProof(orderId, proofURL) {
  return updateDoc(doc(db, 'orders', orderId), { paymentProofURL: proofURL });
}

/* ──────────────────────────────────────────────
   STORAGE
────────────────────────────────────────────── */
async function uploadPaymentProof(file, orderId) {
  const SUPABASE_URL = "https://hdcgiuwenyezhajdyxxf.supabase.co";
  const BUCKET      = "payment-proofs";

  // Safe filename: no spaces, only alphanumeric + dot + dash
  const ext  = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');
  const path = `${orderId}/${Date.now()}.${ext}`;

  console.log('[Supabase] Uploading proof:', path, 'size:', file.size, 'type:', file.type);

  const res = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,
    {
      method: "POST",
      headers: {
        // Supabase requires BOTH apikey and Authorization headers
        "apikey":        SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "x-upsert":      "true",
        "Content-Type":  file.type || "image/jpeg"
      },
      body: file
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    console.error('[Supabase] Upload failed:', res.status, errText);
    throw new Error(`Upload failed (${res.status}): ${errText}`);
  }

  const data = await res.json().catch(() => ({}));
  console.log('[Supabase] Upload success:', data);

  // Public URL format for Supabase
  const publicURL = `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
  console.log('[Supabase] Public URL:', publicURL);
  return publicURL;
}

/* ──────────────────────────────────────────────
   EXPORTS
────────────────────────────────────────────── */
export {
  app, auth, db, onAuthStateChanged,
  loginEmail, signupEmail, loginGoogle, logout,
  syncUserToFirestore,
  getUserProfile, getAllUsers, updateUserProfile,
  deleteUserFromFirestore, addUserBalance, deductUserBalance,
  createOrder, getUserOrders, getAllOrders,
  updateOrderStatus, updateOrderProof, uploadPaymentProof,
  doc, getDoc, setDoc, getDocs, deleteDoc,
  collection, query, where, orderBy,
  serverTimestamp, increment, updateDoc, writeBatch
};
