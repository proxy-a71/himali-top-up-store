# 🔥 Himali Top-Up Store — Setup Guide

---

## PART 1: Firebase Setup

### Step 1 — Firestore Rules (REQUIRED or orders won't save)
Firebase Console → Firestore Database → Rules → paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```
Click **Publish**.

### Step 2 — Enable Auth
Firebase Console → Authentication → Sign-in method → Enable:
- ✅ Email/Password
- ✅ Google

### Step 3 — Authorized Domains
Firebase Console → Authentication → Settings → Authorized domains
→ Add your live domain (netlify/vercel URL or custom domain)

---

## PART 2: Supabase Setup (for Payment Proof Images)

### Step 1 — Create the bucket
1. Go to https://supabase.com → your project
2. Click **Storage** in left sidebar
3. Click **New bucket**
4. Name: `payment-proofs`  ← exact spelling, lowercase
5. Toggle **Public bucket** → ON ✅
6. Click **Save**

### Step 2 — Set Storage Policy (CRITICAL)
1. Storage → **Policies** tab
2. Click **New policy** → choose **For full customization**
3. Fill in:
   - **Policy name:** `allow_uploads`
   - **Allowed operation:** SELECT, INSERT, UPDATE
   - **Target roles:** `anon` (check this)
   - **USING expression:** `true`
   - **WITH CHECK expression:** `true`
4. Click **Review** → **Save policy**

### Step 3 — Verify it works
After setting up, go to checkout, upload a screenshot and place order.
Open browser DevTools (F12) → Console tab → you should see:
```
[Supabase] Uploading proof: ORD-xxx/1234567890.jpg
[Supabase] Upload success: {Key: "payment-proofs/ORD-xxx/..."}
[Supabase] Public URL: https://ifsgbb5d7rqzwefsxw17zq.supabase.co/storage/v1/object/public/...
```

If you see an error in console, it will tell you exactly what's wrong.

### How the proof image works:
```
Customer uploads screenshot
        ↓
Uploads to: supabase.co/storage/v1/object/payment-proofs/ORD-xxx/timestamp.jpg
        ↓
Public URL saved in Firestore order
        ↓
Admin opens order → <img src="supabase URL"> → loads from Supabase ✅
Customer opens My Orders → same URL → loads from Supabase ✅
```

---

## Admin Panel Access
Tap the **eSewa** badge on the homepage 5 times → opens admin.
Default: `admin` / `himali2025`
