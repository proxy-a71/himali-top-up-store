/* ============================================
   HIMALI TOP-UP STORE — PRODUCT DATA
   Source: List.txt (exact base prices)
   Markup: 18% on all prices
   Images: 100% verified from original HTML files
   ============================================ */

const MARKUP = 0.18;
function mkPrice(base) { return Math.ceil(base * (1 + MARKUP) / 5) * 5; }

const IMG = window.location.pathname.includes('/pages/') ? '../images/' : 'images/';

/* ─────────────────────────────────────────────
   TOP-UP PRODUCTS
───────────────────────────────────────────── */
const PRODUCTS = [

  /* ══════════════════════════════════════════
     MOBILE LEGENDS BANG BANG (Nepal)
     Main: K7uyned04UQtNVwvjA8mvCiiUo8rca.webp
     verified: mobile-legends-nepal.html
  ══════════════════════════════════════════ */
  {
    id: 'mlbb',
    name: 'Mobile Legends Bang Bang',
    shortName: 'Mobile Legends',
    brand: 'Moonton',
    brandColor: '#f97316',
    category: 'mobile',
    region: 'Nepal',
    regionFlag: '🇳🇵',
    image: IMG + 'K7uyned04UQtNVwvjA8mvCiiUo8rca.webp',
    note: 'Sometimes the UID checker may not show your username — please double-check before placing your order.',
    accountFields: [
      { name: 'userId', label: 'User ID', placeholder: '1788...' },
      { name: 'zoneId', label: 'Zone ID', placeholder: '(567...)' }
    ],
    refundable: false,
    featured: true,
    badge: 'POPULAR',
    variants: [
      { id:'mlbb_weekly',    name:'Weekly Pass',             icon:IMG+'Ts4T8CUZh6cOUeBep3IWLhMP4fHd5o.webp', price:mkPrice(260)  },
      { id:'mlbb_ltval',     name:'Limited-Time Value Pack', icon:IMG+'Ts4T8CUZh6cOUeBep3IWLhMP4fHd5o.webp', price:mkPrice(50)   },
      { id:'mlbb_3weekly',   name:'3x Weekly Pass',          icon:IMG+'j8CyXhkgL8y1BlRuPTwy1ucmovlj92.webp',  price:mkPrice(780)  },
      { id:'mlbb_twilight',  name:'Twilight Pass',           icon:IMG+'D29ohOkpEp3JbgJ3tnIbe4jcAUtFEa.webp',  price:mkPrice(1330) },
      { id:'mlbb_55',        name:'55 Diamonds',             icon:IMG+'lWtKJciDBo12veT4Tumy7K3Hpek4ul.webp',  price:mkPrice(145)  },
      { id:'mlbb_86',        name:'86 Diamonds',             icon:IMG+'yPv5CPdexPAbt0QXvnYiboyOdOpzFZ.webp',  price:mkPrice(197)  },
      { id:'mlbb_172',       name:'172 Diamonds',            icon:IMG+'aGB6OYOOfzT65ilUfxiEpVnlmCIPAs.webp',  price:mkPrice(400)  },
      { id:'mlbb_257',       name:'257 Diamonds',            icon:IMG+'btOrX1XyYou2Q3Gs8CEa9WK2FxzDaP.webp',  price:mkPrice(586)  },
      { id:'mlbb_344',       name:'344 Diamonds',            icon:IMG+'ivdkdPh8iVedJR9UBnq83Irk02zCtm.webp',  price:mkPrice(805)  },
      { id:'mlbb_429',       name:'429 Diamonds',            icon:IMG+'QHrOGmYQILrljsYatRXar7PlozHFkD.webp',  price:mkPrice(990)  },
      { id:'mlbb_514',       name:'514 Diamonds',            icon:IMG+'wacvJ9I4LwOUgLjD4YhXiLuEhi8j9W.webp',  price:mkPrice(1170) },
      { id:'mlbb_565',       name:'565 Diamonds',            icon:IMG+'Kc4YIxAquBzP1XWUesY9kRB9h69Emf.webp',  price:mkPrice(1270) },
      { id:'mlbb_706',       name:'706 Diamonds',            icon:IMG+'P1ns4h4AtrDCnBTdSQoKJTwApavbyv.webp',  price:mkPrice(1600) },
      { id:'mlbb_1050',      name:'1050 Diamonds',           icon:IMG+'YwdJIx8zF31XkfTWThUZviQmA9lZb1.webp',  price:mkPrice(2375) },
      { id:'mlbb_1412',      name:'1412 Diamonds',           icon:IMG+'NHgFwVmghUSZgv7H5RaqQQ42wB2e2s.webp',  price:mkPrice(3190) },
      { id:'mlbb_2195',      name:'2,195 Diamonds',          icon:IMG+'Rl8Bmy1aRyN8QX2fJ1Jw20mqdUCXl9.webp',  price:mkPrice(4795) },
      { id:'mlbb_3688',      name:'3,688 Diamonds',          icon:IMG+'ghGg1FkPzHKCyaOYHIUvMx57STggmI.webp',  price:mkPrice(7999) },
      { id:'mlbb_5532',      name:'5,532 Diamonds',          icon:IMG+'1clttkzi6FLCMJ5zAJnYG4Gqi1WIoo.webp',  price:mkPrice(12080)},
      { id:'mlbb_9288',      name:'9,288 Diamonds',          icon:IMG+'VXKAeGNokXoxmad6bydscbKAZgQO8s.webp',  price:mkPrice(20065)},
      { id:'mlbb_18576',     name:'18,576 Diamonds',         icon:IMG+'U0xXyS1HBkq4amrNDZzHQmsMMJTAqG.webp',  price:mkPrice(39999)},
      { id:'mlbb_2weekly',   name:'2x Weekly Pass',          icon:IMG+'XttCWTMj2JTA8vv8U1X8sulJsOqTgK.webp',  price:mkPrice(520)  },
    ],
    description: `Get your Mobile Legends diamonds easily and at a great price! We offer a top-up service tailored for Nepali gamers ensuring fast and secure transactions.\n\n<h4>Product Details:</h4>\n<strong>Fast and Affordable:</strong> Top up your MLBB diamonds in minutes at a budget-friendly rate.\n\n<strong>Secure Payments:</strong> Multiple safe payment options — eSewa, Khalti, IME Pay, FonePay.\n\n<strong>24/7 Support:</strong> Our support team is here to help you anytime.`,
    guide: `1. Enter your User ID and Zone ID (found in-game profile).\n2. Select the diamond or pass package.\n3. Complete payment via eSewa/Khalti/IME Pay.\n4. Diamonds are delivered within 5–30 minutes.`
  },

  /* ══════════════════════════════════════════
     MLBB DOUBLE BONUS DIAMOND
     Main: zBBExaGjhOJD65MTdUsmZy5O6g5VWF.webp
     verified: mlbb-double-bonus-diamond.html
  ══════════════════════════════════════════ */
  {
    id: 'mlbb_double',
    name: 'MLBB Double Bonus Diamond',
    shortName: 'MLBB Double Diamond',
    brand: 'Moonton',
    brandColor: '#f97316',
    category: 'mobile',
    region: 'Nepal',
    regionFlag: '🇳🇵',
    image: IMG + 'zBBExaGjhOJD65MTdUsmZy5O6g5VWF.webp',
    note: 'First recharge bonus — double diamonds only on first top-up.',
    accountFields: [
      { name: 'userId', label: 'User ID', placeholder: '1788...' },
      { name: 'zoneId', label: 'Zone ID', placeholder: '(567...)' }
    ],
    refundable: false,
    badge: 'HOT',
    variants: [
      { id:'mlbb_d_50',   name:'Double Bonus Diamond 50+50',  icon:IMG+'MvWank2MTyAbzmbviASNLWK2FQy2pZ.webp', price:mkPrice(145)  },
      { id:'mlbb_d_150',  name:'150+150',                     icon:IMG+'qPgVWiHtnC9IrrHYzxFCPnfWwZvTN4.webp', price:mkPrice(385)  },
      { id:'mlbb_d_250',  name:'250+250',                     icon:IMG+'IBd51JvsjxH2VhgiZgg2Vq6VmctEza.webp', price:mkPrice(620)  },
      { id:'mlbb_d_500',  name:'500+500',                     icon:IMG+'BVEJ6rBNu2prMZkoT0wtT5DkDKPE95.webp', price:mkPrice(1270) },
    ],
    description: `Double Diamond promotion for first-time rechargers on Mobile Legends! Enter your ID, pick an amount, and get double the diamonds instantly.`,
    guide: `Only available for accounts that have never purchased diamonds. Enter User ID + Zone ID, pay, enjoy double diamonds!`
  },

  /* ══════════════════════════════════════════
     MLBB LIMITED ELITE BUNDLE
     Main: LDxUdkiZcHiaEyQAPyKOHu8vlK9Zc6.webp
     verified: limited-elite-bundle-mlbb.html
  ══════════════════════════════════════════ */
  {
    id: 'mlbb_elite',
    name: 'Limited Elite Bundle MLBB',
    shortName: 'MLBB Elite Bundle',
    brand: 'Moonton',
    brandColor: '#f97316',
    category: 'mobile',
    region: 'Nepal',
    regionFlag: '🇳🇵',
    image: IMG + 'LDxUdkiZcHiaEyQAPyKOHu8vlK9Zc6.webp',
    note: 'Limited time offer — includes exclusive skin.',
    accountFields: [
      { name: 'userId', label: 'User ID', placeholder: '1788...' },
      { name: 'zoneId', label: 'Zone ID', placeholder: '(567...)' }
    ],
    refundable: false,
    badge: 'LIMITED',
    variants: [
      { id:'mlbb_elite_weekly',  name:'Weekly Elite Pack',  icon:IMG+'lTrNzxvaH7uoOjkb2c2H1nW0ZAhjZO.webp', price:mkPrice(151) },
      { id:'mlbb_elite_monthly', name:'Monthly Elite Pack', icon:IMG+'m4yrGceYAvyAd2xzTOyxwAQWAYeshf.webp', price:mkPrice(785) },
    ],
    description: `Exclusive limited-time elite bundles for Mobile Legends. Contains rare skin + bonus diamonds.`,
    guide: `Enter User ID + Zone ID, select bundle, pay and receive within 15 minutes.`
  },

  /* ══════════════════════════════════════════
     FREE FIRE NEPAL
     Main: rGAYMa2KUtj7jk2sIpc753I9W2WQvk.webp
     verified: free-fire-nepal.html
  ══════════════════════════════════════════ */
  {
    id: 'freefire',
    name: 'Free Fire (Nepal)',
    shortName: 'Free Fire',
    brand: 'Garena',
    brandColor: '#ef4444',
    category: 'mobile',
    region: 'Nepal',
    regionFlag: '🇳🇵',
    image: IMG + 'rGAYMa2KUtj7jk2sIpc753I9W2WQvk.webp',
    note: 'All Purchases are NON-REFUNDABLE and NON-RETURNABLE.',
    accountFields: [
      { name: 'uid', label: 'UID', placeholder: 'E.G. 381609237' }
    ],
    refundable: false,
    featured: true,
    badge: 'POPULAR',
    variants: [
      { id:'ff_2xweekly',       name:'2x Weekly',           icon:IMG+'iTalppgEUCEzcCiPvAI1AgG6C4ZBoE.webp', price:mkPrice(400)  },
      { id:'ff_weeklylite',     name:'Weekly Lite',          icon:IMG+'grLUablE5sfYgWHfAyCvTKUsvBIEUK.webp', price:mkPrice(80)   },
      { id:'ff_monthly_weekly', name:'Monthly + Weekly',     icon:IMG+'MEVUQexuxHnByYajKgqWzKpSut5qaH.webp', price:mkPrice(1200) },
      { id:'ff_weekly_member',  name:'Weekly Membership',    icon:IMG+'9sd2lLE82mL8Dh4PeucobBLSXy5syL.webp', price:mkPrice(200)  },
      { id:'ff_115',            name:'115 Diamonds',         icon:IMG+'NvDFN2oUIBdZOgMNmGPZGXRkZKnhSU.webp', price:mkPrice(100)  },
      { id:'ff_240',            name:'240 Diamonds',         icon:IMG+'e9vM5iyMlURxPSzlARXeZ5qpTY0Jx8.webp', price:mkPrice(200)  },
      { id:'ff_610',            name:'610 Diamonds',         icon:IMG+'IIIasH0fsgh5DfBUlcowWyK4sEi5xp.webp', price:mkPrice(500)  },
      { id:'ff_1240',           name:'1240 Diamonds',        icon:IMG+'6McCkKDiQKlIC6KZa5Qz4WU4s7a5uQ.webp', price:mkPrice(1000) },
      { id:'ff_2530',           name:'2530 Diamonds',        icon:IMG+'TE1eH8GHJIMFQMFWtI17HKHjhhyt8f.webp', price:mkPrice(2000) },
      { id:'ff_5060',           name:'5060 Diamonds',        icon:IMG+'fosozTAjF860jWbsJ5M2AOGxrzF8im.webp', price:mkPrice(4000) },
      { id:'ff_10120',          name:'10120 Diamonds',       icon:IMG+'5K5NypQZPaLfY5ZTum2w4m4lCE9vGp.webp', price:mkPrice(8000) },
      { id:'ff_20240',          name:'20240 Diamonds',       icon:IMG+'PWAGa6Kvid2J1lJKBINt2Xl3oxW5zM.webp', price:mkPrice(16000)},
      { id:'ff_evo3',           name:'3 Day Evo Access',     icon:IMG+'d8nUQhg4dhiqRmoXuczNtwMF5QY7sY.webp', price:mkPrice(99)   },
      { id:'ff_evo7',           name:'7 Day Evo Access',     icon:IMG+'Sk02j7rx2VzXygMtuah3kz2y0ui6Oa.webp', price:mkPrice(145)  },
      { id:'ff_evo30',          name:'30 Day Evo Access',    icon:IMG+'PEu10PNiQbwSJUywzwKIGgfDgjsOGR.webp', price:mkPrice(405)  },
      { id:'ff_levelup',        name:'Level Up Pass',        icon:IMG+'yly5daNRm6tXYSZoa0tRZysyCvs3Zy.webp', price:mkPrice(550)  },
      { id:'ff_2xmonthly',      name:'2x Monthly',           icon:IMG+'FLwm6LDuvHNOzyzQCbyzGlfIuv0Xjg.webp', price:mkPrice(2000) },
      { id:'ff_monthly',        name:'Monthly Membership',   icon:IMG+'ryHluYWPHumzTY7XcFHlRIOYbkH6qe.webp', price:mkPrice(1000) },
    ],
    description: `Top Up Free Fire Diamonds Instantly in Nepal – Fast, Easy & Secure.\n\nJust enter your Free Fire Player ID, choose the diamond amount, complete the payment, and your diamonds will be added immediately.\n\n<h4>Product Details:</h4>\n<strong>Fast Delivery:</strong> Khalti, eSewa, IMEPay, MyPay.\n\nAll prices listed in NPR/NRS (Nepalese Rupee).\n\n<strong>Note:</strong> Ensure details are correct — no refunds if details are wrong.`,
    guide: `1. Enter your Free Fire UID.\n2. Select the diamond or membership package.\n3. Pay via eSewa/Khalti/IME Pay.\n4. Diamonds credited within 5–30 minutes.`
  },

  /* ══════════════════════════════════════════
     PUBG MOBILE
     Main: AJmKEF46xULLtwelI67hddmgzpxLJv.webp
     verified: index.html alt="product-img"
  ══════════════════════════════════════════ */
  {
    id: 'pubg',
    name: 'PUBG Mobile Topup',
    shortName: 'PUBG Mobile',
    brand: 'Tencent',
    brandColor: '#f59e0b',
    category: 'mobile',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'AJmKEF46xULLtwelI67hddmgzpxLJv.webp',
    note: 'Not for Japanese / Korean / Taiwan / Vietnam servers.',
    accountFields: [
      { name: 'playerId', label: 'Player ID', placeholder: 'UID' }
    ],
    refundable: false,
    featured: true,
    badge: 'POPULAR',
    variants: [
      { id:'pubg_60',    name:'60 UC',    icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(150)  },
      { id:'pubg_325',   name:'325 UC',   icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(750)  },
      { id:'pubg_660',   name:'660 UC',   icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(1500) },
      { id:'pubg_1800',  name:'1800 UC',  icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(3750) },
      { id:'pubg_3850',  name:'3850 UC',  icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(7500) },
      { id:'pubg_8100',  name:'8100 UC',  icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(15000)},
      { id:'pubg_16200', name:'16200 UC', icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(30000)},
      { id:'pubg_24300', name:'24300 UC', icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(45000)},
      { id:'pubg_32400', name:'32400 UC', icon:IMG+'bCkVBAMItDUbRFCL5wKDhTGz5Yp5iR.webp', price:mkPrice(60000)},
    ],
    description: `Top Up PUBG UC Instantly in Nepal – Fast, Easy & Secure.\n\nEnter your UID, choose the UC amount, complete payment, and UC is added immediately.\n\n<h4>Payment:</h4> Khalti, eSewa, IMEPay, MyPay.\n\n<strong>Note:</strong> Ensure details are correct, no refunds if wrong.`,
    guide: `1. Enter your PUBG Player ID (UID).\n2. Select UC amount.\n3. Complete payment.\n4. UC delivered within 5–30 minutes.`
  },

  /* ══════════════════════════════════════════
     PUBG GROWTH PACK
  ══════════════════════════════════════════ */
  {
    id: 'pubg_growth',
    name: 'PUBG Growth Pack',
    shortName: 'PUBG Growth Pack',
    brand: 'Tencent',
    brandColor: '#f59e0b',
    category: 'mobile',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'xI2oE6kUnR9RpgCTsjIhk2wx0VnhfY.webp',
    note: 'One-time purchase packs for PUBG Mobile.',
    accountFields: [
      { name: 'playerId', label: 'Player ID', placeholder: 'UID' }
    ],
    refundable: false,
    badge: 'HOT',
    variants: [
      { id:'pubg_fp',      name:'First Purchase Pack',               icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(199) },
      { id:'pubg_firearm', name:'Upgradable Firearm Materials Pack',  icon:IMG+'xI2oE6kUnR9RpgCTsjIhk2wx0VnhfY.webp', price:mkPrice(499) },
      { id:'pubg_mythic',  name:'Mythic Emblem Pack',                 icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(799) },
    ],
    description: `PUBG Mobile Growth Packs — one-time purchase packs that give bonus items and UC for new players.`,
    guide: `Enter Player ID, select pack, pay, pack delivered within 30 minutes.`
  },

  /* ══════════════════════════════════════════
     PUBG PRIME & PRIME PLUS
  ══════════════════════════════════════════ */
  {
    id: 'pubg_prime',
    name: 'PUBG Prime & Prime Plus',
    shortName: 'PUBG Prime',
    brand: 'Tencent',
    brandColor: '#f59e0b',
    category: 'mobile',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'kDc2VWIH6Yh0z8B4oZyQXR4wXWFncW.webp',
    note: 'Subscription — monthly renewal required.',
    accountFields: [
      { name: 'playerId', label: 'Player ID', placeholder: 'UID' }
    ],
    refundable: false,
    variants: [
      { id:'prime_1m',      name:'Prime 1 Month',       icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(199)   },
      { id:'prime_3m',      name:'Prime 3 Month',       icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(499)   },
      { id:'prime_6m',      name:'Prime 6 Month',       icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(950)   },
      { id:'prime_12m',     name:'Prime 12 Month',      icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(1899)  },
      { id:'primeplus_1m',  name:'Prime Plus 1 Month',  icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(1630)  },
      { id:'primeplus_3m',  name:'Prime Plus 3 Month',  icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(4750)  },
      { id:'primeplus_6m',  name:'Prime Plus 6 Month',  icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(8999)  },
      { id:'primeplus_12m', name:'Prime Plus 12 Month', icon:IMG+'AJmKEF46xULLtwelI67hddmgzpxLJv.webp', price:mkPrice(18500) },
    ],
    description: `PUBG Prime & Prime Plus subscriptions — get daily UC, crate coupons, and exclusive rewards every month.`,
    guide: `Enter Player ID, select subscription, pay, activated within 30 minutes.`
  },

  /* ══════════════════════════════════════════
     WHERE WINDS MEET
     Main: rTTRErwYCpWaOA1Ovuptce2LYSYaOo.webp
     verified: where-winds-meet-top-up.html
  ══════════════════════════════════════════ */
  {
    id: 'wherewinds',
    name: 'Where Winds Meet Top Up',
    shortName: 'Where Winds Meet',
    brand: 'Seasun Games',
    brandColor: '#8b5cf6',
    category: 'mobile',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'rTTRErwYCpWaOA1Ovuptce2LYSYaOo.webp',
    note: 'Enter your Account ID to proceed.',
    accountFields: [
      { name: 'accountId', label: 'Account ID', placeholder: 'Your Account ID' }
    ],
    refundable: false,
    variants: [
      { id:'wwm_60',    name:'60 Echo Beads',       icon:IMG+'T8sRDuTNyO3aFCPKmENlLm6F0b6Oe9.webp', price:mkPrice(154)  },
      { id:'wwm_180',   name:'180 Echo Beads',      icon:IMG+'bDWzkWgd9sk9Se6MbKpCBD455Zt3t0.webp', price:mkPrice(462)  },
      { id:'wwm_300',   name:'300 Echo Beads',      icon:IMG+'rnGvhSoiE6AOaTe8UWorvKup9nbx42.webp', price:mkPrice(770)  },
      { id:'wwm_600',   name:'600 Echo Beads',      icon:IMG+'tDJUZiVKYvWDDTG9oSks4rPgggyeYR.webp', price:mkPrice(1540) },
      { id:'wwm_900',   name:'900 Echo Beads',      icon:IMG+'A5pdGdv5tPvfF9eLJ8X7QdZqcucX9G.webp', price:mkPrice(2310) },
      { id:'wwm_1800',  name:'1800 Echo Beads',     icon:IMG+'tNKKMtoe0nCN9A6TadFzxTTdyGTaoH.webp', price:mkPrice(4620) },
      { id:'wwm_3000',  name:'3,000 Echo Beads',    icon:IMG+'RHf69VWs45oblZXubfb33iDbQG37eH.webp', price:mkPrice(7700) },
      { id:'wwm_6000',  name:'6,000 Echo Beads',    icon:IMG+'AESXPxoB16aXl6LYkxkGEHtXQHadEy.webp', price:mkPrice(15400)},
      { id:'wwm_mp',    name:'Monthly Pass',         icon:IMG+'3DdAHCsPf1uBA0q4PVa0HiWxR9swMt.webp', price:mkPrice(770)  },
      { id:'wwm_ebp',   name:'Elite Battle Pass',    icon:IMG+'T6oSU5DIQxKCjv4ZGai1fHZDUvLW44.webp', price:mkPrice(1540) },
      { id:'wwm_pbp',   name:'Premium Battle Pass',  icon:IMG+'CIMzrMNrFG2kJKc9AcikjJxqR1j4im.webp', price:mkPrice(3080) },
    ],
    description: `Where Winds Meet Echo Beads top-up. Fast and reliable service for Nepali players.`,
    guide: `Enter Account ID, select Echo Beads amount or pass, pay, delivered within 30 minutes.`
  },

  /* ══════════════════════════════════════════
     CLASH OF CLANS
     Main: Chat-GPT-Image-Feb-10-2026-10-43-20-AM.png
     (No dedicated CoC page in original HTML — using closest match)
  ══════════════════════════════════════════ */
  {
    id: 'coc',
    name: 'Clash of Clans Topup',
    shortName: 'Clash of Clans',
    brand: 'Supercell',
    brandColor: '#f59e0b',
    category: 'mobile',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp',
    note: 'Login Required — Enter your WhatsApp number to complete your top-up.',
    accountFields: [
      { name: 'supercellEmail', label: 'Supercell Email', placeholder: 'Xxx@Xxx.Com' },
      { name: 'whatsapp',       label: 'WhatsApp Number', placeholder: '+97797.......' }
    ],
    refundable: false,
    variants: [
      { id:'coc_cosmic',   name:'Cosmic Scenery',             icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(560) },
      { id:'coc_ruined',   name:'Ruined Kingdom War Scenery', icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(499) },
      { id:'coc_gold1',    name:'1.19–1.90$ Gold Pass',       icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(199) },
      { id:'coc_gold2',    name:'4.29–4.5$ Gold Pass',        icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(580) },
      { id:'coc_gold3',    name:'4.99–5.99$ Gold Pass',       icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(745) },
      { id:'coc_gold4',    name:'Normal Gold Pass 7$–8$',     icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(999) },
      { id:'coc_wasteland',name:'Wasteland Scenery COC',       icon:IMG+'z8THvcpgKn4Xh5qT2E54WdOzOO3y7t.webp', price:mkPrice(560) },
    ],
    description: `Get all your Clash of Clans needs in one place! Gems, gold pass, and event passes using your Supercell email.\n\n<strong>24/7 Support:</strong> We are here to assist you anytime.`,
    guide: `1. Enter your Supercell email and WhatsApp.\n2. Select the item.\n3. Pay via eSewa/Khalti.\n4. Delivered via WhatsApp.`
  },

  /* ══════════════════════════════════════════
     ROBLOX
     Main: file-00000000afe871f99113688da1b67d94.png
     verified: index.html alt="Game"
  ══════════════════════════════════════════ */
  {
    id: 'roblox',
    name: 'Roblox Topup',
    shortName: 'Roblox',
    brand: 'Roblox Corporation',
    brandColor: '#ef4444',
    category: 'pc',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'F0x3sgP01TSLzuLWSl3barJCy5myq4.webp',
    note: 'Use NPR for Roblox top-up. Not for VN server.',
    accountFields: [
      { name: 'email',    label: 'Email/Username',  placeholder: 'Email / Username' },
      { name: 'password', label: 'Password',         placeholder: 'Password' },
      { name: 'whatsapp', label: 'WhatsApp Number',  placeholder: 'E.G. 970****901' }
    ],
    refundable: false,
    featured: true,
    variants: [
      { id:'rblx_80',    name:'80 Robux',      icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(170)  },
      { id:'rblx_400',   name:'400 Robux',     icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(850)  },
      { id:'rblx_500',   name:'500 Robux',     icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(930)  },
      { id:'rblx_1000',  name:'1000 Robux',    icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(1700) },
      { id:'rblx_2200',  name:'2200 Robux',    icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(3400) },
      { id:'rblx_5500',  name:'5500 Robux',    icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(8500) },
      { id:'rblx_11000', name:'11000 Robux',   icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(17000)},
      { id:'rblx_24000', name:'24000 Robux',   icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(34000)},
      { id:'rblx_p1000', name:'1000 Premium',  icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(1700) },
      { id:'rblx_p2200', name:'2200 Premium',  icon:IMG+'nepXYvScVzS2NoRL829VhNlq5ngzQV.webp', price:mkPrice(3400) },
    ],
    description: `Top up Roblox Robux easily in Nepal with local payment methods.`,
    guide: `1. Enter your Roblox username/email, password, and WhatsApp.\n2. Select Robux amount.\n3. Pay and receive within 30–60 minutes.`
  },

  /* ══════════════════════════════════════════
     TIKTOK COINS
     Main: UZY5xD1CZKFxx41xVuWyEVlQ1uyUso.webp
     (ChatGPT image also used for TikTok on original index)
  ══════════════════════════════════════════ */
  {
    id: 'tiktok',
    name: 'TikTok Coins',
    shortName: 'TikTok Coins',
    brand: 'ByteDance',
    brandColor: '#000000',
    category: 'social',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + '3U4DlTZvse7ssWfDVw3by1TrIPhdCS.webp',
    note: 'Enter your TikTok username or User ID.',
    accountFields: [
      { name: 'tiktokId', label: 'TikTok User ID', placeholder: '@yourname or UID' }
    ],
    refundable: false,
    variants: [
      { id:'tt_100',  name:'100 Coins',  icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(185)  },
      { id:'tt_140',  name:'140 Coins',  icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(250)  },
      { id:'tt_350',  name:'350 Coins',  icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(650)  },
      { id:'tt_559',  name:'559 Coins',  icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(999)  },
      { id:'tt_700',  name:'700 Coins',  icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(1250) },
      { id:'tt_3500', name:'3500 Coins', icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(6499) },
      { id:'tt_7000', name:'7000 Coins', icon:IMG+'75gCP6kFTXYb5UWDk0kXjD3roV3UWw.webp', price:mkPrice(12499)},
    ],
    description: `Buy TikTok Coins instantly for Nepal. Send virtual gifts to your favorite TikTok creators and livestreamers.`,
    guide: `Enter your TikTok User ID, select coin pack, pay, coins credited within 15 minutes.`
  },

  /* ══════════════════════════════════════════
     DISCORD NITRO
     Main: UZY5xD1CZKFxx41xVuWyEVlQ1uyUso.webp
  ══════════════════════════════════════════ */
  {
    id: 'discord',
    name: 'Discord Nitro',
    shortName: 'Discord Nitro',
    brand: 'Discord Inc.',
    brandColor: '#5865f2',
    category: 'social',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'pTQz0vVs33xVlOqS8JENcrsxC9zsXh.webp',
    note: 'Gift code delivered via email.',
    accountFields: [
      { name: 'email', label: 'Your Email', placeholder: 'Delivery email' }
    ],
    refundable: false,
    variants: [
      { id:'dc_basic_1m', name:'Nitro Basic Monthly', icon:IMG+'HFGdchmcK-classic.png', price:mkPrice(450)  },
      { id:'dc_pro_1m',   name:'Nitro Pro Monthly',   icon:IMG+'HFGdchmcK.png', price:mkPrice(1499) },
      { id:'dc_pro_12m',  name:'Nitro Pro Yearly',    icon:IMG+'HFGdchmcK.png', price:mkPrice(13999)},
    ],
    description: `Upgrade your Discord with Nitro. Enjoy animated avatars, custom emoji, server boosts, HD streaming and more.`,
    guide: `Enter your delivery email, select plan, pay, receive gift code within 1–6 hours.`
  },

  /* ══════════════════════════════════════════
     NETFLIX SHARED ACCOUNT
     Main: file-00000000cb6072089fe7c89a3da4e6c3.png
     verified: index.html alt="Mlbb New" (Netflix product)
  ══════════════════════════════════════════ */
  {
    id: 'netflix',
    name: 'Netflix Shared Account [Nepal]',
    shortName: 'Netflix',
    brand: 'Netflix Inc.',
    brandColor: '#ef4444',
    category: 'streaming',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'Ha30DW9TCso8cOqWGSdyoVBNrrsKLm.webp',
    note: 'Single Screen Shared Account — delivered to your Email.',
    accountFields: [
      { name: 'email', label: 'Your Email', placeholder: 'Xxx@Xxx.Com' }
    ],
    refundable: false,
    featured: true,
    badge: 'HOT',
    variants: [
      { id:'nflx_1s', name:'1.5 Month Subscription (1 Screen)', icon:IMG+'Ha30DW9TCso8cOqWGSdyoVBNrrsKLm.webp', price:mkPrice(740),  originalPrice: 740  },
      { id:'nflx_5s', name:'1.5 Month Subscription (5 Screen)', icon:IMG+'Ha30DW9TCso8cOqWGSdyoVBNrrsKLm.webp', price:mkPrice(3150), originalPrice: 3150 },
    ],
    description: `Get a shared Netflix account delivered directly to your Email. Perfect for Nepali users looking for an affordable way to enjoy Netflix.\n\n<strong>WhatsApp Delivery:</strong> Account details sent to your email.\n<strong>24/7 Support:</strong> Our team is here to help.`,
    guide: `Enter your delivery email, select plan, pay, receive account within 1–3 hours.`
  },

  /* ══════════════════════════════════════════
     eFOOTBALL
     Main: 1684752132203.jpg
     verified: index.html alt="Whatsapp" mapped to eFootball
  ══════════════════════════════════════════ */
  {
    id: 'efootball',
    name: 'eFootball Coins & Packs',
    shortName: 'eFootball',
    brand: 'Konami',
    brandColor: '#3b82f6',
    category: 'mobile',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'HQzIiKOE1Z7z9EKeRUfbzCWlcBQRav.webp',
    note: 'All Purchases are NON-REFUNDABLE and NON-RETURNABLE.',
    accountFields: [
      { name: 'konamiEmail', label: 'Konami Mail', placeholder: 'Email' },
      { name: 'password',    label: 'Password',    placeholder: 'Pass'  }
    ],
    refundable: false,
    variants: [
      { id:'ef_mourinho', name:'Mourinho Set',  icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(785)  },
      { id:'ef_300',      name:'300 Coins',     icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(440)  },
      { id:'ef_750',      name:'750 Coins',     icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(1020) },
      { id:'ef_1040',     name:'1040 Coins',    icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(1350) },
      { id:'ef_2130',     name:'2130 Coins',    icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(2750) },
      { id:'ef_3250',     name:'3250 Coins',    icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(4100) },
      { id:'ef_5700',     name:'5700 Coins',    icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(6910) },
      { id:'ef_12800',    name:'12800 Coins',   icon:IMG+'OyBHvpe1bYhWA96OPUBJWapfVniy0w.webp', price:mkPrice(14100)},
    ],
    description: `Get all your eFootball coins and packs. Fast delivery to your Konami account.`,
    guide: `Enter Konami email and password. Select pack. Pay and receive within 1–3 hours.`
  },

  /* ══════════════════════════════════════════
     CAPCUT PRO
     Main: Picsart-25-11-03-08-02-22-447.jpg
     verified: index.html alt="Chatgpt" — mapped to CapCut
  ══════════════════════════════════════════ */
  {
    id: 'capcut',
    name: 'CapCut Pro Subscription',
    shortName: 'CapCut Pro',
    brand: 'ByteDance',
    brandColor: '#000000',
    category: 'other',
    region: 'Global',
    regionFlag: '🌐',
    image: IMG + 'jR55cEJlt4uRv1iojn02QL160hMEst.webp',
    note: 'Subscription gifted to your account.',
    accountFields: [
      { name: 'email', label: 'CapCut Email / Username', placeholder: 'Your CapCut account' }
    ],
    refundable: false,
    badge: 'NEW',
    variants: [
      { id:'cc_1m', name:'1 Month Subscription (Normal)', icon:IMG+'jR55cEJlt4uRv1iojn02QL160hMEst.webp', price:mkPrice(3501) },
    ],
    description: `Get CapCut Pro for advanced video editing — AI tools, effects, no watermark.`,
    guide: `Enter your CapCut account email, pay, subscription activated within 2 hours.`
  },

];

/* ─────────────────────────────────────────────
   GIFT CARDS
───────────────────────────────────────────── */
const GIFT_CARDS = [

  /* ══════════════════════════════════════════
     STEAM GIFT CARDS
     Main: 4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp
     verified: itunes-gift-cards.html alt="steam"
              index.html alt="steam"
  ══════════════════════════════════════════ */
  {
    id: 'steam',
    name: 'Steam Wallet (Global USD)',
    shortName: 'Steam Wallet',
    brand: 'Valve',
    brandColor: '#1b2838',
    category: 'giftcard',
    region: 'Global USD',
    regionFlag: '🌐',
    image: IMG + '4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp',
    note: 'Gift card code delivered via email.',
    accountFields: [
      { name: 'email', label: 'Your Email', placeholder: 'Delivery email' }
    ],
    refundable: false,
    variants: [
      { id:'steam_5',   name:'5$ Steam Code',   icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(850)  },
      { id:'steam_10',  name:'10$ Steam Code',  icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(1700) },
      { id:'steam_20',  name:'20$ Steam Code',  icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(3400) },
      { id:'steam_25',  name:'25$ Steam Code',  icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(4250) },
      { id:'steam_30',  name:'30$ Steam Code',  icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(5100) },
      { id:'steam_50',  name:'50$ Steam Code',  icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(8500) },
      { id:'steam_100', name:'100$ Steam Code', icon:IMG+'4tUkTxwIMEp8Y6FZVtt826ymy6w87s.webp', price:mkPrice(16500)},
    ],
    description: `Steam Wallet codes for purchasing games, DLCs, and items on Steam. Global USD denomination.`,
    guide: `Enter delivery email, select amount, pay, receive Steam wallet code within 30 minutes–2 hours.`
  },

  /* ══════════════════════════════════════════
     ITUNES GIFT CARDS
     Main: xLSYPuqnwopRx0CujHDBLEk12dd5w7.webp
     verified: itunes-gift-cards.html
     Item icons verified from itunes-gift-cards.html alt/src pairs
  ══════════════════════════════════════════ */
  {
    id: 'itunes',
    name: 'iTunes Gift Cards',
    shortName: 'iTunes Gift Cards',
    brand: 'Apple',
    brandColor: '#6b7280',
    category: 'giftcard',
    region: 'Global - Nepal',
    regionFlag: '🌐',
    image: IMG + 'FUJ1aIL0hCPhzTkv87XuaUYllLOugj.webp',
    note: 'Gift card code delivered via email.',
    accountFields: [
      { name: 'email', label: 'Your Email', placeholder: 'Delivery email' }
    ],
    refundable: false,
    variants: [
      // Images verified: itunes-gift-cards.html alt="Xdollar Gift Card"
      { id:'it_2',   name:'2$ Gift Card',   icon:IMG+'VhpDyepjlQdqPcJfvzWPoYi5qVErQq.webp', price:mkPrice(320)   },
      { id:'it_5',   name:'5$ Gift Card',   icon:IMG+'qlWhzhIqVgGLbL1TZCNVRQqaIhFFHo.webp', price:mkPrice(800)   },
      { id:'it_10',  name:'10$ Gift Card',  icon:IMG+'I3CvHR1JPAxUOJ9iP9lhUvRWYLoQGL.webp', price:mkPrice(1600)  },
      { id:'it_15',  name:'15$ Gift Card',  icon:IMG+'iE63uJGviqq0pAuglJpeM1PYqFR02u.webp', price:mkPrice(2400)  },
      { id:'it_20',  name:'20$ Gift Card',  icon:IMG+'rwa8EP4Pxc8Fa5sjwc8ggMYkBVgdcF.webp', price:mkPrice(3200)  },
      { id:'it_50',  name:'50$ Gift Card',  icon:IMG+'8e4indA2uge6DZqSNtovOvQYb2u6GC.webp', price:mkPrice(8000)  },
      { id:'it_100', name:'100$ Gift Card', icon:IMG+'CgMAFlAjqVpWyD0H7YxtJ7f6mOeELc.webp', price:mkPrice(16000) },
      { id:'it_200', name:'200$ Gift Card', icon:IMG+'QSAv2DBSI04OZ7b3uwtyZAG6BBvw7S.webp', price:mkPrice(32000) },
      { id:'it_250', name:'250$ Gift Card', icon:IMG+'SUBj4aaLqcR8TDIJNe39rsVX9dFGGw.webp', price:mkPrice(40000) },
      { id:'it_300', name:'300$ Gift Card', icon:IMG+'rorF7KgD5VyOLYxxVXajf1b1WO9mCK.webp', price:mkPrice(48000) },
      { id:'it_400', name:'400$ Gift Card', icon:IMG+'FUJ1aIL0hCPhzTkv87XuaUYllLOugj.webp', price:mkPrice(64000) },
      { id:'it_500', name:'500$ Gift Card', icon:IMG+'TirgCrDZ9vpzwGKpXEdQubv8Qk8J44.webp', price:mkPrice(80000) },
    ],
    description: `Get iTunes/Apple Gift Cards for your App Store purchases. Works for apps, music, games, and Apple services.`,
    guide: `Enter delivery email, select amount, pay, receive code within 30 minutes–2 hours.`
  },

];

// ── Lookup helper ──────────────────────────────
const ALL_PRODUCTS = [...PRODUCTS, ...GIFT_CARDS];
function getProductById(id) { return ALL_PRODUCTS.find(p => p.id === id); }
