/**
 * AMABELLEPEAU - Admin Back-Office Data Store (Offline-Resilient Snapshot v3.5)
 * Handles persistence for Merchants, Commissions, Influencer codes, Promos, Clients, and Orders.
 * Latest synced production snapshot embedded so updates remain intact even when disconnected from Supabase.
 */

const ADMIN_SNAPSHOT_VERSION = '2026-12-22T19:00:00Z';

const DEFAULT_MERCHANTS = [
  {
    "id": "merch-marie-andrea",
    "desc": "Maître savonnier, formateur et consultant. Spécialiste du traitement des problèmes dermatologiques à base de plantes. Fondatrice de la gamme AMABELLEPEAU avec plus de 20 ans d'expertise en savonnerie artisanale à base de plantes africaines.",
    "logo": "assets/images/synced/merch_logo_merch-marie-andrea.jpg",
    "name": "ETS Marie Andrea",
    "slug": "ets-marie-andrea",
    "owner": "Marie Andrea",
    "phone": "+225 07 09 72 40 96",
    "banner": "assets/images/synced/merch_banner_merch-marie-andrea.jpg",
    "status": "approved",
    "commune": "Cocody Riviera 3, Abidjan",
    "category": "Savonnerie Artisanale & Soins",
    "updatedAt": "2026-12-03T20:37:52.968Z",
    "isOfficial": true,
    "joinedDate": "15 Jan 2026",
    "waveNumber": "+225 07 09 72 40 96",
    "salesVolume": 3450000,
    "productsCount": 15,
    "commissionRate": 15
  },
  {
    "id": "merch-amabellebarbe",
    "desc": "Gamme exclusive de soins pour la barbe 100% naturels. L'huile de barbe AMABELLEBARBE est une révolution dans le monde des cosmétiques masculins.",
    "logo": "assets/images/products/amabellebarbe-homme.jpg",
    "name": "AMABELLEBARBE Homme",
    "slug": "amabellebarbe",
    "owner": "Direction AMABELLEPEAU",
    "phone": "+225 07 58 60 52 73",
    "banner": "assets/images/products/amabellebarbe-homme.jpg",
    "status": "approved",
    "commune": "Marcory Zone 4, Abidjan",
    "category": "Grooming & Soins Barbe",
    "updatedAt": "2026-12-03T20:42:12.631Z",
    "isOfficial": true,
    "joinedDate": "01 Fév 2026",
    "waveNumber": "+225 07 58 60 52 73",
    "salesVolume": 1850000,
    "productsCount": 4,
    "commissionRate": 15
  },
  {
    "id": "merch-amafleurdepeau",
    "desc": "Plongez dans l'univers d'AMAFLEURDEPEAU, où chaque soin a été conçu pour vous envelopper d'une délicatesse sans pareille.",
    "logo": "assets/images/synced/merch_logo_merch-amafleurdepeau.jpg",
    "name": "AMABELLEPEAU Rituels",
    "slug": "amafleurdepeau",
    "owner": "Direction AMABELLEPEAU",
    "phone": "+225 07 58 60 52 73",
    "banner": "assets/images/synced/merch_banner_merch-amafleurdepeau.jpg",
    "status": "approved",
    "commune": "Deux-Plateaux Vallons, Abidjan",
    "category": "Coffrets Cadeaux & Rituels",
    "updatedAt": "2026-12-06T18:37:17.342Z",
    "isOfficial": true,
    "joinedDate": "10 Fév 2026",
    "waveNumber": "+225 07 58 60 52 73",
    "salesVolume": 2200000,
    "productsCount": 3,
    "commissionRate": 15
  },
  {
    "id": "merch-aura-noire",
    "desc": "Chantillys fouettées à la main, karité bio de Korhogo et beurres de mangue sauvages.",
    "logo": "assets/images/products/3.png",
    "name": "Aura Noire Cosmetics",
    "slug": "aura-noire",
    "owner": "Salif Traoré",
    "phone": "+225 01 23 45 67 89",
    "banner": "assets/images/products/3.png",
    "status": "suspended",
    "commune": "Marcory Biétry, Abidjan",
    "category": "Beurres Rares d’Afrique",
    "updatedAt": "2026-12-03T11:19:44.283Z",
    "isOfficial": false,
    "joinedDate": "12 Mar 2026",
    "waveNumber": "+225 01 23 45 67 89",
    "salesVolume": 940000,
    "productsCount": 5,
    "commissionRate": 15
  }
];

const DEFAULT_DELETED_MERCHANTS = [
  "merch-maison-botanique",
  "maison-botanique",
  "merch-ivoire-naturals",
  "ivoire-naturals",
  "merch-botanica-sp",
  "botanica-san-pedro",
  "merch-bioclat-ci",
  "bioclat-ci"
];

const DEFAULT_PARTNERS = [
  {
    "id": "inf-1796318745309",
    "code": "JEANN73",
    "name": "jeannette ashley soulounganga",
    "rate": 15,
    "role": "influencer",
    "zone": "Cocody, Abidjan, Cote D'Ivoire",
    "phone": "+2250787508920",
    "handle": "@abidjan",
    "status": "active",
    "codeMode": "tracking_only",
    "roleLabel": "Ambassadeur / Influenceur",
    "updatedAt": "2026-12-08T22:16:07.926Z",
    "usesCount": 1,
    "joinedDate": "2026-12-03",
    "paidAmount": 0,
    "salesCount": 1,
    "salesVolume": 2500,
    "commissionDue": 375,
    "paidCommission": 0,
    "pendingBalance": 375,
    "salesGenerated": 2500,
    "discountPercent": 0,
    "commissionEarned": 375,
    "commissionPercent": 15,
    "uniqueCustomersCount": 3,
    "recurringCustomersCount": 0,
    "trackRecurringCustomers": true
  }
];

const DEFAULT_DELETED_PARTNERS = [
  "inf-4",
  "inf-3",
  "inf-2",
  "inf-1",
  "rep-4",
  "rep-3",
  "rep-2",
  "rep-1"
];

const DEFAULT_REPRESENTATIVES = DEFAULT_PARTNERS;
const DEFAULT_INFLUENCERS = DEFAULT_PARTNERS;

/** House-wide promotional codes without partner commission payout */
const HOUSE_PROMOS = {
  BEAUTE10:   { code: 'BEAUTE10',   discountPercent: 10, discountFixed: 0,    label: '10% de réduction' },
  AMABELLE20: { code: 'AMABELLE20', discountPercent: 20, discountFixed: 0,    label: '20% de réduction' },
  WELCOME:    { code: 'WELCOME',    discountPercent: 0,  discountFixed: 1000, label: '1 000 XOF offerts' }
};

/** Seeded synced tracked sales, payouts & recurring customers */
const DEFAULT_PARTNER_SALES = [
  {
    "id": "sale-ABP-MX8BX1ESLBCL",
    "code": "JEANN73",
    "date": "2026-12-04T01:53:14.025Z",
    "status": "pending_delivery",
    "commune": "Cocody",
    "orderId": "ABP-MX8BX1ESLBCL",
    "codeMode": "tracking_only",
    "credited": true,
    "buyerName": "IMI Promotion",
    "partnerId": "inf-1796318745309",
    "updatedAt": "2026-12-04T01:53:14.030Z",
    "buyerEmail": "imi.marketingnpromotion@gmail.com",
    "buyerPhone": "070108108",
    "customerKey": "tel:070108108",
    "discountXof": 0,
    "orderStatus": "payment_received",
    "partnerName": "jeannette ashley soulounganga",
    "partnerRole": "Ambassadeur / Influenceur",
    "subtotalXof": 2500,
    "netAmountXof": 2500,
    "commissionXof": 375,
    "orderTotalXof": 4000,
    "paymentMethod": "whatsapp",
    "commissionRate": 15,
    "deliveryFeeXof": 1500,
    "discountPercent": 0,
    "isRecurringAuto": false,
    "customerOrderSeq": 1,
    "attributionSource": "code_first",
    "isRecurringCustomer": false
  }
];

const DEFAULT_PARTNER_PAYOUTS = [
  {
    "id": "pay-seed-1",
    "code": "KOUAME15",
    "date": "2026-10-25",
    "notes": "Règlement commissions Octobre",
    "amount": 350000,
    "status": "paid",
    "provider": "wave",
    "partnerId": "rep-1",
    "reference": "TXN-WV-JM1025",
    "partnerName": "Jean-Marc Kouamé"
  },
  {
    "id": "pay-seed-2",
    "code": "AMABELLE10",
    "date": "2026-10-25",
    "notes": "Règlement commissions Octobre",
    "amount": 300000,
    "status": "paid",
    "provider": "wave",
    "partnerId": "inf-1",
    "reference": "TXN-WV-AK1025",
    "partnerName": "Aminata Koné"
  },
  {
    "id": "pay-seed-3",
    "code": "ESTELLE15",
    "date": "2026-10-24",
    "notes": "Règlement commissions Octobre",
    "amount": 300000,
    "status": "paid",
    "provider": "orange_money",
    "partnerId": "rep-2",
    "reference": "TXN-OM-EB1024",
    "partnerName": "Estelle Bamba"
  }
];

const DEFAULT_PARTNER_CUSTOMERS = [
  {
    "id": "cust-1796768167930-alh",
    "email": "mbewelle@hotmail.com",
    "phone": "+225 07 07 86 08 14",
    "commune": "",
    "linkedAt": "2026-12-08T22:16:07.926Z",
    "partnerId": "inf-1796318745309",
    "updatedAt": "2026-12-08T22:16:07.926Z",
    "customerId": "cli-1796768167923",
    "customerKey": "tel:0707860814",
    "lastOrderId": null,
    "ordersCount": 0,
    "partnerCode": "JEANN73",
    "partnerName": "jeannette ashley soulounganga",
    "phoneDigits": "0707860814",
    "customerName": "MBEWELE Obeo",
    "firstOrderId": null,
    "lastOrderDate": null,
    "firstOrderDate": null,
    "linkedAtSignUp": true,
    "totalSpentNetXof": 0,
    "totalCommissionXof": 0
  },
  {
    "id": "cust-1796754860189-p3s",
    "email": "ovrg.apparel@gmail.com",
    "phone": "+225 07 99 10 81 08",
    "commune": "",
    "linkedAt": "2026-12-08T18:34:20.187Z",
    "partnerId": "inf-1796318745309",
    "updatedAt": "2026-12-08T18:34:20.187Z",
    "customerId": "cli-1796754860186",
    "customerKey": "tel:0799108108",
    "lastOrderId": null,
    "ordersCount": 0,
    "partnerCode": "JEANN73",
    "partnerName": "jeannette ashley soulounganga",
    "phoneDigits": "0799108108",
    "customerName": "Virgile Obeo",
    "firstOrderId": null,
    "lastOrderDate": null,
    "firstOrderDate": null,
    "linkedAtSignUp": true,
    "totalSpentNetXof": 0,
    "totalCommissionXof": 0
  },
  {
    "id": "cust-1796347811538-meu",
    "email": "imi.marketingnpromotion@gmail.com",
    "phone": "",
    "commune": "Cocody",
    "linkedAt": "2026-12-04T01:30:11.537Z",
    "partnerId": "inf-1796318745309",
    "updatedAt": "2026-12-04T01:53:14.030Z",
    "customerId": null,
    "customerKey": "mail:imi.marketingnpromotion@gmail.com",
    "lastOrderId": "ABP-MX8BX1ESLBCL",
    "ordersCount": 1,
    "partnerCode": "JEANN73",
    "partnerName": "jeannette ashley soulounganga",
    "phoneDigits": "",
    "customerName": "IMI Promotion",
    "firstOrderId": "ABP-MX8BX1ESLBCL",
    "lastOrderDate": "2026-12-04T01:53:14.030Z",
    "firstOrderDate": "2026-12-04T01:53:14.030Z",
    "linkedAtSignUp": true,
    "totalSpentNetXof": 2500,
    "totalCommissionXof": 375
  }
];

const DEFAULT_PROMOTIONS = [
  {
    "id": "promo-1796566109828",
    "type": "banner",
    "badge": "Promotion",
    "title": "PACK FAMILIAL AMABELLEPEAU — 6 SAVONS",
    "active": true,
    "mediaUrl": "assets/images/synced/promo_img_promo-1796566109828.jpg",
    "subtitle": "Faites le plein de vos savons préférés !",
    "videoUrl": "",
    "startDate": "2026-12-06",
    "targetUrl": "Choisissez un assortiment de 6 savons AMABELLEPEAU ou optez pour 6 savons du même type.  Achetez 5 savons, recevez le 6ᵉ gratuitement !  Prix régulier : 15 000 FCFA Prix promo : 12 500 FCFA Vous économisez 2 500 FCFA — plus de 15%.  L’offre idéale pour toute la famille ou pour faire le plein de vos essentiels.  AMABELLEPEAU — La nature à fleur de peau !  Retrouvez-nous sur les réseaux : @amabellepeau et produitsamabellepeau",
    "updatedAt": "2026-12-06T14:08:29.829Z"
  },
  {
    "id": "promo-1",
    "type": "banner",
    "badge": "Offre Spéciale",
    "title": "Offre Découverte de Bienvenue : -20% sur tout les produits Promo",
    "active": true,
    "endDate": "2026-12-31",
    "mediaUrl": "assets/images/synced/promo_img_promo-1.jpg",
    "subtitle": "Utilisez le code promo exclusif AMABELLE20 lors de votre commande.",
    "videoUrl": "",
    "startDate": "2026-10-01",
    "targetUrl": "catalogue.html",
    "updatedAt": "2026-12-03T19:07:28.079Z"
  },
  {
    "id": "promo-2",
    "type": "video",
    "badge": "Vidéo & Démo",
    "title": "Spotlight : AMABELLEBARBE Huile 100% Naturelle",
    "active": true,
    "endDate": "2026-12-31",
    "mediaUrl": "assets/images/products/amabellebarbe-homme.jpg",
    "subtitle": "Découvrez la vidéo exclusive du rituel d'entretien de barbe haut de gamme.",
    "videoUrl": "",
    "startDate": "2026-10-15",
    "targetUrl": "produit.html?id=prod-kit-barbe-amabellebarbe",
    "updatedAt": "2026-12-03T19:07:34.466Z"
  },
  {
    "id": "promo-3",
    "type": "advert",
    "badge": "Édition Prestige",
    "title": "Coffret Signature AMAFLEURDEPEAU Édition Limitée",
    "active": true,
    "endDate": "2026-12-31",
    "mediaUrl": "assets/images/synced/promo_img_promo-3.jpg",
    "subtitle": "L'alliance du beurre de karité, du miel sauvage et du curcuma d'exception.",
    "videoUrl": "",
    "startDate": "2026-10-20",
    "targetUrl": "produit.html?id=prod-coffret-signature",
    "updatedAt": "2026-12-03T19:07:40.427Z"
  }
];

const DEFAULT_DELETED_PROMOTIONS = [];

const DEFAULT_ORDERS = [
  {
    "id": "ABP-MX8BX1ESLBCL",
    "date": "03 déc. 2026, 20:53",
    "email": "imi.marketingnpromotion@gmail.com",
    "items": "Le CLARYLEX — Visage & Corps (200 g) (x1)",
    "notes": "",
    "phone": "070108108",
    "total": 4000,
    "address": "Cocody, villa 108 (18 eme commissariat)",
    "commune": "Cocody",
    "codeMode": "tracking_only",
    "discount": 0,
    "landmark": "18 eme commissariat",
    "merchant": "ETS Marie Andrea",
    "rawItems": [
      {
        "id": "prod-clarylex-featured",
        "qty": 1,
        "name": "Le CLARYLEX — Visage & Corps (200 g)",
        "price": 2500,
        "merchant": "ETS Marie Andrea",
        "merchantId": "ets-marie-andrea"
      }
    ],
    "subtotal": 2500,
    "createdAt": "2026-12-04T01:53:14.025Z",
    "partnerId": "inf-1796318745309",
    "promoCode": "JEANN73",
    "updatedAt": "2026-12-04T01:53:14.025Z",
    "deliveryFee": 1500,
    "netSubtotal": 2500,
    "orderNumber": "ABP-MX8BX1ESLBCL",
    "orderStatus": "payment_received",
    "partnerName": "jeannette ashley soulounganga",
    "customerName": "IMI Promotion",
    "merchantSlug": "ets-marie-andrea",
    "paymentLabel": "WhatsApp Business",
    "paymentMethod": "whatsapp",
    "paymentStatus": "succeeded",
    "deliveryMethod": "Livraison Standard Abidjan (24-48h)",
    "discountPercent": 0,
    "commissionAmount": 375,
    "customerOrderSeq": 1,
    "attributionSource": "code_first",
    "commissionPercent": 15,
    "isRecurringCustomer": false
  },
  {
    "id": "AB-1048",
    "date": "29 Oct 2026, 13:45",
    "items": "Savon CLARYLEX (200 g) x 2, Savon Miel x 1",
    "phone": "+225 07 88 12 34",
    "total": 13000,
    "commune": "Cocody Angré",
    "merchant": "ETS Marie Andrea",
    "subtotal": 11500,
    "deliveryFee": 1500,
    "orderStatus": "preparing",
    "customerName": "Mariam Coulibaly",
    "paymentMethod": "wave",
    "paymentStatus": "succeeded"
  },
  {
    "id": "AB-1047",
    "date": "29 Oct 2026, 12:20",
    "items": "Kit Entretien Barbe AMABELLEBARBE x 1",
    "phone": "+225 05 44 22 11",
    "total": 16500,
    "commune": "Marcory Zone 4",
    "merchant": "AMABELLEBARBE Homme",
    "subtotal": 15000,
    "deliveryFee": 1500,
    "orderStatus": "out_for_delivery",
    "customerName": "Yapi Kouamé",
    "paymentMethod": "orange_money",
    "paymentStatus": "succeeded"
  },
  {
    "id": "AB-1046",
    "date": "29 Oct 2026, 10:15",
    "items": "Coffret Signature AMAFLEURDEPEAU x 1",
    "phone": "+225 01 23 89 76",
    "total": 19500,
    "commune": "Plateau",
    "merchant": "AMAFLEURDEPEAU Rituels",
    "subtotal": 18000,
    "deliveryFee": 1500,
    "orderStatus": "delivered",
    "customerName": "Grace Amani",
    "paymentMethod": "wave",
    "paymentStatus": "succeeded"
  },
  {
    "id": "AB-1045",
    "date": "29 Oct 2026, 09:30",
    "items": "Savon Henné & Curcuma x 3",
    "phone": "+225 07 55 11 99",
    "total": 12500,
    "commune": "Yopougon Maroc",
    "merchant": "ETS Marie Andrea",
    "subtotal": 10500,
    "deliveryFee": 2000,
    "orderStatus": "pending_payment",
    "customerName": "Stéphane B.",
    "paymentMethod": "cod",
    "paymentStatus": "pending"
  },
  {
    "id": "AB-1044",
    "date": "28 Oct 2026, 16:40",
    "items": "Savon Gel Aloès x 2, Savon Carapa x 1",
    "phone": "+225 05 99 33 22",
    "total": 12000,
    "commune": "Riviera Bonoumin",
    "merchant": "ETS Marie Andrea",
    "subtotal": 10500,
    "deliveryFee": 1500,
    "orderStatus": "delivered",
    "customerName": "Fanta Touré",
    "paymentMethod": "wave",
    "paymentStatus": "succeeded"
  }
];

const DEFAULT_SUBSCRIBERS = [
  {
    "id": "sub-1",
    "name": "Awa Konan",
    "email": "awa.konan@gmail.com",
    "phone": "+225 07 48 99 21 00",
    "status": "active",
    "interest": "Savons dermatologiques & Teint",
    "subscribedAt": "28 Oct 2026 14:22"
  },
  {
    "id": "sub-2",
    "name": "Jean-Marc Kouassi",
    "email": "jm.kouassi@outlook.com",
    "phone": "+225 05 01 22 34 56",
    "status": "active",
    "interest": "Soins Barbe & Homme (AMABELLEBARBE)",
    "subscribedAt": "27 Oct 2026 09:15"
  },
  {
    "id": "sub-3",
    "name": "Fatou Bamba",
    "email": "fatoubamba.ci@yahoo.fr",
    "phone": "+225 01 44 88 12 30",
    "status": "active",
    "interest": "Coffrets Rituels & Cadeaux",
    "subscribedAt": "26 Oct 2026 18:40"
  }
];

const DEFAULT_DELETED_SUBSCRIBERS = [];

const DEFAULT_CLIENT_ACCOUNTS = [
  {
    "id": "cli-1796768167955-rqp",
    "name": "MBEWELE Obeo",
    "email": "mbewelle@hotmail.com",
    "phone": "+225 07 07 86 08 14",
    "commune": "",
    "lastName": "Obeo",
    "addresses": [],
    "createdAt": "2026-12-08T22:16:07.910Z",
    "firstName": "MBEWELE",
    "updatedAt": "2026-12-08T22:16:07.910Z",
    "referredAt": "2026-12-08T22:16:07.910Z",
    "authProvider": "email",
    "passwordHash": "3eed418e811307a6d5f81050624b3e0e8115d3cbc36c8d23c314d746b69d7bd6",
    "referredByCode": "JEANN73",
    "referredByCodeMode": "tracking_only",
    "referredByPartnerId": "inf-1796318745309",
    "referredByPartnerName": "jeannette ashley soulounganga"
  },
  {
    "id": "cli-1796754860203-ewt",
    "name": "Virgile Obeo",
    "email": "ovrg.apparel@gmail.com",
    "phone": "+225 07 99 10 81 08",
    "commune": "",
    "lastName": "Obeo",
    "addresses": [],
    "createdAt": "2026-12-08T18:34:20.176Z",
    "firstName": "Virgile",
    "updatedAt": "2026-12-08T18:34:20.176Z",
    "referredAt": "2026-12-08T18:34:20.176Z",
    "authProvider": "email",
    "passwordHash": "5bff40a09c92f0a55a9689e7333cf8a403ed853edd6f4807d73bdeb8481333d5",
    "referredByCode": "JEANN73",
    "referredByCodeMode": "tracking_only",
    "referredByPartnerId": "inf-1796318745309",
    "referredByPartnerName": "jeannette ashley soulounganga"
  }
];

const AdminStore = {
  SNAPSHOT_VERSION: ADMIN_SNAPSHOT_VERSION,
  SNAPSHOT_APPLIED_KEY: 'abp_admin_snapshot_ver',
  OUTBOX_KEY: 'abp_admin_outbox_v1',

  _getDirtyDomains: function() {
    try {
      const raw = localStorage.getItem(this.OUTBOX_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch (e) {}
    return [];
  },

  _markDomainDirty: function(domain, reason) {
    if (!domain) return;
    try {
      const list = this._getDirtyDomains();
      if (!list.includes(String(domain))) {
        list.push(String(domain));
        localStorage.setItem(this.OUTBOX_KEY, JSON.stringify(list));
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_cloud_sync_offline', {
          detail: { source: 'admin', domain, reason: reason || 'offline', pendingCount: list.length }
        }));
      }
    } catch (e) {}
  },

  _clearDomainDirty: function(domain) {
    try {
      const list = this._getDirtyDomains().filter(d => d !== String(domain));
      localStorage.setItem(this.OUTBOX_KEY, JSON.stringify(list));
    } catch (e) {}
  },

  _mergeArrayByTimestamp: function(localArr, snapArr, keyFn, deletedSet, snapTs) {
    const map = new Map();
    const listLocal = Array.isArray(localArr) ? localArr : [];
    const listSnap = Array.isArray(snapArr) ? snapArr : [];

    listLocal.forEach(item => {
      const k = keyFn(item);
      if (!k || (deletedSet && deletedSet.has(k))) return;
      map.set(k, item);
    });

    listSnap.forEach(sItem => {
      const k = keyFn(sItem);
      if (!k || (deletedSet && deletedSet.has(k))) return;
      const lItem = map.get(k);
      if (!lItem) {
        map.set(k, { ...sItem });
      } else {
        const ct = sItem.updatedAt ? Date.parse(sItem.updatedAt) : snapTs;
        const lt = lItem.updatedAt ? Date.parse(lItem.updatedAt) : (lItem.createdAt ? Date.parse(lItem.createdAt) : 0);
        const ltValid = !isNaN(lt) && lt > 0;
        if (!ltValid || ct > lt) {
          map.set(k, { ...lItem, ...sItem });
        }
      }
    });

    return Array.from(map.values());
  },

  _ensureSnapshotApplied: function() {
    if (this._snapshotChecked) return;
    this._snapshotChecked = true;
    try {
      const applied = localStorage.getItem(this.SNAPSHOT_APPLIED_KEY);
      if (applied === this.SNAPSHOT_VERSION) return;

      const snapTs = Date.parse(this.SNAPSHOT_VERSION);

      // Helper for merging deleted ID lists with snapshot deletions (unless item was edited AFTER snapTs)
      const mergeDeleted = (delKey, defaultDeleted, localItems, itemKeyFn) => {
        let localDel = [];
        try {
          const r = localStorage.getItem(delKey);
          if (r) {
            const p = JSON.parse(r);
            if (Array.isArray(p)) localDel = p.map(String);
          }
        } catch (e) {}
        const set = new Set(localDel);
        const localMap = new Map();
        (Array.isArray(localItems) ? localItems : []).forEach(it => {
          const k = itemKeyFn(it);
          if (k) localMap.set(k, it);
        });
        (defaultDeleted || []).forEach(did => {
          const k = String(did);
          const lItem = localMap.get(k);
          if (!lItem) {
            set.add(k);
          } else {
            const lt = lItem.updatedAt ? Date.parse(lItem.updatedAt) : 0;
            if (!lt || isNaN(lt) || lt < snapTs) set.add(k);
          }
        });
        localStorage.setItem(delKey, JSON.stringify(Array.from(set)));
        return set;
      };

      const parseLS = (k) => {
        try {
          const r = localStorage.getItem(k);
          if (r) {
            const p = JSON.parse(r);
            if (Array.isArray(p)) return p;
          }
        } catch (e) {}
        return null;
      };

      // 1. Merchants
      const localMerch = parseLS(this.MERCHANTS_KEY);
      const delMerchSet = mergeDeleted(this.DELETED_MERCHANTS_KEY, DEFAULT_DELETED_MERCHANTS, localMerch, m => m && String(m.slug || m.id));
      const mergedMerch = this._mergeArrayByTimestamp(localMerch, DEFAULT_MERCHANTS, m => m && String(m.slug || m.id), delMerchSet, snapTs);
      this._writeMerchantsRaw(mergedMerch);

      // 2. Partners
      const localPartners = parseLS(this.PARTNERS_KEY);
      const delPartnerSet = mergeDeleted(this.DELETED_PARTNERS_KEY, DEFAULT_DELETED_PARTNERS, localPartners, p => p && String(p.id));
      const mergedPartners = this._mergeArrayByTimestamp(localPartners, DEFAULT_PARTNERS, p => p && String(p.id), delPartnerSet, snapTs);
      localStorage.setItem(this.PARTNERS_KEY, JSON.stringify(mergedPartners));
      localStorage.setItem('abp_admin_representatives', JSON.stringify(mergedPartners));
      localStorage.setItem('abp_admin_influencers', JSON.stringify(mergedPartners));

      // 3. Promotions
      const localPromos = parseLS('abp_admin_promotions');
      const delPromoSet = mergeDeleted(this.DELETED_PROMOS_KEY, DEFAULT_DELETED_PROMOTIONS, localPromos, p => p && String(p.id));
      const mergedPromos = this._mergeArrayByTimestamp(localPromos, DEFAULT_PROMOTIONS, p => p && String(p.id), delPromoSet, snapTs);
      this._writePromotionsRaw(mergedPromos);

      // 4. Orders, Sales, Payouts, Customers, Subscribers, Clients
      const mergedOrders = this._mergeArrayByTimestamp(parseLS('abp_admin_orders'), DEFAULT_ORDERS, o => o && String(o.id || o.orderNumber).toUpperCase(), null, snapTs);
      localStorage.setItem('abp_admin_orders', JSON.stringify(mergedOrders));

      const mergedSales = this._mergeArrayByTimestamp(parseLS(this.PARTNER_SALES_KEY), DEFAULT_PARTNER_SALES, s => s && String(s.orderId || s.id).toUpperCase(), null, snapTs);
      localStorage.setItem(this.PARTNER_SALES_KEY, JSON.stringify(mergedSales));

      const mergedPayouts = this._mergeArrayByTimestamp(parseLS(this.PARTNER_PAYOUTS_KEY), DEFAULT_PARTNER_PAYOUTS, p => p && String(p.id), null, snapTs);
      localStorage.setItem(this.PARTNER_PAYOUTS_KEY, JSON.stringify(mergedPayouts));

      const mergedCusts = this._mergeArrayByTimestamp(parseLS(this.PARTNER_CUSTOMERS_KEY), DEFAULT_PARTNER_CUSTOMERS, c => c && String(c.customerKey), null, snapTs);
      localStorage.setItem(this.PARTNER_CUSTOMERS_KEY, JSON.stringify(mergedCusts));

      const localSubs = parseLS('abp_newsletter_subscribers');
      const delSubSet = mergeDeleted(this.DELETED_SUBS_KEY, DEFAULT_DELETED_SUBSCRIBERS, localSubs, s => s && String(s.id));
      const mergedSubs = this._mergeArrayByTimestamp(localSubs, DEFAULT_SUBSCRIBERS, s => s && String(s.id), delSubSet, snapTs);
      localStorage.setItem('abp_newsletter_subscribers', JSON.stringify(mergedSubs));

      const mergedClients = this._mergeArrayByTimestamp(parseLS(this.CLIENT_ACCOUNTS_KEY), DEFAULT_CLIENT_ACCOUNTS, c => c && c.email && String(c.email).toLowerCase(), null, snapTs);
      localStorage.setItem(this.CLIENT_ACCOUNTS_KEY, JSON.stringify(mergedClients));

      localStorage.setItem(this.SNAPSHOT_APPLIED_KEY, this.SNAPSHOT_VERSION);
    } catch (e) {
      console.warn('[AdminStore] snapshot bootstrap error:', e);
    }
  },

  _writeMerchantsRaw: function(data) {
    if (typeof ABPStorage !== 'undefined') {
      const slimMerch = data.map(m => {
        const out = Object.assign({}, m);
        if (out.logo && out.logo.startsWith('data:')) {
          ABPStorage.setImage('merch_logo_' + m.id, out.logo);
          out.logo = 'idb:merch_logo_' + m.id;
        }
        if (out.banner && out.banner.startsWith('data:')) {
          ABPStorage.setImage('merch_banner_' + m.id, out.banner);
          out.banner = 'idb:merch_banner_' + m.id;
        }
        return out;
      });
      ABPStorage.safeSetItem(this.MERCHANTS_KEY, JSON.stringify(slimMerch));
    } else {
      localStorage.setItem(this.MERCHANTS_KEY, JSON.stringify(data));
    }
  },

  _writePromotionsRaw: function(data) {
    if (typeof ABPStorage !== 'undefined') {
      const slimPromo = data.map(pr => {
        let updatedMedia = pr.mediaUrl;
        if (pr.mediaUrl && pr.mediaUrl.startsWith('data:')) {
          ABPStorage.setImage('promo_img_' + pr.id, pr.mediaUrl);
          updatedMedia = 'idb:promo_img_' + pr.id;
        }
        let updatedVideo = pr.videoUrl;
        if (pr.videoUrl && pr.videoUrl.startsWith('data:')) {
          ABPStorage.setImage('promo_vid_' + pr.id, pr.videoUrl);
          updatedVideo = 'idb:promo_vid_' + pr.id;
        }
        return Object.assign({}, pr, { mediaUrl: updatedMedia, videoUrl: updatedVideo });
      });
      ABPStorage.safeSetItem('abp_admin_promotions', JSON.stringify(slimPromo));
    } else {
      localStorage.setItem('abp_admin_promotions', JSON.stringify(data));
    }
  },

  // ── Merchants ──
  MERCHANTS_KEY: 'abp_admin_merchants',
  DELETED_MERCHANTS_KEY: 'abp_deleted_merchants_v1',

  getDeletedMerchantIds: function() {
    this._ensureSnapshotApplied();
    try {
      const s = localStorage.getItem(this.DELETED_MERCHANTS_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch(e) {}
    return [...DEFAULT_DELETED_MERCHANTS];
  },

  _slugify: function(str) {
    return String(str || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  },

  getMerchants: function() {
    let list = null;
    const deletedIds = this.getDeletedMerchantIds();
    try {
      const s = localStorage.getItem(this.MERCHANTS_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) {
          const activeDefaults = DEFAULT_MERCHANTS.filter(defM =>
            !deletedIds.includes(String(defM.id)) && !deletedIds.includes(String(defM.slug))
          );
          list = activeDefaults.map(defM => {
            const saved = parsed.find(sm => sm.id === defM.id || sm.slug === defM.slug);
            if (!saved) return { ...defM };
            return {
              ...defM,
              ...saved,
              logo: saved.logo || defM.logo,
              banner: saved.banner || defM.banner,
              desc: saved.desc || defM.desc
            };
          });
          const customMerchants = parsed.filter(pm =>
            !deletedIds.includes(String(pm.id)) &&
            !DEFAULT_MERCHANTS.some(dm => dm.id === pm.id || dm.slug === pm.slug)
          );
          list = [...list, ...customMerchants];
        }
      }
    } catch(e){}

    if (!list) {
      list = DEFAULT_MERCHANTS.filter(defM =>
        !deletedIds.includes(String(defM.id)) && !deletedIds.includes(String(defM.slug))
      ).map(m => ({ ...m }));
      this.saveMerchants(list, true);
    }

    // Hydrate logos/banners from IndexedDB cache; never leak raw idb: URLs before IDB loads
    list.forEach(m => {
      const defMatch = DEFAULT_MERCHANTS.find(dm => dm.id === m.id || dm.slug === m.slug);
      const safeLogoFb = (defMatch && defMatch.logo && !String(defMatch.logo).startsWith('idb:')) ? defMatch.logo : '';
      const safeBannerFb = (defMatch && defMatch.banner && !String(defMatch.banner).startsWith('idb:')) ? defMatch.banner : 'assets/images/products/savon-henne-curcuma.jpg';

      if (typeof ABPStorage !== 'undefined' && ABPStorage.cache) {
        const logoKey = m.logo && String(m.logo).startsWith('idb:') ? m.logo.replace('idb:', '') : 'merch_logo_' + m.id;
        const logo = ABPStorage.getImage(logoKey);
        if (logo) m.logo = logo;
        else if (m.logo && String(m.logo).startsWith('idb:')) m.logo = safeLogoFb;

        const bannerKey = m.banner && String(m.banner).startsWith('idb:') ? m.banner.replace('idb:', '') : 'merch_banner_' + m.id;
        const banner = ABPStorage.getImage(bannerKey);
        if (banner) m.banner = banner;
        else if (m.banner && String(m.banner).startsWith('idb:')) m.banner = safeBannerFb;
      } else {
        if (m.logo && String(m.logo).startsWith('idb:')) m.logo = safeLogoFb;
        if (m.banner && String(m.banner).startsWith('idb:')) m.banner = safeBannerFb;
      }
    });

    return list;
  },

  getMerchantById: function(idOrSlug) {
    if (!idOrSlug) return null;
    const all = this.getMerchants();
    const raw = String(idOrSlug).trim();
    const clean = this._slugify(raw);

    // 1. Exact ID or exact slug match
    let found = all.find(m =>
      m.id === raw ||
      (m.slug && m.slug.toLowerCase() === raw.toLowerCase()) ||
      (m.id && m.id.toLowerCase().replace(/^merch-/, '') === clean) ||
      (m.slug && this._slugify(m.slug) === clean) ||
      (m.name && this._slugify(m.name) === clean)
    );
    if (found) return found;

    // 2. Partial fallback only for multi-char clean tokens
    if (clean.length >= 4) {
      found = all.find(m => m.name && this._slugify(m.name).includes(clean));
    }
    return found || null;
  },

  /** Returns all products from ProductStore belonging to a merchant */
  getProductsForMerchant: function(merchantOrId) {
    if (typeof ProductStore === 'undefined') return [];
    const m = (typeof merchantOrId === 'object' && merchantOrId) ? merchantOrId : this.getMerchantById(merchantOrId);
    if (!m) return [];

    const allProducts = ProductStore.getAll();
    const mId = String(m.id || '').toLowerCase();
    const mIdBare = mId.replace(/^merch-/, '');
    const mSlug = String(m.slug || '').toLowerCase();
    const mName = String(m.name || '').toLowerCase().trim();
    const mSlugNorm = this._slugify(m.name);

    return allProducts.filter(p => {
      const pMId = String(p.merchantId || '').toLowerCase().trim();
      const pMerch = String(p.merchant || '').toLowerCase().trim();
      const pBrand = String(p.brand || '').toLowerCase().trim();

      if (pMId && (pMId === mId || pMId === mIdBare || pMId === mSlug || pMId === mSlugNorm)) return true;
      if (pMerch && (pMerch === mName || this._slugify(pMerch) === mSlug || this._slugify(pMerch) === mSlugNorm)) return true;

      // Official brand mappings
      if (mSlug === 'ets-marie-andrea' && (pBrand === 'amabellepeau' || pMerch.includes('marie andrea'))) return true;
      if (mSlug === 'amabellebarbe' && pBrand === 'amabellebarbe') return true;
      if (mSlug === 'amafleurdepeau' && pBrand === 'amafleurdepeau') return true;
      return false;
    });
  },

  /** Formats an ISO timestamp or legacy date string cleanly in French */
  formatUpdateDate: function(val) {
    if (!val) return '—';
    const str = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
      const d = new Date(str);
      if (!isNaN(d.getTime())) {
        return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) +
               ' · ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      }
    }
    return str;
  },

  /** Returns latest synchronized ISO timestamp or display date across merchant profile and its products */
  getMerchantLastUpdated: function(merchantOrId) {
    const m = (typeof merchantOrId === 'object' && merchantOrId) ? merchantOrId : this.getMerchantById(merchantOrId);
    if (!m) return '—';
    let bestTs = 0;
    let bestVal = m.updatedAt || m.joinedDate || '—';

    if (m.updatedAt) {
      const t = Date.parse(m.updatedAt);
      if (!isNaN(t)) {
        bestTs = t;
        bestVal = m.updatedAt;
      }
    }

    if (typeof ProductStore !== 'undefined') {
      const linked = this.getProductsForMerchant(m);
      linked.forEach(p => {
        if (p && p.updatedAt) {
          const pt = Date.parse(p.updatedAt);
          if (!isNaN(pt) && pt > bestTs) {
            bestTs = pt;
            bestVal = p.updatedAt;
          }
        }
      });
    }
    return bestVal;
  },

  /** Updates only a merchant's local updatedAt timestamp (without pushing stale merchant profile to cloud) */
  touchMerchantUpdatedAt: function(merchantOrId, isoTimestamp) {
    if (!merchantOrId) return null;
    const target = (typeof merchantOrId === 'object') ? this.getMerchantById(merchantOrId.id || merchantOrId.slug || merchantOrId.name) : this.getMerchantById(merchantOrId);
    if (!target) return null;
    const list = this.getMerchants();
    const idx = list.findIndex(x => x.id === target.id);
    if (idx === -1) return null;
    const nowIso = isoTimestamp || new Date().toISOString();
    list[idx] = { ...list[idx], updatedAt: nowIso };
    this.saveMerchants(list, true);
    return list[idx];
  },

  /** Returns live product count for a merchant (falls back to stored productsCount if ProductStore unavailable) */
  getMerchantProductCount: function(merchantOrId) {
    const m = (typeof merchantOrId === 'object' && merchantOrId) ? merchantOrId : this.getMerchantById(merchantOrId);
    if (!m) return 0;
    if (typeof ProductStore !== 'undefined') {
      return this.getProductsForMerchant(m).length;
    }
    return Number(m.productsCount) || 0;
  },

  saveMerchants: function(data, skipCloudPush) {
    try {
      if (typeof ABPStorage !== 'undefined') {
        const slimMerch = data.map(m => {
          const out = Object.assign({}, m);
          if (out.logo && out.logo.startsWith('data:')) {
            ABPStorage.setImage('merch_logo_' + m.id, out.logo);
            out.logo = 'idb:merch_logo_' + m.id;
          }
          if (out.banner && out.banner.startsWith('data:')) {
            ABPStorage.setImage('merch_banner_' + m.id, out.banner);
            out.banner = 'idb:merch_banner_' + m.id;
          }
          return out;
        });
        ABPStorage.safeSetItem(this.MERCHANTS_KEY, JSON.stringify(slimMerch));
      } else {
        localStorage.setItem(this.MERCHANTS_KEY, JSON.stringify(data));
      }
      if (!skipCloudPush) {
        this.pushMerchantsToCloud(data);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_merchants_updated', { detail: data }));
      }
    } catch (e) {
      console.warn('saveMerchants error:', e);
    }
  },

  _getCloudConfig: function() {
    const url = (typeof ProductStore !== 'undefined' && ProductStore.SUPABASE_URL) || 'https://uwtbmntwujtcybusxsen.supabase.co';
    const key = (typeof ProductStore !== 'undefined' && ProductStore.SUPABASE_ANON) || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV3dGJtbnR3dWp0Y3lidXN4c2VuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMwMzI3MjIsImV4cCI6MjEwODYwODcyMn0.3WaCiwJKpSk1QE4dYnBGxZemqJktsSmzQwICPaV5xao';
    const table = (typeof ProductStore !== 'undefined' && ProductStore.TABLE_NAME) || 'app_catalog';
    return { url, key, table };
  },

  pushMerchantsToCloud: async function(merchantsOpt) {
    if (typeof fetch === 'undefined') return { success: false, error: 'fetch unavailable' };
    try {
      const cfg = this._getCloudConfig();
      const rawMerchants = Array.isArray(merchantsOpt) ? merchantsOpt : this.getMerchants();
      // Hydrate any idb: pointers from ABPStorage so uploaded logos & banners actually carry to other browsers
      const cloudSafeMerchants = rawMerchants.map(m => {
        const copy = { ...m };
        if (typeof ABPStorage !== 'undefined' && typeof ABPStorage.getImage === 'function') {
          if (copy.logo && String(copy.logo).startsWith('idb:')) {
            const resolvedL = ABPStorage.getImage(copy.logo.replace('idb:', ''));
            if (resolvedL) copy.logo = resolvedL;
          }
          if (copy.banner && String(copy.banner).startsWith('idb:')) {
            const resolvedB = ABPStorage.getImage(copy.banner.replace('idb:', ''));
            if (resolvedB) copy.banner = resolvedB;
          }
        }
        if (copy.logo && String(copy.logo).startsWith('idb:')) copy.logo = '';
        if (copy.banner && String(copy.banner).startsWith('idb:')) copy.banner = '';
        if (copy.logo && String(copy.logo).startsWith('data:') && copy.logo.length > 450000) copy.logo = '';
        if (copy.banner && String(copy.banner).startsWith('data:') && copy.banner.length > 450000) copy.banner = '';
        return copy;
      });
      const deletedIds = this.getDeletedMerchantIds();
      const nowIso = new Date().toISOString();
      const rows = [
        { id: '_merchants_directory', data: cloudSafeMerchants, updated_at: nowIso },
        { id: '_deleted_merchants', data: deletedIds, updated_at: nowIso }
      ];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('merchants', 'http_' + res.status); return { success: false, error: await res.text() }; }
      this._clearDomainDirty('merchants');
      return { success: true, count: cloudSafeMerchants.length };
    } catch (e) {
      this._markDomainDirty('merchants', e.message || 'network_error');
      console.warn('[AdminStore CloudSync] pushMerchants error:', e);
      return { success: false, error: e.message };
    }
  },

  _isAdminContext: function() {
    if (typeof window === 'undefined' || !window.location) return false;
    const p = window.location.pathname || '';
    return p.includes('/admin') || p.includes('/marchand');
  },

  syncMerchantsFromCloud: async function() {
    if (this._merchSyncInProgress || typeof fetch === 'undefined') return null;
    this._merchSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=in.(_merchants_directory,_deleted_merchants)&select=*`, {
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`
        }
      });
      if (!res.ok) return null;
      const records = await res.json();
      if (!Array.isArray(records)) return null;

      const delRow = records.find(r => r.id === '_deleted_merchants');
      let hasLocalOnlyMerchDel = false;
      if (delRow && Array.isArray(delRow.data)) {
        const cloudDelSet = new Set(delRow.data.map(String));
        const localDel = this.getDeletedMerchantIds();
        hasLocalOnlyMerchDel = localDel.some(id => !cloudDelSet.has(id));
        const mergedDel = Array.from(new Set([...localDel, ...cloudDelSet]));
        try { localStorage.setItem(this.DELETED_MERCHANTS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }

      const dirRow = records.find(r => r.id === '_merchants_directory');
      if (dirRow && Array.isArray(dirRow.data) && dirRow.data.length > 0) {
        const deletedNow = this.getDeletedMerchantIds();
        const localList = this.getMerchants();
        const mergedMap = new Map();
        const cloudKeys = new Set();
        let shouldPushBack = hasLocalOnlyMerchDel;

        localList.forEach(lm => {
          if (lm && lm.id && !deletedNow.includes(String(lm.id)) && !deletedNow.includes(String(lm.slug))) {
            mergedMap.set(String(lm.slug || lm.id), lm);
          }
        });

        dirRow.data.forEach(cm => {
          if (!cm || (!cm.id && !cm.slug)) return;
          if (deletedNow.includes(String(cm.id)) || deletedNow.includes(String(cm.slug))) return;
          const k = String(cm.slug || cm.id);
          cloudKeys.add(k);
          const lm = mergedMap.get(k);
          if (!lm) {
            mergedMap.set(k, cm);
          } else {
            const ct = cm.updatedAt ? Date.parse(cm.updatedAt) : 0;
            const lt = lm.updatedAt ? Date.parse(lm.updatedAt) : 0;
            const ctValid = !isNaN(ct) && ct > 0;
            const ltValid = !isNaN(lt) && lt > 0;
            if ((ctValid && (!ltValid || ct >= lt)) || (!ltValid && !ctValid && cm.status !== lm.status)) {
              mergedMap.set(k, {
                ...lm,
                ...cm,
                logo: cm.logo || lm.logo,
                banner: cm.banner || lm.banner
              });
            } else if (ltValid && (!ctValid || lt > ct) && this._isAdminContext()) {
              shouldPushBack = true;
            }
          }
        });

        if (this._isAdminContext()) {
          localList.forEach(lm => {
            if (!lm || (!lm.id && !lm.slug)) return;
            const k = String(lm.slug || lm.id);
            if (!deletedNow.includes(String(lm.id)) && !deletedNow.includes(String(lm.slug)) && !cloudKeys.has(k)) {
              shouldPushBack = true;
            }
          });
        }

        const merged = Array.from(mergedMap.values());
        this.saveMerchants(merged, true);
        if (shouldPushBack) {
          this.pushMerchantsToCloud(merged);
        }
        console.log(`[AdminStore CloudSync] Marchands synchronisés: ${merged.length} actifs.`);
        return merged;
      } else if (this._isAdminContext() && localStorage.getItem(this.MERCHANTS_KEY)) {
        const localOnly = this.getMerchants();
        await this.pushMerchantsToCloud(localOnly);
        return localOnly;
      }
      return null;
    } catch (e) {
      console.warn('[AdminStore CloudSync] syncMerchants error:', e);
      return null;
    } finally {
      this._merchSyncInProgress = false;
    }
  },

  addMerchant: function(m) {
    const list = this.getMerchants();
    if (!m.id) m.id = 'merch-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    if (!m.slug) m.slug = this._slugify(m.name || 'marchand') || ('marchand-' + Date.now());
    if (list.some(x => x.slug === m.slug)) {
      m.slug = m.slug + '-' + String(Date.now()).slice(-4) + Math.random().toString(36).slice(2, 4);
    }
    const nowIso = new Date().toISOString();
    m.joinedDate = m.joinedDate || new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
    m.updatedAt = m.updatedAt || nowIso;
    m.status = m.status || 'approved';

    // Un-delete if previously removed
    try {
      const deleted = this.getDeletedMerchantIds().filter(d => d !== String(m.id) && d !== String(m.slug));
      localStorage.setItem(this.DELETED_MERCHANTS_KEY, JSON.stringify(deleted));
    } catch(e) {}

    if (m.logo && m.logo.startsWith('data:') && typeof ABPStorage !== 'undefined') {
      ABPStorage.setImage('merch_logo_' + m.id, m.logo);
    }
    if (m.banner && m.banner.startsWith('data:') && typeof ABPStorage !== 'undefined') {
      ABPStorage.setImage('merch_banner_' + m.id, m.banner);
    }
    list.unshift(m);
    this.saveMerchants(list);
    return m;
  },

  updateMerchant: function(id, data) {
    const list = this.getMerchants();
    const idx = list.findIndex(m => m.id === id || m.slug === id);
    if (idx !== -1) {
      const prev = list[idx];
      const targetId = prev.id;
      if (data.logo && data.logo.startsWith('data:') && typeof ABPStorage !== 'undefined') {
        ABPStorage.setImage('merch_logo_' + targetId, data.logo);
      }
      if (data.banner && data.banner.startsWith('data:') && typeof ABPStorage !== 'undefined') {
        ABPStorage.setImage('merch_banner_' + targetId, data.banner);
      }
      const nowIso = data.updatedAt || new Date().toISOString();
      list[idx] = { ...prev, ...data, updatedAt: nowIso };
      const updated = list[idx];
      this.saveMerchants(list);

      // Cascade merchant rename & update date onto linked products in ProductStore so listings stay synced
      if (typeof ProductStore !== 'undefined') {
        try {
          const allProducts = ProductStore.getAll();
          let changed = false;
          const prevSlug = String(prev.slug || '').toLowerCase();
          const prevName = String(prev.name || '').toLowerCase();
          const prevBare = String(prev.id || '').replace(/^merch-/, '').toLowerCase();
          allProducts.forEach(p => {
            const pMId = String(p.merchantId || '').toLowerCase();
            const pMerch = String(p.merchant || '').toLowerCase();
            if (pMId === prevSlug || pMId === prevBare || pMId === String(prev.id).toLowerCase() || pMerch === prevName) {
              if (data.name && data.name !== prev.name) {
                if (!p.brand || p.brand.toLowerCase() === prevName) {
                  p.brand = data.name;
                }
                p.merchant = data.name;
              }
              p.updatedAt = nowIso;
              changed = true;
            }
          });
          if (changed) {
            ProductStore.save(allProducts);
          }
        } catch(e) {
          console.warn('Could not cascade merchant update to products:', e);
        }
      }

      return updated;
    }
    return null;
  },

  updateMerchantStatus: function(id, status) {
    const list = this.getMerchants();
    const item = list.find(m => m.id === id || m.slug === id);
    if (item) {
      item.status = status;
      item.updatedAt = new Date().toISOString();
      this.saveMerchants(list);
      return item;
    }
    return null;
  },

  deleteMerchant: function(id) {
    const listAll = this.getMerchants();
    const target = listAll.find(m => m.id === id || m.slug === id);
    try {
      const deleted = this.getDeletedMerchantIds();
      if (!deleted.includes(String(id))) deleted.push(String(id));
      if (target && target.slug && !deleted.includes(String(target.slug))) deleted.push(String(target.slug));
      localStorage.setItem(this.DELETED_MERCHANTS_KEY, JSON.stringify(deleted));
    } catch(e) {}

    let list = listAll.filter(m => m.id !== id && m.slug !== id);
    this.saveMerchants(list);
    return list;
  },

  // ── Unified Partners Network (Representatives, Influencers, Resellers, Affiliates) ──
  PARTNERS_KEY: 'abp_admin_partners_v2',
  DELETED_PARTNERS_KEY: 'abp_deleted_partners_v1',
  PARTNER_SALES_KEY: 'abp_partner_sales_v2',
  PARTNER_PAYOUTS_KEY: 'abp_partner_payouts_v2',
  PARTNER_CUSTOMERS_KEY: 'abp_partner_customers_v1',
  MIN_PAYOUT_THRESHOLD_XOF: 2000,

  getDeletedPartnerIds: function() {
    this._ensureSnapshotApplied();
    try {
      const raw = localStorage.getItem(this.DELETED_PARTNERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch (e) {}
    return [...DEFAULT_DELETED_PARTNERS];
  },

  formatXOF: function(amount) {
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(Number(amount) || 0)) + ' XOF';
  },

  /**
   * Resolves canonical promo code mode & numeric rules for any partner object:
   * - 'both': Buyer discount + partner sales/commission & recurring customer tracking
   * - 'tracking_only': Partner sales/commission & recurring customer tracking (0% buyer discount)
   * - 'rebate_only': Buyer promotional discount only (0% partner commission)
   */
  normalizePartnerCodeConfig: function(p) {
    const rawRate = Number(p && p.rate != null ? p.rate : (p && p.commissionPercent != null ? p.commissionPercent : 15));
    const rawDisc = Number(p && p.discountPercent != null ? p.discountPercent : 5);
    const safeRate = isNaN(rawRate) ? 15 : Math.max(0, rawRate);
    const safeDisc = isNaN(rawDisc) ? 5 : Math.max(0, rawDisc);

    let mode = p && p.codeMode ? String(p.codeMode).trim().toLowerCase() : '';
    if (mode !== 'both' && mode !== 'tracking_only' && mode !== 'rebate_only') {
      if (safeDisc <= 0 && safeRate > 0) mode = 'tracking_only';
      else if (safeRate <= 0 && safeDisc > 0) mode = 'rebate_only';
      else mode = 'both';
    }

    const effectiveDiscount = mode === 'tracking_only' ? 0 : safeDisc;
    const effectiveRate = mode === 'rebate_only' ? 0 : safeRate;
    const trackRecurring = (p && p.trackRecurringCustomers !== undefined)
      ? Boolean(p.trackRecurringCustomers && mode !== 'rebate_only')
      : (mode !== 'rebate_only');

    const modeLabels = {
      both: 'Remise + Suivi & Récurrents',
      tracking_only: 'Suivi Ventes & Récurrents (0% remise)',
      rebate_only: 'Remise Promo Seule (0% comm.)'
    };

    return {
      codeMode: mode,
      discountPercent: effectiveDiscount,
      rate: effectiveRate,
      trackRecurringCustomers: trackRecurring,
      modeLabel: modeLabels[mode] || modeLabels.both
    };
  },

  _normalizePhoneDigits: function(phone) {
    let digits = String(phone || '').replace(/[^0-9]/g, '');
    if (!digits) return '';
    if (digits.startsWith('00225') && digits.length >= 13) digits = digits.slice(5);
    else if (digits.startsWith('225') && digits.length >= 11) digits = digits.slice(3);
    if (digits.length > 10) digits = digits.slice(-10);
    return digits.length >= 6 ? digits : '';
  },

  _normalizeCustomerKey: function(info) {
    if (!info) return '';
    const phoneKey = this._normalizePhoneDigits(info.phone || info.buyerPhone || '');
    if (phoneKey) return 'tel:' + phoneKey;
    const email = String(info.email || '').trim().toLowerCase();
    if (email && email.includes('@')) return 'mail:' + email;
    return '';
  },

  getPartnerCustomers: function() {
    this._ensureSnapshotApplied();
    try {
      const raw = localStorage.getItem(this.PARTNER_CUSTOMERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return DEFAULT_PARTNER_CUSTOMERS.map(c => ({ ...c }));
  },

  savePartnerCustomers: function(customers, skipCloudPush) {
    try {
      const list = Array.isArray(customers) ? customers : [];
      localStorage.setItem(this.PARTNER_CUSTOMERS_KEY, JSON.stringify(list));
      if (!skipCloudPush) {
        this.pushAffiliationLedgersToCloud(null, null, list);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_partner_customers_updated', { detail: list }));
      }
    } catch (e) {
      console.warn('savePartnerCustomers error:', e);
    }
  },

  /** Returns active house promo codes registry */
  getHousePromos: function() {
    return HOUSE_PROMOS;
  },

  /**
   * Validates any promo/tracking code against active Partners first, then House Promos.
   * Returns { valid, isPartner, code, codeMode, trackRecurringCustomers, partnerId, partnerName, discountPercent, discountFixed, commissionPercent, label, message }.
   */
  validatePromoCode: function(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) {
      return { valid: false, message: 'Veuillez saisir un code promotionnel.' };
    }

    const partners = this.getPartners();
    const match = partners.find(p => p.code && String(p.code).trim().toUpperCase() === code);
    if (match) {
      const status = String(match.status || 'active').toLowerCase();
      if (status !== 'active') {
        return { valid: false, message: `Le code "${code}" est actuellement ${status === 'suspended' ? 'suspendu' : 'inactif'}.` };
      }
      const cfg = this.normalizePartnerCodeConfig(match);
      let label = '';
      if (cfg.codeMode === 'tracking_only') {
        label = `Code suivi partenaire (${match.name} · sans remise client)`;
      } else if (cfg.codeMode === 'rebate_only') {
        label = `-${cfg.discountPercent}% (Offre promo ${match.name})`;
      } else {
        label = cfg.discountPercent > 0
          ? `-${cfg.discountPercent}% (Partenaire : ${match.name})`
          : `Code suivi (${match.name})`;
      }
      return {
        valid: true,
        isPartner: true,
        code: code,
        codeMode: cfg.codeMode,
        trackRecurringCustomers: cfg.trackRecurringCustomers,
        partnerId: match.id,
        partnerName: match.name,
        partnerRole: match.roleLabel || 'Partenaire',
        discountPercent: cfg.discountPercent,
        discountFixed: 0,
        commissionPercent: cfg.rate,
        label: label
      };
    }

    if (HOUSE_PROMOS[code]) {
      return {
        valid: true,
        isPartner: false,
        codeMode: 'rebate_only',
        trackRecurringCustomers: false,
        commissionPercent: 0,
        partnerId: null,
        partnerName: null,
        ...HOUSE_PROMOS[code]
      };
    }

    return { valid: false, message: `Le code "${code}" n'est pas valide ou est expiré.` };
  },

  /**
   * Computes discount, net commissionable subtotal, and partner commission per Contract Art. 3:
   * Respects partner codeMode ('both' | 'tracking_only' | 'rebate_only').
   */
  calculatePromoMetrics: function(subtotalXof, promoObj, fallbackDiscountXof = 0) {
    const subtotal = Math.max(0, Math.round(Number(subtotalXof) || 0));
    let discount = Math.max(0, Math.round(Number(fallbackDiscountXof) || 0));
    let discountPercent = 0;
    let commissionRate = 0;

    if (promoObj) {
      const mode = promoObj.codeMode || 'both';
      if (mode === 'tracking_only') {
        discountPercent = 0;
        discount = 0;
      } else {
        discountPercent = Number(promoObj.discountPercent) || 0;
        if (discountPercent > 0) {
          discount = Math.round((subtotal * discountPercent) / 100);
        } else if (Number(promoObj.discountFixed) > 0) {
          discount = Math.min(Math.round(Number(promoObj.discountFixed)), subtotal);
        }
      }

      if (mode !== 'rebate_only' && promoObj.isPartner !== false && (promoObj.partnerId || Number(promoObj.commissionPercent) > 0 || Number(promoObj.rate) > 0)) {
        commissionRate = Number(
          promoObj.commissionPercent != null
            ? promoObj.commissionPercent
            : (promoObj.rate != null ? promoObj.rate : 15)
        );
      }
    }

    const netCommissionable = Math.max(0, subtotal - discount);
    const commissionAmount = commissionRate > 0 ? Math.round((netCommissionable * commissionRate) / 100) : 0;

    return {
      subtotal,
      discount,
      discountPercent,
      netCommissionable,
      commissionRate,
      commissionAmount
    };
  },

  /** Captures ?promo=CODE / ?code=CODE / ?ref=CODE and stores sticky partner attribution */
  capturePromoFromUrl: function() {
    if (typeof window === 'undefined' || !window.location) return null;
    try {
      const params = new URLSearchParams(window.location.search);
      const urlCode = params.get('promo') || params.get('code') || params.get('ref');
      if (!urlCode) return null;
      const result = this.validatePromoCode(urlCode);
      if (result.valid) {
        localStorage.setItem('amabellepeau_promo', JSON.stringify(result));
        if (result.isPartner && result.codeMode !== 'rebate_only' && result.trackRecurringCustomers !== false) {
          localStorage.setItem('abp_sticky_partner_ref', JSON.stringify({
            partnerId: result.partnerId,
            partnerName: result.partnerName,
            code: result.code,
            codeMode: result.codeMode,
            capturedAt: new Date().toISOString()
          }));
        }
        return result;
      }
    } catch (e) {}
    return null;
  },

  /**
   * Resolves partner attribution & recurring customer status for checkout / order creation.
   * When no explicit promo code is entered, checks prior customer phone/email attribution and sticky browser ref.
   */
  resolveCustomerAttribution: function(info) {
    const data = info || {};
    const custKey = this._normalizeCustomerKey({ phone: data.phone, email: data.email });
    const phoneDigits = this._normalizePhoneDigits(data.phone || '');
    const emailLow = String(data.email || '').trim().toLowerCase();
    const customers = this.getPartnerCustomers();
    const partners = this.getPartners();

    const priorCustomer = customers.find(c =>
      (custKey && c.customerKey === custKey) ||
      (phoneDigits && c.phoneDigits === phoneDigits) ||
      (emailLow && c.email && c.email.toLowerCase() === emailLow)
    ) || null;

    const explicitCode = data.promoCode ? String(data.promoCode).trim().toUpperCase() : '';
    if (explicitCode) {
      const partner = partners.find(p =>
        (data.partnerId && p.id === data.partnerId) ||
        (p.code && String(p.code).trim().toUpperCase() === explicitCode)
      ) || null;
      if (partner) {
        const cfg = this.normalizePartnerCodeConfig(partner);
        const samePartnerPrior = priorCustomer && priorCustomer.partnerId === partner.id;
        const priorOrders = samePartnerPrior ? Number(priorCustomer.ordersCount || 0) : 0;
        const isRepeatPurchase = Boolean(samePartnerPrior && priorOrders >= 1);
        return {
          valid: true,
          isPartner: true,
          isRecurringAuto: false,
          code: partner.code,
          codeMode: cfg.codeMode,
          trackRecurringCustomers: cfg.trackRecurringCustomers,
          partnerId: partner.id,
          partnerName: partner.name,
          partnerRole: partner.roleLabel || 'Partenaire',
          discountPercent: cfg.discountPercent,
          commissionPercent: cfg.rate,
          isRecurringCustomer: isRepeatPurchase,
          customerOrderSeq: samePartnerPrior ? (priorOrders + 1) : 1,
          attributionSource: cfg.codeMode === 'rebate_only' ? 'rebate_only' : (isRepeatPurchase ? 'code_repeat' : 'code_first')
        };
      }
      return {
        valid: true,
        isPartner: false,
        isRecurringAuto: false,
        code: explicitCode,
        codeMode: 'rebate_only',
        trackRecurringCustomers: false,
        partnerId: null,
        partnerName: 'Code Boutique',
        discountPercent: Number(data.discountPercent) || 0,
        commissionPercent: 0,
        isRecurringCustomer: false,
        customerOrderSeq: 1,
        attributionSource: 'house_promo'
      };
    }

    // No explicit code typed: check linked/recurring customer registry first, then sticky referral
    let stickyRef = null;
    try {
      const rawSticky = localStorage.getItem('abp_sticky_partner_ref');
      if (rawSticky) stickyRef = JSON.parse(rawSticky);
    } catch (e) {}

    const targetPartnerId = (priorCustomer && priorCustomer.partnerId) || (stickyRef && stickyRef.partnerId) || null;
    if (targetPartnerId) {
      const partner = partners.find(p => p.id === targetPartnerId && String(p.status || 'active').toLowerCase() === 'active');
      if (partner) {
        const cfg = this.normalizePartnerCodeConfig(partner);
        if (cfg.codeMode !== 'rebate_only' && cfg.trackRecurringCustomers) {
          const samePartnerPrior = Boolean(priorCustomer && priorCustomer.partnerId === partner.id);
          const priorOrders = samePartnerPrior ? Number(priorCustomer.ordersCount || 0) : 0;
          const isRepeatPurchase = Boolean(samePartnerPrior && priorOrders >= 1);
          return {
            valid: true,
            isPartner: true,
            isRecurringAuto: true,
            code: partner.code,
            codeMode: cfg.codeMode,
            trackRecurringCustomers: true,
            partnerId: partner.id,
            partnerName: partner.name,
            partnerRole: partner.roleLabel || 'Partenaire',
            discountPercent: 0, // Auto-attribution without promo code grants tracking without unsolicited price alteration
            commissionPercent: cfg.rate,
            isRecurringCustomer: isRepeatPurchase,
            customerOrderSeq: samePartnerPrior ? (priorOrders + 1) : 1,
            attributionSource: isRepeatPurchase ? 'recurring_auto' : (samePartnerPrior && priorCustomer.linkedAtSignUp ? 'signup_referral' : 'sticky_ref')
          };
        }
      }
    }

    return null;
  },

  /**
   * Links a newly signed-up client account to an influencer/partner referral code.
   * Creates an attribution entry (ordersCount: 0) so first & recurring orders credit the partner.
   */
  linkClientReferralAccount: function(info) {
    const data = info || {};
    const rawCode = String(data.promoCode || data.referralCode || '').trim().toUpperCase();
    if (!rawCode) return { valid: false, message: 'Aucun code saisi.' };
    const codeResult = this.validatePromoCode(rawCode);
    if (!codeResult.valid) return codeResult;

    const nowIso = new Date().toISOString();
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('amabellepeau_promo', JSON.stringify(codeResult));
        if (codeResult.isPartner && codeResult.codeMode !== 'rebate_only' && codeResult.trackRecurringCustomers !== false) {
          localStorage.setItem('abp_sticky_partner_ref', JSON.stringify({
            partnerId: codeResult.partnerId,
            partnerName: codeResult.partnerName,
            code: codeResult.code,
            codeMode: codeResult.codeMode,
            capturedAt: nowIso
          }));
        }
      } catch (e) {}
    }

    if (codeResult.isPartner && codeResult.partnerId && codeResult.codeMode !== 'rebate_only') {
      const custKey = this._normalizeCustomerKey({ phone: data.phone, email: data.email });
      const phoneDigits = this._normalizePhoneDigits(data.phone || '');
      const emailLow = String(data.email || '').trim().toLowerCase();
      if (custKey) {
        const customers = this.getPartnerCustomers();
        const existing = customers.find(c =>
          c.customerKey === custKey ||
          (phoneDigits && c.phoneDigits === phoneDigits) ||
          (emailLow && c.email && c.email.toLowerCase() === emailLow)
        );
        if (!existing) {
          customers.unshift({
            id: 'cust-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
            customerKey: custKey,
            phoneDigits: phoneDigits,
            phone: data.phone || '',
            email: data.email || '',
            customerId: data.customerId || null,
            customerName: data.customerName || 'Client AMABELLEPEAU',
            commune: data.commune || '',
            partnerId: codeResult.partnerId,
            partnerName: codeResult.partnerName,
            partnerCode: codeResult.code,
            linkedAtSignUp: true,
            linkedAt: nowIso,
            firstOrderId: null,
            firstOrderDate: null,
            lastOrderId: null,
            lastOrderDate: null,
            ordersCount: 0,
            totalSpentNetXof: 0,
            totalCommissionXof: 0,
            updatedAt: nowIso
          });
          this.savePartnerCustomers(customers);

          const partners = this.getPartners();
          const partner = partners.find(p => p.id === codeResult.partnerId);
          if (partner) {
            const partnerCusts = customers.filter(c => c.partnerId === partner.id);
            partner.uniqueCustomersCount = partnerCusts.length;
            partner.updatedAt = nowIso;
            this.savePartners(partners);
          }
        }
      }
    }

    return { valid: true, referral: codeResult };
  },

  getPartners: function() {
    const deletedIds = this.getDeletedPartnerIds();
    let list = null;
    try {
      const s = localStorage.getItem(this.PARTNERS_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) {
          list = parsed.filter(p => p && !deletedIds.includes(String(p.id)));
        }
      }
    } catch(e){}

    if (!Array.isArray(list)) {
      list = DEFAULT_PARTNERS.filter(p => !deletedIds.includes(String(p.id))).map(p => ({ ...p }));
      this.savePartners(list, true);
    }

    return list.map(p => {
      const cfg = this.normalizePartnerCodeConfig(p);
      return {
        ...p,
        codeMode: cfg.codeMode,
        trackRecurringCustomers: cfg.trackRecurringCustomers,
        discountPercent: cfg.discountPercent,
        rate: cfg.rate,
        commissionPercent: cfg.rate
      };
    });
  },

  savePartners: function(data, skipCloudPush) {
    try {
      localStorage.setItem(this.PARTNERS_KEY, JSON.stringify(data));
      // Keep legacy keys in sync so any other script continues to work seamlessly
      localStorage.setItem('abp_admin_representatives', JSON.stringify(data));
      localStorage.setItem('abp_admin_influencers', JSON.stringify(data));
      if (!skipCloudPush) {
        this.pushPartnersToCloud(data);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_partners_updated', { detail: data }));
      }
    } catch(e) {
      console.warn('savePartners error:', e);
    }
  },

  pushPartnersToCloud: async function(partnersOpt) {
    if (typeof fetch === 'undefined') return { success: false, error: 'fetch unavailable' };
    try {
      const cfg = this._getCloudConfig();
      const rawPartners = Array.isArray(partnersOpt) ? partnersOpt : this.getPartners();
      const deletedIds = this.getDeletedPartnerIds();
      const nowIso = new Date().toISOString();
      const rows = [
        { id: '_partners_directory', data: rawPartners, updated_at: nowIso },
        { id: '_deleted_partners', data: deletedIds, updated_at: nowIso }
      ];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('partners', 'http_' + res.status); return { success: false, error: await res.text() }; }
      this._clearDomainDirty('partners');
      return { success: true, count: rawPartners.length };
    } catch (e) {
      this._markDomainDirty('partners', e.message || 'network_error');
      console.warn('[AdminStore CloudSync] pushPartners error:', e);
      return { success: false, error: e.message };
    }
  },

  syncPartnersFromCloud: async function() {
    if (this._partnerSyncInProgress || typeof fetch === 'undefined') return null;
    this._partnerSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=in.(_partners_directory,_deleted_partners)&select=*`, {
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`
        }
      });
      if (!res.ok) return null;
      const records = await res.json();
      if (!Array.isArray(records)) return null;

      const delRow = records.find(r => r.id === '_deleted_partners');
      let hasLocalOnlyPartnerDel = false;
      if (delRow && Array.isArray(delRow.data)) {
        const cloudDelSet = new Set(delRow.data.map(String));
        const localDel = this.getDeletedPartnerIds();
        hasLocalOnlyPartnerDel = localDel.some(id => !cloudDelSet.has(id));
        const mergedDel = Array.from(new Set([...localDel, ...cloudDelSet]));
        try { localStorage.setItem(this.DELETED_PARTNERS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }

      const dirRow = records.find(r => r.id === '_partners_directory');
      if (dirRow && Array.isArray(dirRow.data)) {
        const deletedNow = this.getDeletedPartnerIds();
        const localList = this.getPartners();
        const mergedMap = new Map();
        const cloudIds = new Set();
        let shouldPushBack = hasLocalOnlyPartnerDel;

        localList.forEach(lp => {
          if (lp && lp.id && !deletedNow.includes(String(lp.id))) {
            mergedMap.set(String(lp.id), lp);
          }
        });

        dirRow.data.forEach(cp => {
          if (!cp || !cp.id || deletedNow.includes(String(cp.id))) return;
          const k = String(cp.id);
          cloudIds.add(k);
          const lp = mergedMap.get(k);
          if (!lp) {
            mergedMap.set(k, cp);
          } else {
            const ct = cp.updatedAt ? Date.parse(cp.updatedAt) : 0;
            const lt = lp.updatedAt ? Date.parse(lp.updatedAt) : 0;
            const ctValid = !isNaN(ct) && ct > 0;
            const ltValid = !isNaN(lt) && lt > 0;
            if ((ctValid && (!ltValid || ct >= lt)) || (!ltValid && !ctValid && (cp.code !== lp.code || cp.status !== lp.status || cp.codeMode !== lp.codeMode))) {
              mergedMap.set(k, { ...lp, ...cp });
            } else if (ltValid && (!ctValid || lt > ct) && this._isAdminContext()) {
              shouldPushBack = true;
            }
          }
        });

        // Push back any locally-created partner missing from Supabase when in Admin context
        if (this._isAdminContext()) {
          localList.forEach(lp => {
            if (lp && lp.id && !deletedNow.includes(String(lp.id)) && !cloudIds.has(String(lp.id))) {
              shouldPushBack = true;
            }
          });
        }

        const merged = Array.from(mergedMap.values());
        this.savePartners(merged, true);
        if (shouldPushBack) {
          this.pushPartnersToCloud(merged);
        }
        console.log(`[AdminStore CloudSync] Partenaires synchronisés: ${merged.length} actifs.`);
        return merged;
      } else if (this._isAdminContext() && localStorage.getItem(this.PARTNERS_KEY)) {
        const localPartners = this.getPartners();
        await this.pushPartnersToCloud(localPartners);
        return localPartners;
      }
      return null;
    } catch (e) {
      console.warn('[AdminStore CloudSync] syncPartners error:', e);
      return null;
    } finally {
      this._partnerSyncInProgress = false;
    }
  },

  addPartner: function(p) {
    const list = this.getPartners();
    const nowIso = new Date().toISOString();
    const idPrefix = p.role === 'influencer' ? 'inf-' : (p.role === 'reseller' ? 'res-' : 'rep-');
    if (!p.id) p.id = idPrefix + Date.now() + '-' + Math.random().toString(36).slice(2, 5);

    try {
      const deleted = this.getDeletedPartnerIds().filter(d => d !== String(p.id));
      localStorage.setItem(this.DELETED_PARTNERS_KEY, JSON.stringify(deleted));
    } catch (e) {}

    // Generate clean tracking/promo code if missing (preserving normalized ASCII letters from accented names)
    if (!p.code) {
      const cleanAscii = (p.name || 'ABP').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]/g, '').substring(0, 6).toUpperCase();
      p.code = (cleanAscii || 'ABP') + '15';
    } else {
      p.code = String(p.code).trim().toUpperCase().replace(/\s+/g, '');
    }

    // Ensure promo code uniqueness
    if (list.some(existing => (existing.code || '').toUpperCase() === p.code)) {
      p.code = p.code + Math.floor(10 + Math.random() * 89);
    }

    const cfg = this.normalizePartnerCodeConfig(p);
    p.codeMode = cfg.codeMode;
    p.trackRecurringCustomers = cfg.trackRecurringCustomers;
    p.rate = cfg.rate;
    p.commissionPercent = cfg.rate;
    p.discountPercent = cfg.discountPercent;
    p.salesCount = Number(p.salesCount || 0);
    p.usesCount = Number(p.usesCount != null ? p.usesCount : p.salesCount);
    p.salesVolume = Number(p.salesVolume || 0);
    p.salesGenerated = p.salesVolume;
    p.commissionDue = p.commissionDue != null ? Number(p.commissionDue) : Math.round(p.salesVolume * (cfg.rate / 100));
    p.commissionEarned = p.commissionDue;
    p.paidAmount = Number(p.paidAmount || 0);
    p.paidCommission = p.paidAmount;
    p.pendingBalance = Math.max(0, p.commissionDue - p.paidAmount);
    p.uniqueCustomersCount = Number(p.uniqueCustomersCount || 0);
    p.recurringCustomersCount = Number(p.recurringCustomersCount || 0);
    p.repeatOrdersCount = Number(p.repeatOrdersCount || 0);
    p.status = p.status || 'active';
    p.joinedDate = p.joinedDate || nowIso.split('T')[0];
    p.updatedAt = p.updatedAt || nowIso;

    // Assign appropriate roleLabel
    if (!p.roleLabel) {
      if (p.role === 'influencer') p.roleLabel = 'Ambassadeur / Influenceur';
      else if (p.role === 'reseller') p.roleLabel = 'Revendeur Mandaté';
      else if (p.role === 'affiliate') p.roleLabel = 'Affilié / Prescripteur';
      else p.roleLabel = 'Représentant Mandaté';
    }

    list.unshift(p);
    this.savePartners(list);
    return p;
  },

  updatePartner: function(id, data) {
    const list = this.getPartners();
    const idx = list.findIndex(p => p.id === id);
    if (idx !== -1) {
      const prev = list[idx];
      list[idx] = Object.assign({}, prev, data);
      const p = list[idx];
      if (p.code) p.code = String(p.code).trim().toUpperCase();

      const cfg = this.normalizePartnerCodeConfig(p);
      const prevRate = Number(prev.rate != null ? prev.rate : prev.commissionPercent);
      const rateChanged = cfg.rate !== prevRate;
      const volChanged = data.salesVolume !== undefined || data.salesGenerated !== undefined;

      p.codeMode = cfg.codeMode;
      p.trackRecurringCustomers = cfg.trackRecurringCustomers;
      p.rate = cfg.rate;
      p.commissionPercent = cfg.rate;
      p.discountPercent = cfg.discountPercent;
      p.salesVolume = Number(p.salesVolume != null ? p.salesVolume : (p.salesGenerated || 0));
      p.salesGenerated = p.salesVolume;
      p.salesCount = Number(p.salesCount != null ? p.salesCount : (p.usesCount || 0));
      p.usesCount = Number(p.usesCount != null ? p.usesCount : p.salesCount);
      if (cfg.codeMode === 'rebate_only') {
        p.commissionDue = Number(p.commissionDue || 0);
      } else if (rateChanged || volChanged || p.commissionDue == null) {
        p.commissionDue = Math.round(p.salesVolume * (cfg.rate / 100));
      }
      p.commissionEarned = p.commissionDue;
      p.paidAmount = Number(p.paidAmount != null ? p.paidAmount : (p.paidCommission || 0));
      p.paidCommission = p.paidAmount;
      p.pendingBalance = Math.max(0, p.commissionDue - p.paidAmount);
      p.updatedAt = new Date().toISOString();
      this.savePartners(list);
      return p;
    }
    return null;
  },

  deletePartner: function(id) {
    try {
      const deleted = this.getDeletedPartnerIds();
      if (!deleted.includes(String(id))) {
        deleted.push(String(id));
        localStorage.setItem(this.DELETED_PARTNERS_KEY, JSON.stringify(deleted));
      }
    } catch (e) {}
    let list = this.getPartners().filter(p => p.id !== id);
    this.savePartners(list);
    return list;
  },

  // ── Partner Sales, Payouts & Recurring Customers Ledgers + Cloud Sync ──
  getPartnerSales: function() {
    this._ensureSnapshotApplied();
    try {
      const s = localStorage.getItem(this.PARTNER_SALES_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch(e) {}
    return DEFAULT_PARTNER_SALES.map(s => ({ ...s }));
  },

  savePartnerSales: function(sales, skipCloudPush) {
    try {
      localStorage.setItem(this.PARTNER_SALES_KEY, JSON.stringify(sales));
      if (!skipCloudPush) {
        this.pushAffiliationLedgersToCloud(sales, null, null);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_sales_updated', { detail: sales }));
      }
    } catch(e) {
      console.warn('savePartnerSales error:', e);
    }
  },

  /**
   * Records a promo/tracking code sale from a customer order (idempotent by orderId).
   * Supports all 3 codeModes ('both', 'tracking_only', 'rebate_only') and updates recurring customer ledger.
   */
  recordPartnerSale: function(order) {
    if (!order) return null;
    const attribution = (!order.promoCode && (order.phone || order.email))
      ? this.resolveCustomerAttribution({ phone: order.phone, email: order.email, name: order.customerName })
      : null;

    const effectiveCode = order.promoCode || (attribution && attribution.code) || null;
    if (!effectiveCode) return null;

    const code = String(effectiveCode).trim().toUpperCase();
    const orderId = String(order.id || order.orderNumber || ('ABP-' + Date.now()));

    const sales = this.getPartnerSales();
    const existing = sales.find(s => String(s.orderId).toUpperCase() === orderId.toUpperCase());
    if (existing) {
      return existing;
    }

    const partners = this.getPartners();
    const partner = partners.find(p =>
      (order.partnerId && p.id === order.partnerId) ||
      (attribution && attribution.partnerId && p.id === attribution.partnerId) ||
      (p.code && String(p.code).trim().toUpperCase() === code)
    ) || null;

    const cfg = partner ? this.normalizePartnerCodeConfig(partner) : {
      codeMode: 'rebate_only',
      discountPercent: Number(order.discountPercent) || 0,
      rate: 0,
      trackRecurringCustomers: false
    };

    const subtotal = Number(order.subtotal) || 0;
    const discount = cfg.codeMode === 'tracking_only' ? 0 : (Number(order.discount) || 0);
    const netAmount = Math.max(0, subtotal - discount);
    const rate = (partner && cfg.codeMode !== 'rebate_only')
      ? Number(order.commissionPercent != null ? order.commissionPercent : cfg.rate)
      : 0;
    const commissionAmount = (partner && cfg.codeMode !== 'rebate_only' && rate > 0)
      ? Math.round((netAmount * rate) / 100)
      : 0;

    const custKey = this._normalizeCustomerKey({ phone: order.phone, email: order.email });
    const phoneDigits = this._normalizePhoneDigits(order.phone || '');
    const customers = this.getPartnerCustomers();
    const priorCustomer = custKey
      ? customers.find(c =>
          c.customerKey === custKey ||
          (phoneDigits && c.phoneDigits === phoneDigits) ||
          (order.email && c.email && c.email.toLowerCase() === String(order.email).trim().toLowerCase())
        )
      : null;

    const isSamePartnerRepeat = Boolean(priorCustomer && partner && priorCustomer.partnerId === partner.id);
    const priorOrdersCount = isSamePartnerRepeat ? Number(priorCustomer.ordersCount || 0) : 0;
    const customerOrderSeq = isSamePartnerRepeat ? (priorOrdersCount + 1) : 1;
    const isRecurringCustomer = isSamePartnerRepeat && priorOrdersCount >= 1 && cfg.codeMode !== 'rebate_only';
    const attributionSource = order.attributionSource || (
      attribution && attribution.attributionSource
        ? attribution.attributionSource
        : (cfg.codeMode === 'rebate_only' ? 'rebate_only' : (isRecurringCustomer ? 'code_repeat' : 'code_first'))
    );

    const status = String(order.orderStatus || 'payment_received');
    const isCancelled = (status === 'cancelled' || status === 'refunded');
    const isDelivered = (status === 'delivered' || status === 'order_delivered');
    const nowIso = new Date().toISOString();

    const saleEntry = {
      id: 'sale-' + orderId,
      orderId: orderId,
      date: order.createdAt || nowIso,
      updatedAt: nowIso,
      code: code,
      codeMode: cfg.codeMode,
      attributionSource: attributionSource,
      isRecurringAuto: Boolean(attribution && attribution.isRecurringAuto),
      isRecurringCustomer: isRecurringCustomer,
      customerOrderSeq: customerOrderSeq,
      customerKey: custKey,
      partnerId: partner ? partner.id : null,
      partnerName: partner ? partner.name : 'Code Boutique',
      partnerRole: partner ? (partner.roleLabel || 'Partenaire') : 'Offre Plateforme',
      buyerName: order.customerName || 'Client',
      buyerPhone: order.phone || '',
      buyerEmail: order.email || '',
      commune: order.commune || 'Abidjan',
      subtotalXof: subtotal,
      discountPercent: cfg.codeMode === 'tracking_only' ? 0 : (Number(order.discountPercent) || cfg.discountPercent || 0),
      discountXof: discount,
      netAmountXof: netAmount,
      deliveryFeeXof: Number(order.deliveryFee) || 0,
      orderTotalXof: Number(order.total) || (netAmount + (Number(order.deliveryFee) || 0)),
      commissionRate: rate,
      commissionXof: commissionAmount,
      orderStatus: status,
      paymentMethod: order.paymentMethod || 'wave',
      status: isCancelled ? 'cancelled' : (isDelivered ? 'validated' : 'pending_delivery'),
      credited: Boolean(partner && cfg.codeMode !== 'rebate_only' && !isCancelled)
    };

    sales.unshift(saleEntry);

    // Update recurring customer attribution registry
    if (partner && cfg.codeMode !== 'rebate_only' && !isCancelled && custKey) {
      if (priorCustomer) {
        priorCustomer.ordersCount = Number(priorCustomer.ordersCount || 0) + 1;
        priorCustomer.totalSpentNetXof = (Number(priorCustomer.totalSpentNetXof) || 0) + netAmount;
        priorCustomer.totalCommissionXof = (Number(priorCustomer.totalCommissionXof) || 0) + commissionAmount;
        if (!priorCustomer.firstOrderId) {
          priorCustomer.firstOrderId = orderId;
          priorCustomer.firstOrderDate = nowIso;
        }
        priorCustomer.lastOrderId = orderId;
        priorCustomer.lastOrderDate = nowIso;
        priorCustomer.customerName = order.customerName || priorCustomer.customerName;
        priorCustomer.commune = order.commune || priorCustomer.commune;
        priorCustomer.updatedAt = nowIso;
      } else {
        customers.unshift({
          id: 'cust-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
          customerKey: custKey,
          phoneDigits: phoneDigits,
          phone: order.phone || '',
          email: order.email || '',
          customerName: order.customerName || 'Client',
          commune: order.commune || 'Abidjan',
          partnerId: partner.id,
          partnerName: partner.name,
          partnerCode: partner.code,
          firstOrderId: orderId,
          firstOrderDate: nowIso,
          lastOrderId: orderId,
          lastOrderDate: nowIso,
          ordersCount: 1,
          totalSpentNetXof: netAmount,
          totalCommissionXof: commissionAmount,
          updatedAt: nowIso
        });
      }
      this.savePartnerCustomers(customers, true);
    }

    if (partner && !isCancelled) {
      partner.usesCount = (Number(partner.usesCount != null ? partner.usesCount : partner.salesCount) || 0) + 1;
      if (cfg.codeMode !== 'rebate_only') {
        partner.salesCount = (Number(partner.salesCount) || 0) + 1;
        partner.salesVolume = (Number(partner.salesVolume) || 0) + netAmount;
        partner.salesGenerated = partner.salesVolume;
        partner.commissionDue = (Number(partner.commissionDue) || 0) + commissionAmount;
        partner.commissionEarned = partner.commissionDue;
        partner.pendingBalance = Math.max(0, partner.commissionDue - (Number(partner.paidAmount) || 0));

        const partnerCusts = customers.filter(c => c.partnerId === partner.id);
        partner.uniqueCustomersCount = partnerCusts.length;
        partner.recurringCustomersCount = partnerCusts.filter(c => Number(c.ordersCount || 0) >= 2).length;
        if (isRecurringCustomer) {
          partner.repeatOrdersCount = (Number(partner.repeatOrdersCount) || 0) + 1;
        }
      }
      partner.updatedAt = nowIso;
      this.savePartners(partners);
    }

    this.savePartnerSales(sales);
    return saleEntry;
  },

  /**
   * Synchronizes commission status when an admin changes an order's lifecycle status.
   * Reverses commissions if cancelled/refunded and re-credits if restored (Art. 3 compliance).
   */
  syncSaleStatusForOrder: function(orderId, newStatus) {
    if (!orderId) return null;
    const cleanId = String(orderId).trim().toUpperCase();
    const sales = this.getPartnerSales();
    const sale = sales.find(s => String(s.orderId).toUpperCase() === cleanId);
    if (!sale) return null;

    const isCancelled = (newStatus === 'cancelled' || newStatus === 'refunded');
    const isDelivered = (newStatus === 'delivered' || newStatus === 'order_delivered');

    sale.orderStatus = newStatus;
    sale.status = isCancelled ? 'cancelled' : (isDelivered ? 'validated' : 'pending_delivery');
    sale.updatedAt = new Date().toISOString();

    if (sale.partnerId && sale.codeMode !== 'rebate_only') {
      const partners = this.getPartners();
      const partner = partners.find(p => p.id === sale.partnerId);
      if (partner) {
        if (isCancelled && sale.credited) {
          partner.salesCount = Math.max(0, (Number(partner.salesCount) || 0) - 1);
          partner.usesCount = Math.max(0, (Number(partner.usesCount) || 0) - 1);
          partner.salesVolume = Math.max(0, (Number(partner.salesVolume) || 0) - (Number(sale.netAmountXof) || 0));
          partner.salesGenerated = partner.salesVolume;
          partner.commissionDue = Math.max(0, (Number(partner.commissionDue) || 0) - (Number(sale.commissionXof) || 0));
          partner.commissionEarned = partner.commissionDue;
          partner.pendingBalance = Math.max(0, partner.commissionDue - (Number(partner.paidAmount) || 0));
          partner.updatedAt = new Date().toISOString();
          sale.credited = false;
          this.savePartners(partners);
        } else if (!isCancelled && !sale.credited) {
          partner.salesCount = (Number(partner.salesCount) || 0) + 1;
          partner.usesCount = (Number(partner.usesCount) || 0) + 1;
          partner.salesVolume = (Number(partner.salesVolume) || 0) + (Number(sale.netAmountXof) || 0);
          partner.salesGenerated = partner.salesVolume;
          partner.commissionDue = (Number(partner.commissionDue) || 0) + (Number(sale.commissionXof) || 0);
          partner.commissionEarned = partner.commissionDue;
          partner.pendingBalance = Math.max(0, partner.commissionDue - (Number(partner.paidAmount) || 0));
          partner.updatedAt = new Date().toISOString();
          sale.credited = true;
          this.savePartners(partners);
        }
      }
    }

    this.savePartnerSales(sales);
    return sale;
  },

  // ── Partner Payouts History ──
  getPartnerPayouts: function() {
    try {
      const s = localStorage.getItem(this.PARTNER_PAYOUTS_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch(e) {}
    localStorage.setItem(this.PARTNER_PAYOUTS_KEY, JSON.stringify(DEFAULT_PARTNER_PAYOUTS));
    return [...DEFAULT_PARTNER_PAYOUTS];
  },

  savePartnerPayouts: function(payouts, skipCloudPush) {
    try {
      localStorage.setItem(this.PARTNER_PAYOUTS_KEY, JSON.stringify(payouts));
      if (!skipCloudPush) {
        this.pushAffiliationLedgersToCloud(null, payouts, null);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_payouts_updated', { detail: payouts }));
      }
    } catch(e) {}
  },

  pushAffiliationLedgersToCloud: async function(salesOpt, payoutsOpt, customersOpt) {
    if (typeof fetch === 'undefined') return { success: false, error: 'fetch unavailable' };
    try {
      const cfg = this._getCloudConfig();
      const sales = Array.isArray(salesOpt) ? salesOpt : this.getPartnerSales();
      const payouts = Array.isArray(payoutsOpt) ? payoutsOpt : this.getPartnerPayouts();
      const customers = Array.isArray(customersOpt) ? customersOpt : this.getPartnerCustomers();
      const nowIso = new Date().toISOString();
      const rows = [
        { id: '_partner_sales_ledger', data: sales, updated_at: nowIso },
        { id: '_partner_payouts_ledger', data: payouts, updated_at: nowIso },
        { id: '_partner_customers_directory', data: customers, updated_at: nowIso }
      ];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('ledgers', 'http_' + res.status); return { success: false, error: await res.text() }; }
      this._clearDomainDirty('ledgers');
      return { success: true };
    } catch (e) {
      this._markDomainDirty('ledgers', e.message || 'network_error');
      console.warn('[AdminStore CloudSync] pushAffiliationLedgers error:', e);
      return { success: false, error: e.message };
    }
  },

  syncAffiliationLedgersFromCloud: async function() {
    if (this._ledgersSyncInProgress || typeof fetch === 'undefined') return null;
    this._ledgersSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=in.(_partner_sales_ledger,_partner_payouts_ledger,_partner_customers_directory)&select=*`, {
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`
        }
      });
      if (!res.ok) return null;
      const records = await res.json();
      if (!Array.isArray(records)) return null;

      let shouldPushBack = false;

      // 1. Sales ledger merge by orderId
      const salesRow = records.find(r => r.id === '_partner_sales_ledger');
      const localSales = this.getPartnerSales();
      if (salesRow && Array.isArray(salesRow.data)) {
        const map = new Map();
        const cloudIds = new Set();
        localSales.forEach(ls => { if (ls && (ls.orderId || ls.id)) map.set(String(ls.orderId || ls.id).toUpperCase(), ls); });
        salesRow.data.forEach(cs => {
          if (!cs || (!cs.orderId && !cs.id)) return;
          const k = String(cs.orderId || cs.id).toUpperCase();
          cloudIds.add(k);
          const ls = map.get(k);
          if (!ls) {
            map.set(k, cs);
          } else {
            const ct = cs.updatedAt ? Date.parse(cs.updatedAt) : 0;
            const lt = ls.updatedAt ? Date.parse(ls.updatedAt) : 0;
            if (ct >= lt) map.set(k, { ...ls, ...cs });
            else shouldPushBack = true;
          }
        });
        localSales.forEach(ls => {
          const k = ls && (ls.orderId || ls.id) ? String(ls.orderId || ls.id).toUpperCase() : '';
          if (k && !cloudIds.has(k)) shouldPushBack = true;
        });
        const mergedSales = Array.from(map.values()).sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0));
        this.savePartnerSales(mergedSales, true);
      } else if (localSales.length > 0 && this._isAdminContext()) {
        shouldPushBack = true;
      }

      // 2. Payouts ledger merge by id
      const payoutsRow = records.find(r => r.id === '_partner_payouts_ledger');
      const localPayouts = this.getPartnerPayouts();
      if (payoutsRow && Array.isArray(payoutsRow.data)) {
        const map = new Map();
        const cloudIds = new Set();
        localPayouts.forEach(lp => { if (lp && lp.id) map.set(String(lp.id), lp); });
        payoutsRow.data.forEach(cp => {
          if (!cp || !cp.id) return;
          const k = String(cp.id);
          cloudIds.add(k);
          if (!map.has(k)) map.set(k, cp);
        });
        localPayouts.forEach(lp => {
          if (lp && lp.id && !cloudIds.has(String(lp.id))) shouldPushBack = true;
        });
        const mergedPayouts = Array.from(map.values()).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
        this.savePartnerPayouts(mergedPayouts, true);
      } else if (localPayouts.length > 0 && this._isAdminContext()) {
        shouldPushBack = true;
      }

      // 3. Recurring customers registry merge by customerKey
      const custRow = records.find(r => r.id === '_partner_customers_directory');
      const localCusts = this.getPartnerCustomers();
      if (custRow && Array.isArray(custRow.data)) {
        const map = new Map();
        const cloudKeys = new Set();
        localCusts.forEach(lc => { if (lc && lc.customerKey) map.set(lc.customerKey, lc); });
        custRow.data.forEach(cc => {
          if (!cc || !cc.customerKey) return;
          cloudKeys.add(cc.customerKey);
          const lc = map.get(cc.customerKey);
          if (!lc) {
            map.set(cc.customerKey, cc);
          } else {
            const cOrders = Number(cc.ordersCount || 1);
            const lOrders = Number(lc.ordersCount || 1);
            const ct = cc.updatedAt ? Date.parse(cc.updatedAt) : 0;
            const lt = lc.updatedAt ? Date.parse(lc.updatedAt) : 0;
            if (cOrders > lOrders || (cOrders === lOrders && ct >= lt)) {
              map.set(cc.customerKey, { ...lc, ...cc });
            } else if (lOrders > cOrders || lt > ct) {
              shouldPushBack = true;
            }
          }
        });
        localCusts.forEach(lc => {
          if (lc && lc.customerKey && !cloudKeys.has(lc.customerKey)) shouldPushBack = true;
        });
        const mergedCusts = Array.from(map.values());
        this.savePartnerCustomers(mergedCusts, true);
      } else if (localCusts.length > 0) {
        shouldPushBack = true;
      }

      if (shouldPushBack) {
        this.pushAffiliationLedgersToCloud();
      }
      return true;
    } catch (e) {
      console.warn('[AdminStore CloudSync] syncAffiliationLedgers error:', e);
      return null;
    } finally {
      this._ledgersSyncInProgress = false;
    }
  },

  recordPayout: function(partnerId, amount, provider = 'wave', reference = '', notes = '') {
    const numAmount = Math.round(Number(amount) || 0);
    if (numAmount <= 0) return null;

    const list = this.getPartners();
    const p = list.find(r => r.id === partnerId);
    if (p) {
      const nowIso = new Date().toISOString();
      const dateStr = nowIso.split('T')[0];
      const refStr = (reference || ('PAY-' + Date.now().toString(36).toUpperCase())).trim();

      p.paidAmount = (Number(p.paidAmount) || 0) + numAmount;
      p.paidCommission = p.paidAmount;
      p.pendingBalance = Math.max(0, (Number(p.commissionDue) || 0) - p.paidAmount);
      p.lastPayoutDate = dateStr;
      p.lastPayoutProvider = provider;
      p.lastPayoutRef = refStr;
      p.updatedAt = nowIso;
      this.savePartners(list);

      // Append to payout ledger & sync to cloud
      const payouts = this.getPartnerPayouts();
      payouts.unshift({
        id: 'pay-' + Date.now(),
        date: dateStr,
        updatedAt: nowIso,
        partnerId: p.id,
        partnerName: p.name,
        code: p.code,
        amount: numAmount,
        provider: provider,
        reference: refStr,
        notes: notes || 'Reversement commission',
        status: 'paid'
      });
      this.savePartnerPayouts(payouts);

      return p;
    }
    return null;
  },

  /**
   * Builds a complete Vendeur / Ambassadeur summary report, recurring customer stats, and WhatsApp statement.
   */
  getPartnerReportSummary: function(partnerId) {
    const partners = this.getPartners();
    const partner = partners.find(p => p.id === partnerId);
    if (!partner) return null;

    const cfg = this.normalizePartnerCodeConfig(partner);
    const codeUpper = String(partner.code || '').toUpperCase();
    const allSales = this.getPartnerSales();
    const sales = allSales.filter(s => s.partnerId === partner.id || (codeUpper && String(s.code || '').toUpperCase() === codeUpper));
    const payouts = this.getPartnerPayouts().filter(py => py.partnerId === partner.id || (codeUpper && String(py.code || '').toUpperCase() === codeUpper));
    const customers = this.getPartnerCustomers().filter(c => c.partnerId === partner.id);

    const activeSales = sales.filter(s => s.status !== 'cancelled');
    const deliveredSales = sales.filter(s => s.status === 'validated');
    const pendingSales = sales.filter(s => s.status === 'pending_delivery');
    const cancelledSales = sales.filter(s => s.status === 'cancelled');

    const recurringCustomers = customers.filter(c => Number(c.ordersCount || 1) >= 2);
    const repeatOrdersFromSales = activeSales.filter(s => s.isRecurringCustomer || s.isRecurringAuto || Number(s.customerOrderSeq || 1) >= 2).length;

    const trackedGrossXof = activeSales.reduce((acc, s) => acc + (Number(s.subtotalXof) || 0), 0);
    const trackedDiscountXof = activeSales.reduce((acc, s) => acc + (Number(s.discountXof) || 0), 0);
    const trackedNetXof = activeSales.reduce((acc, s) => acc + (Number(s.netAmountXof) || 0), 0);
    const trackedCommissionXof = activeSales.reduce((acc, s) => acc + (Number(s.commissionXof) || 0), 0);
    const validatedCommissionXof = deliveredSales.reduce((acc, s) => acc + (Number(s.commissionXof) || 0), 0);
    const pendingCommissionXof = pendingSales.reduce((acc, s) => acc + (Number(s.commissionXof) || 0), 0);
    const cancelledCommissionXof = cancelledSales.reduce((acc, s) => acc + (Number(s.commissionXof) || 0), 0);

    const cumulativeSalesCount = Number(partner.salesCount) || 0;
    const cumulativeNetVolumeXof = Number(partner.salesVolume) || 0;
    const cumulativeCommissionDueXof = Number(partner.commissionDue) || 0;
    const totalPaidXof = Number(partner.paidAmount) || 0;
    const pendingBalanceXof = Math.max(0, cumulativeCommissionDueXof - totalPaidXof);
    const minThresholdXof = this.MIN_PAYOUT_THRESHOLD_XOF;
    const payoutEligible = pendingBalanceXof >= minThresholdXof;

    const metrics = {
      codeMode: cfg.codeMode,
      modeLabel: cfg.modeLabel,
      trackedOrdersCount: activeSales.length,
      deliveredCount: deliveredSales.length,
      pendingDeliveryCount: pendingSales.length,
      cancelledCount: cancelledSales.length,
      uniqueCustomersCount: Math.max(customers.length, Number(partner.uniqueCustomersCount) || 0),
      recurringCustomersCount: Math.max(recurringCustomers.length, Number(partner.recurringCustomersCount) || 0),
      repeatOrdersCount: Math.max(repeatOrdersFromSales, Number(partner.repeatOrdersCount) || 0),
      trackedGrossXof,
      trackedDiscountXof,
      trackedNetXof,
      trackedCommissionXof,
      validatedCommissionXof,
      pendingCommissionXof,
      cancelledCommissionXof,
      cumulativeSalesCount,
      cumulativeNetVolumeXof,
      cumulativeCommissionDueXof,
      totalPaidXof,
      pendingBalanceXof,
      minThresholdXof,
      payoutEligible
    };

    const whatsappMessage = `🌿 *AMABELLEPEAU — RELEVÉ DE COMMISSIONS VENDEUR*
----------------------------------------
👤 *Partenaire :* ${partner.name} (${partner.roleLabel || 'Vendeur Mandaté'})
🏷️ *Code Personnel :* *${partner.code}* (${cfg.modeLabel})
📍 *Zone :* ${partner.zone || 'Abidjan'}
📅 *Date du relevé :* ${new Date().toLocaleDateString('fr-FR')}

📊 *RÉCAPITULATIF CUMULÉ (Art. 3 Contrat) :*
• Nombre de ventes attribuées : *${cumulativeSalesCount}* (${metrics.recurringCustomersCount} clients récurrents)
• Chiffre d'affaires Net (hors remise) : *${this.formatXOF(cumulativeNetVolumeXof)}*
• Taux de commission : *${cfg.rate}%* (Remise client : -${cfg.discountPercent}%)
• Total Commissions générées : *${this.formatXOF(cumulativeCommissionDueXof)}*
• Déjà reversé (Wave / OM) : *${this.formatXOF(totalPaidXof)}*
• *SOLDE NET À PAYER :* *${this.formatXOF(pendingBalanceXof)}*

${sales.length > 0 ? `🧾 *Détail des dernières commandes suivies (${activeSales.length} actives, ${cancelledSales.length} annulées) :*\n` + sales.slice(0, 5).map(s => `• ${s.orderId} : Net ${this.formatXOF(s.netAmountXof)} → Comm. ${this.formatXOF(s.commissionXof)}${s.isRecurringCustomer ? ' 🔁 Récurrent' : ''} (${s.status === 'cancelled' ? 'Annulée' : s.status === 'validated' ? 'Livrée ✓' : 'En cours'})`).join('\n') + '\n\n' : ''}ℹ️ _Rappel Art. 4 : Paiement mensuel au plus tard le 5 du mois suivant dès 2 000 XOF cumulés._
*L'équipe AMABELLEPEAU* ✨`;

    return { partner, sales, payouts, customers, metrics, whatsappMessage };
  },

  // Proxies for 100% unified backward compatibility
  getRepresentatives: function() { return this.getPartners(); },
  saveRepresentatives: function(data) { return this.savePartners(data); },
  addRepresentative: function(r) { return this.addPartner({ ...r, role: r.role || 'representative' }); },
  getInfluencers: function() { return this.getPartners(); },
  saveInfluencers: function(data) { return this.savePartners(data); },
  addInfluencer: function(i) { return this.addPartner({ ...i, role: i.role || 'influencer' }); },
  deleteInfluencer: function(id) { return this.deletePartner(id); },

  // ── Orders (+ Supabase Cloud Sync) ──
  getOrders: function() {
    this._ensureSnapshotApplied();
    try {
      const s = localStorage.getItem('abp_admin_orders');
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch(e){}
    localStorage.setItem('abp_admin_orders', JSON.stringify(DEFAULT_ORDERS));
    return DEFAULT_ORDERS.map(o => ({ ...o }));
  },
  saveOrders: function(data, skipCloudPush) {
    try {
      localStorage.setItem('abp_admin_orders', JSON.stringify(data));
      if (!skipCloudPush) {
        this.pushOrdersToCloud(data);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_orders_updated', { detail: data }));
      }
    } catch(e) {
      console.warn('saveOrders error:', e);
    }
  },
  pushOrdersToCloud: async function(ordersOpt) {
    if (typeof fetch === 'undefined') return { success: false, error: 'fetch unavailable' };
    try {
      const cfg = this._getCloudConfig();
      const rawOrders = Array.isArray(ordersOpt) ? ordersOpt : this.getOrders();
      const nowIso = new Date().toISOString();
      const rows = [{ id: '_orders_directory', data: rawOrders.slice(0, 250), updated_at: nowIso }];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('orders', 'http_' + res.status); return { success: false, error: await res.text() }; }
      this._clearDomainDirty('orders');
      return { success: true, count: rawOrders.length };
    } catch (e) {
      this._markDomainDirty('orders', e.message || 'network_error');
      console.warn('[AdminStore CloudSync] pushOrders error:', e);
      return { success: false, error: e.message };
    }
  },
  syncOrdersFromCloud: async function() {
    if (this._ordersSyncInProgress || typeof fetch === 'undefined') return null;
    this._ordersSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=eq._orders_directory&select=*`, {
        headers: { 'apikey': cfg.key, 'Authorization': `Bearer ${cfg.key}` }
      });
      if (!res.ok) return null;
      const records = await res.json();
      const dirRow = Array.isArray(records) ? records.find(r => r.id === '_orders_directory') : null;
      const localOrders = this.getOrders();
      if (dirRow && Array.isArray(dirRow.data)) {
        const mergedMap = new Map();
        const cloudIds = new Set();
        let shouldPushBack = hasLocalOnlyPromoDel;
        localOrders.forEach(lo => { if (lo && (lo.id || lo.orderNumber)) mergedMap.set(String(lo.id || lo.orderNumber).toUpperCase(), lo); });
        dirRow.data.forEach(co => {
          if (!co || (!co.id && !co.orderNumber)) return;
          const k = String(co.id || co.orderNumber).toUpperCase();
          cloudIds.add(k);
          const lo = mergedMap.get(k);
          if (!lo) {
            mergedMap.set(k, co);
          } else {
            const ct = co.updatedAt ? Date.parse(co.updatedAt) : (co.createdAt ? Date.parse(co.createdAt) : 0);
            const lt = lo.updatedAt ? Date.parse(lo.updatedAt) : (lo.createdAt ? Date.parse(lo.createdAt) : 0);
            if (ct >= lt) mergedMap.set(k, { ...lo, ...co });
            else shouldPushBack = true;
          }
        });
        localOrders.forEach(lo => {
          const k = lo && (lo.id || lo.orderNumber) ? String(lo.id || lo.orderNumber).toUpperCase() : '';
          if (k && !cloudIds.has(k)) shouldPushBack = true;
        });
        const merged = Array.from(mergedMap.values()).sort((a, b) => Date.parse(b.createdAt || 0) - Date.parse(a.createdAt || 0));
        this.saveOrders(merged, true);
        if (shouldPushBack) this.pushOrdersToCloud(merged);
        return merged;
      } else if (this._isAdminContext() && localOrders.length > 0) {
        await this.pushOrdersToCloud(localOrders);
        return localOrders;
      }
      return null;
    } catch (e) {
      console.warn('[AdminStore CloudSync] syncOrders error:', e);
      return null;
    } finally {
      this._ordersSyncInProgress = false;
    }
  },
  updateOrderStatus: function(id, status) {
    const list = this.getOrders();
    const ord = list.find(o => o.id === id || o.orderNumber === id);
    if (ord) {
      ord.orderStatus = status;
      if (status === 'payment_received' || status === 'delivered' || status === 'order_delivered') {
        ord.paymentStatus = 'succeeded';
      } else if (status === 'cancelled' || status === 'refunded') {
        ord.paymentStatus = 'cancelled';
      }
      ord.updatedAt = new Date().toISOString();
      this.saveOrders(list);
      this.syncSaleStatusForOrder(ord.id || id, status);
    }
  },

  // ── Promotions, Banners & Short Videos ──
  DELETED_PROMOS_KEY: 'abp_deleted_promotions_v1',

  getDeletedPromotionIds: function() {
    this._ensureSnapshotApplied();
    try {
      const raw = localStorage.getItem(this.DELETED_PROMOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch (e) {}
    return [...DEFAULT_DELETED_PROMOTIONS];
  },

  getPromotions: function() {
    const deletedIds = this.getDeletedPromotionIds();
    let list = null;
    try {
      const s = localStorage.getItem('abp_admin_promotions');
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) {
          list = parsed.filter(p => p && !deletedIds.includes(String(p.id)));
        }
      }
    } catch(e){}

    if (!Array.isArray(list)) {
      const defaultPromos = DEFAULT_PROMOTIONS.filter(p => !deletedIds.includes(String(p.id))).map(p => ({ ...p }));
      this.savePromotions(defaultPromos, true);
      return defaultPromos;
    }

    // Hydrate images & videos from IndexedDB; never leak raw idb:/cloud: URLs or broken Mixkit 403 URL
    list.forEach(pr => {
      const safeMediaFb = 'assets/images/products/ets-marie-andrea-catalogue.jpg';
      if (pr.videoUrl && String(pr.videoUrl).includes('assets.mixkit.co/videos/preview/mixkit-hands-of-a-barber')) {
        pr.videoUrl = '';
      }
      const isVidPointer = pr.videoUrl && (String(pr.videoUrl).startsWith('idb:') || String(pr.videoUrl).startsWith('cloud:'));
      if (typeof ABPStorage !== 'undefined' && ABPStorage.cache) {
        const idbKey = pr.mediaUrl && String(pr.mediaUrl).startsWith('idb:') ? pr.mediaUrl.replace('idb:', '') : 'promo_img_' + pr.id;
        const cached = ABPStorage.getImage(idbKey);
        if (cached) pr.mediaUrl = cached;
        else if (pr.mediaUrl && String(pr.mediaUrl).startsWith('idb:')) pr.mediaUrl = safeMediaFb;

        if (isVidPointer) {
          const vidKey = String(pr.videoUrl).replace(/^idb:/, '').replace(/^cloud:/, '');
          const cachedV = ABPStorage.getImage(vidKey) || ABPStorage.getImage('promo_vid_' + pr.id);
          pr.videoUrl = cachedV || '';
        }
      } else {
        if (pr.mediaUrl && String(pr.mediaUrl).startsWith('idb:')) pr.mediaUrl = safeMediaFb;
        if (isVidPointer) pr.videoUrl = '';
      }
    });

    return list;
  },

  _escapeHtmlAttr: function(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  _parseVideoSource: function(url) {
    const raw = String(url || '').trim();
    if (!raw || raw.startsWith('idb:') || raw.startsWith('cloud:')) {
      return { kind: 'none', src: '' };
    }
    if (raw.includes('assets.mixkit.co/videos/preview/mixkit-hands-of-a-barber')) {
      return { kind: 'none', src: '' };
    }
    // YouTube watch, short, shorts, or embed URLs
    const ytMatch = raw.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/i);
    if (ytMatch && ytMatch[1]) {
      return {
        kind: 'youtube',
        id: ytMatch[1],
        src: 'https://www.youtube-nocookie.com/embed/' + ytMatch[1] + '?rel=0&playsinline=1'
      };
    }
    // Vimeo URLs
    const vimeoMatch = raw.match(/(?:player\.vimeo\.com\/video\/|vimeo\.com\/)(\d+)/i);
    if (vimeoMatch && vimeoMatch[1]) {
      return {
        kind: 'vimeo',
        id: vimeoMatch[1],
        src: 'https://player.vimeo.com/video/' + vimeoMatch[1]
      };
    }
    if (/^(data:video\/|https?:\/\/|\/|assets\/|\.\.\/assets\/)/i.test(raw)) {
      return { kind: 'video', src: raw };
    }
    return { kind: 'none', src: '' };
  },

  buildVideoEmbedHtml: function(promo, posterSrc, options) {
    const opts = options || {};
    const fallbackPoster = opts.fallbackPoster || 'assets/images/products/ets-marie-andrea-catalogue.jpg';
    const safePoster = this._escapeHtmlAttr(posterSrc || fallbackPoster);
    const safeFallback = this._escapeHtmlAttr(fallbackPoster);
    const safeTitle = this._escapeHtmlAttr((promo && promo.title) || 'Vidéo promotionnelle');

    let rawVideo = promo && promo.videoUrl ? String(promo.videoUrl) : '';
    if ((rawVideo.startsWith('idb:') || rawVideo.startsWith('cloud:')) && typeof ABPStorage !== 'undefined' && typeof ABPStorage.getImage === 'function') {
      const k = rawVideo.replace(/^idb:/, '').replace(/^cloud:/, '');
      rawVideo = ABPStorage.getImage(k) || ABPStorage.getImage('promo_vid_' + promo.id) || '';
    }
    const parsed = this._parseVideoSource(rawVideo);
    if (parsed.kind === 'youtube' || parsed.kind === 'vimeo') {
      return '<iframe src="' + this._escapeHtmlAttr(parsed.src) + '" title="' + safeTitle + '" style="width:100%;height:100%;border:0;display:block;background:#000;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
    }
    if (parsed.kind === 'video') {
      return '<video src="' + this._escapeHtmlAttr(parsed.src) + '" poster="' + safePoster + '" controls playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;background:#000;display:block;" onerror="var d=document.createElement(\'img\');d.src=\'' + safePoster + '\';d.alt=\'' + safeTitle + '\';d.style.cssText=\'width:100%;height:100%;object-fit:cover;display:block;\';d.onerror=function(){this.onerror=null;this.src=\'' + safeFallback + '\';};this.replaceWith(d);"></video>';
    }
    return '<img src="' + safePoster + '" alt="' + safeTitle + '" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.src=\'' + safeFallback + '\';">';
  },

  savePromotions: function(data, skipCloudPush) {
    try {
      if (typeof ABPStorage !== 'undefined') {
        const slimPromo = data.map(pr => {
          let updatedMedia = pr.mediaUrl;
          if (pr.mediaUrl && pr.mediaUrl.startsWith('data:')) {
            ABPStorage.setImage('promo_img_' + pr.id, pr.mediaUrl);
            updatedMedia = 'idb:promo_img_' + pr.id;
          }

          let updatedVideo = pr.videoUrl;
          if (pr.videoUrl && pr.videoUrl.startsWith('data:')) {
            ABPStorage.setImage('promo_vid_' + pr.id, pr.videoUrl);
            updatedVideo = 'idb:promo_vid_' + pr.id;
          } else if (pr.videoUrl && String(pr.videoUrl).startsWith('cloud:')) {
            updatedVideo = pr.videoUrl;
          }

          return Object.assign({}, pr, {
            mediaUrl: updatedMedia,
            videoUrl: updatedVideo
          });
        });
        ABPStorage.safeSetItem('abp_admin_promotions', JSON.stringify(slimPromo));
      } else {
        localStorage.setItem('abp_admin_promotions', JSON.stringify(data));
      }
      if (!skipCloudPush) {
        this.pushPromotionsToCloud(data);
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_promotions_updated', { detail: data }));
      }
    } catch (err) {
      console.warn('savePromotions error:', err);
    }
  },

  _getVideoSignature: function(dataUrl) {
    const s = String(dataUrl || '');
    if (!s) return '';
    return s.length + ':' + s.slice(0, 48) + ':' + s.slice(-48);
  },

  _getLocalVideoSigs: function() {
    try {
      return JSON.parse(localStorage.getItem('abp_promo_video_sigs') || '{}');
    } catch (e) {
      return {};
    }
  },

  _setLocalVideoSig: function(promoId, sig) {
    try {
      const sigs = this._getLocalVideoSigs();
      if (sig) sigs[promoId] = sig;
      else delete sigs[promoId];
      localStorage.setItem('abp_promo_video_sigs', JSON.stringify(sigs));
    } catch (e) {}
  },

  _uploadVideoChunksToCloud: async function(promoId, dataUrl, nowIso) {
    if (typeof fetch === 'undefined' || !dataUrl || dataUrl.length > 16000000) return false;
    try {
      const cfg = this._getCloudConfig();
      const sig = this._getVideoSignature(dataUrl);
      const localSigs = this._getLocalVideoSigs();
      if (localSigs[promoId] === sig) {
        return true;
      }
      const chunkSize = 380000;
      const chunkCount = Math.ceil(dataUrl.length / chunkSize);
      const ts = nowIso || new Date().toISOString();

      for (let i = 0; i < chunkCount; i++) {
        const slice = dataUrl.slice(i * chunkSize, (i + 1) * chunkSize);
        const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
          method: 'POST',
          headers: {
            'apikey': cfg.key,
            'Authorization': `Bearer ${cfg.key}`,
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates'
          },
          body: JSON.stringify([{
            id: `_promo_vid_${promoId}_${i}`,
            data: { promoId, index: i, chunk: slice },
            updated_at: ts
          }])
        });
        if (!res.ok) return false;
      }

      const metaRes = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify([{
          id: `_promo_vid_${promoId}_meta`,
          data: { promoId, chunkCount, totalLength: dataUrl.length, sig },
          updated_at: ts
        }])
      });
      if (!metaRes.ok) return false;
      this._setLocalVideoSig(promoId, sig);
      return true;
    } catch (e) {
      console.warn('[AdminStore CloudSync] _uploadVideoChunksToCloud error:', e);
      return false;
    }
  },

  _downloadVideoChunksFromCloud: async function(promoId) {
    if (typeof fetch === 'undefined' || !promoId) return false;
    this._downloadingPromoVideos = this._downloadingPromoVideos || {};
    if (this._downloadingPromoVideos[promoId]) return false;
    this._downloadingPromoVideos[promoId] = true;
    try {
      const cfg = this._getCloudConfig();
      const metaRes = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=eq._promo_vid_${encodeURIComponent(promoId)}_meta&select=*`, {
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`
        }
      });
      if (!metaRes.ok) return false;
      const metaRows = await metaRes.json();
      if (!Array.isArray(metaRows) || !metaRows[0] || !metaRows[0].data) return false;
      const meta = metaRows[0].data;
      const chunkCount = Number(meta.chunkCount) || 0;
      if (chunkCount <= 0) return false;

      const localSigs = this._getLocalVideoSigs();
      const hasCached = typeof ABPStorage !== 'undefined' && !!ABPStorage.getImage('promo_vid_' + promoId);
      if (hasCached && meta.sig && localSigs[promoId] === meta.sig) {
        return true;
      }

      const parts = new Array(chunkCount);
      for (let i = 0; i < chunkCount; i++) {
        const cRes = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=eq._promo_vid_${encodeURIComponent(promoId)}_${i}&select=*`, {
          headers: {
            'apikey': cfg.key,
            'Authorization': `Bearer ${cfg.key}`
          }
        });
        if (!cRes.ok) return false;
        const cRows = await cRes.json();
        if (!Array.isArray(cRows) || !cRows[0] || !cRows[0].data || typeof cRows[0].data.chunk !== 'string') return false;
        parts[i] = cRows[0].data.chunk;
      }

      const fullDataUrl = parts.join('');
      if (!fullDataUrl.startsWith('data:')) return false;
      if (typeof ABPStorage !== 'undefined' && typeof ABPStorage.setImage === 'function') {
        await ABPStorage.setImage('promo_vid_' + promoId, fullDataUrl);
      }
      if (meta.sig) this._setLocalVideoSig(promoId, meta.sig);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_promotions_updated', { detail: this.getPromotions() }));
      }
      return true;
    } catch (e) {
      console.warn('[AdminStore CloudSync] _downloadVideoChunksFromCloud error:', e);
      return false;
    } finally {
      this._downloadingPromoVideos[promoId] = false;
    }
  },

  pushPromotionsToCloud: async function(promosOpt) {
    if (typeof fetch === 'undefined') return { success: false, error: 'fetch unavailable' };
    try {
      const cfg = this._getCloudConfig();
      const rawPromos = Array.isArray(promosOpt) ? promosOpt : this.getPromotions();
      const nowIso = new Date().toISOString();
      const cloudSafePromos = [];

      for (let i = 0; i < rawPromos.length; i++) {
        const copy = { ...rawPromos[i] };
        const rawVidPointer = copy.videoUrl ? String(copy.videoUrl) : '';
        if (typeof ABPStorage !== 'undefined' && typeof ABPStorage.getImage === 'function') {
          if (copy.mediaUrl && String(copy.mediaUrl).startsWith('idb:')) {
            const resolvedM = ABPStorage.getImage(copy.mediaUrl.replace('idb:', ''));
            if (resolvedM) copy.mediaUrl = resolvedM;
          }
          if (rawVidPointer.startsWith('idb:') || rawVidPointer.startsWith('cloud:')) {
            const k = rawVidPointer.replace(/^idb:/, '').replace(/^cloud:/, '');
            const resolvedV = ABPStorage.getImage(k) || ABPStorage.getImage('promo_vid_' + copy.id);
            if (resolvedV) copy.videoUrl = resolvedV;
          }
        }
        if (copy.mediaUrl && String(copy.mediaUrl).startsWith('idb:')) copy.mediaUrl = '';
        if (copy.mediaUrl && String(copy.mediaUrl).startsWith('data:') && copy.mediaUrl.length > 450000) copy.mediaUrl = '';

        if (copy.videoUrl && String(copy.videoUrl).includes('assets.mixkit.co/videos/preview/mixkit-hands-of-a-barber')) {
          copy.videoUrl = '';
        }
        if (copy.videoUrl && String(copy.videoUrl).startsWith('idb:')) {
          copy.videoUrl = '';
        }
        if (copy.videoUrl && String(copy.videoUrl).startsWith('data:') && copy.videoUrl.length > 400000) {
          if (copy.videoUrl.length <= 16000000) {
            const uploadedOk = await this._uploadVideoChunksToCloud(copy.id, copy.videoUrl, nowIso);
            copy.videoUrl = uploadedOk ? ('cloud:promo_vid_' + copy.id) : '';
          } else {
            copy.videoUrl = '';
          }
        }
        cloudSafePromos.push(copy);
      }

      const deletedIds = this.getDeletedPromotionIds();
      const rows = [
        { id: '_promotions_list', data: cloudSafePromos, updated_at: nowIso },
        { id: '_deleted_promotions', data: deletedIds, updated_at: nowIso }
      ];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('promotions', 'http_' + res.status); return { success: false, error: await res.text() }; }
      this._clearDomainDirty('promotions');
      return { success: true, count: cloudSafePromos.length };
    } catch (e) {
      this._markDomainDirty('promotions', e.message || 'network_error');
      console.warn('[AdminStore CloudSync] pushPromotions error:', e);
      return { success: false, error: e.message };
    }
  },

  syncPromotionsFromCloud: async function() {
    if (this._promoSyncInProgress || typeof fetch === 'undefined') return null;
    this._promoSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=in.(_promotions_list,_deleted_promotions)&select=*`, {
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`
        }
      });
      if (!res.ok) return null;
      const records = await res.json();
      if (!Array.isArray(records)) return null;

      const delRow = records.find(r => r.id === '_deleted_promotions');
      let hasLocalOnlyPromoDel = false;
      if (delRow && Array.isArray(delRow.data)) {
        const cloudDelSet = new Set(delRow.data.map(String));
        const localDel = this.getDeletedPromotionIds();
        hasLocalOnlyPromoDel = localDel.some(id => !cloudDelSet.has(id));
        const mergedDel = Array.from(new Set([...localDel, ...cloudDelSet]));
        try { localStorage.setItem(this.DELETED_PROMOS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }

      const listRow = records.find(r => r.id === '_promotions_list');
      if (listRow && Array.isArray(listRow.data)) {
        const deletedNow = this.getDeletedPromotionIds();
        const localList = this.getPromotions();
        const mergedMap = new Map();
        const cloudVideoIdsToFetch = [];
        const cloudIds = new Set();
        let shouldPushBack = false;

        localList.forEach(lp => {
          if (lp && lp.id && !deletedNow.includes(String(lp.id))) {
            mergedMap.set(String(lp.id), lp);
          }
        });

        listRow.data.forEach(cp => {
          if (!cp || !cp.id || deletedNow.includes(String(cp.id))) return;
          const k = String(cp.id);
          cloudIds.add(k);
          if (cp.videoUrl && String(cp.videoUrl).startsWith('cloud:promo_vid_')) {
            cloudVideoIdsToFetch.push(k);
          }
          const lp = mergedMap.get(k);
          if (!lp) {
            mergedMap.set(k, cp);
          } else {
            const ct = cp.updatedAt ? Date.parse(cp.updatedAt) : 0;
            const lt = lp.updatedAt ? Date.parse(lp.updatedAt) : 0;
            const ctValid = !isNaN(ct) && ct > 0;
            const ltValid = !isNaN(lt) && lt > 0;
            if ((ctValid && (!ltValid || ct >= lt)) || (!ltValid && !ctValid && (cp.title !== lp.title || cp.active !== lp.active))) {
              mergedMap.set(k, {
                ...lp,
                ...cp,
                mediaUrl: cp.mediaUrl || lp.mediaUrl,
                videoUrl: cp.videoUrl !== undefined ? (cp.videoUrl || lp.videoUrl) : lp.videoUrl
              });
            } else if (ltValid && (!ctValid || lt > ct) && this._isAdminContext()) {
              shouldPushBack = true;
            }
          }
        });

        if (this._isAdminContext()) {
          localList.forEach(lp => {
            if (lp && lp.id && !deletedNow.includes(String(lp.id)) && !cloudIds.has(String(lp.id))) {
              shouldPushBack = true;
            }
          });
        }

        const merged = Array.from(mergedMap.values());
        this.savePromotions(merged, true);
        if (shouldPushBack) {
          this.pushPromotionsToCloud(merged);
        }
        cloudVideoIdsToFetch.forEach(pid => {
          this._downloadVideoChunksFromCloud(pid);
        });
        console.log(`[AdminStore CloudSync] Promotions synchronisées: ${merged.length} campagnes.`);
        return merged;
      } else if (this._isAdminContext() && localStorage.getItem('abp_admin_promotions')) {
        const localPromos = this.getPromotions();
        await this.pushPromotionsToCloud(localPromos);
        return localPromos;
      }
      return null;
    } catch (e) {
      console.warn('[AdminStore CloudSync] syncPromotions error:', e);
      return null;
    } finally {
      this._promoSyncInProgress = false;
    }
  },

  addPromotion: function(promo) {
    const list = this.getPromotions();
    const nowIso = new Date().toISOString();
    if (!promo.id) promo.id = 'promo-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5);
    promo.active = promo.active !== false;
    promo.updatedAt = nowIso;
    try {
      const deleted = this.getDeletedPromotionIds().filter(d => d !== String(promo.id));
      localStorage.setItem(this.DELETED_PROMOS_KEY, JSON.stringify(deleted));
    } catch (e) {}
    if (promo.mediaUrl && promo.mediaUrl.startsWith('data:') && typeof ABPStorage !== 'undefined') {
      ABPStorage.setImage('promo_img_' + promo.id, promo.mediaUrl);
    }
    if (promo.videoUrl && promo.videoUrl.startsWith('data:') && typeof ABPStorage !== 'undefined') {
      ABPStorage.setImage('promo_vid_' + promo.id, promo.videoUrl);
    }
    list.unshift(promo);
    this.savePromotions(list);
    return promo;
  },

  updatePromotion: function(id, data) {
    const list = this.getPromotions();
    const idx = list.findIndex(p => p.id === id);
    if (idx !== -1) {
      if (data.mediaUrl && data.mediaUrl.startsWith('data:') && typeof ABPStorage !== 'undefined') {
        ABPStorage.setImage('promo_img_' + id, data.mediaUrl);
      }
      if (data.videoUrl && data.videoUrl.startsWith('data:') && typeof ABPStorage !== 'undefined') {
        ABPStorage.setImage('promo_vid_' + id, data.videoUrl);
      } else if (data.videoUrl === '' && typeof ABPStorage !== 'undefined' && typeof ABPStorage.setImage === 'function') {
        try {
          if (ABPStorage.cache) delete ABPStorage.cache['promo_vid_' + id];
          this._setLocalVideoSig(id, '');
        } catch (e) {}
      }
      list[idx] = { ...list[idx], ...data, updatedAt: new Date().toISOString() };
      this.savePromotions(list);
    }
    return list;
  },
  deletePromotion: function(id) {
    try {
      const deleted = this.getDeletedPromotionIds();
      if (!deleted.includes(String(id))) {
        deleted.push(String(id));
        localStorage.setItem(this.DELETED_PROMOS_KEY, JSON.stringify(deleted));
      }
    } catch (e) {}
    let list = this.getPromotions().filter(p => p.id !== id);
    this.savePromotions(list);
    return list;
  },
  togglePromotion: function(id) {
    const list = this.getPromotions();
    const p = list.find(x => x.id === id);
    if (p) {
      p.active = !p.active;
      p.updatedAt = new Date().toISOString();
      this.savePromotions(list);
    }
    return list;
  },

  // ── Newsletter & VIP Subscribers (+ Supabase Cloud Sync) ──
  DELETED_SUBS_KEY: 'abp_deleted_subscribers_v1',
  getDeletedSubscriberIds: function() {
    try {
      const raw = localStorage.getItem(this.DELETED_SUBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch (e) {}
    return [];
  },
  getSubscribers: function() {
    this._ensureSnapshotApplied();
    const deletedIds = this.getDeletedSubscriberIds();
    try {
      const s = localStorage.getItem('abp_newsletter_subscribers');
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed.filter(x => x && !deletedIds.includes(String(x.id)));
      }
    } catch(e){}
    const defaultSubscribers = DEFAULT_SUBSCRIBERS.filter(x => !deletedIds.includes(String(x.id))).map(s => ({ ...s }));
    localStorage.setItem('abp_newsletter_subscribers', JSON.stringify(defaultSubscribers));
    return defaultSubscribers;
  },
  saveSubscribers: function(data, skipCloudPush) {
    localStorage.setItem('abp_newsletter_subscribers', JSON.stringify(data));
    if (!skipCloudPush) {
      this.pushSubscribersToCloud(data);
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('abp_subscribers_updated', { detail: data }));
    }
  },
  pushSubscribersToCloud: async function(subsOpt) {
    if (typeof fetch === 'undefined') return { success: false };
    try {
      const cfg = this._getCloudConfig();
      const subs = Array.isArray(subsOpt) ? subsOpt : this.getSubscribers();
      const deleted = this.getDeletedSubscriberIds();
      const nowIso = new Date().toISOString();
      const rows = [
        { id: '_subscribers_directory', data: subs, updated_at: nowIso },
        { id: '_deleted_subscribers', data: deleted, updated_at: nowIso }
      ];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('subscribers', 'http_' + res.status); return { success: false }; }
      this._clearDomainDirty('subscribers');
      return { success: true };
    } catch (e) {
      this._markDomainDirty('subscribers', e.message || 'network_error');
      return { success: false, error: e.message };
    }
  },
  syncSubscribersFromCloud: async function() {
    if (this._subsSyncInProgress || typeof fetch === 'undefined') return null;
    this._subsSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=in.(_subscribers_directory,_deleted_subscribers)&select=*`, {
        headers: { 'apikey': cfg.key, 'Authorization': `Bearer ${cfg.key}` }
      });
      if (!res.ok) return null;
      const records = await res.json();
      if (!Array.isArray(records)) return null;
      const delRow = records.find(r => r.id === '_deleted_subscribers');
      if (delRow && Array.isArray(delRow.data)) {
        const mergedDel = Array.from(new Set([...this.getDeletedSubscriberIds(), ...delRow.data.map(String)]));
        try { localStorage.setItem(this.DELETED_SUBS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }
      const dirRow = records.find(r => r.id === '_subscribers_directory');
      const deletedNow = this.getDeletedSubscriberIds();
      const localList = this.getSubscribers();
      if (dirRow && Array.isArray(dirRow.data)) {
        const map = new Map();
        const cloudIds = new Set();
        let shouldPushBack = false;
        localList.forEach(ls => { if (ls && ls.id && !deletedNow.includes(String(ls.id))) map.set(String(ls.id), ls); });
        dirRow.data.forEach(cs => {
          if (!cs || !cs.id || deletedNow.includes(String(cs.id))) return;
          cloudIds.add(String(cs.id));
          if (!map.has(String(cs.id))) map.set(String(cs.id), cs);
        });
        localList.forEach(ls => {
          if (ls && ls.id && !deletedNow.includes(String(ls.id)) && !cloudIds.has(String(ls.id))) shouldPushBack = true;
        });
        const merged = Array.from(map.values());
        this.saveSubscribers(merged, true);
        if (shouldPushBack) this.pushSubscribersToCloud(merged);
        return merged;
      } else if (this._isAdminContext() && localList.length > 0) {
        await this.pushSubscribersToCloud(localList);
        return localList;
      }
      return null;
    } catch (e) {
      return null;
    } finally {
      this._subsSyncInProgress = false;
    }
  },
  addSubscriber: function(sub) {
    const list = this.getSubscribers();
    const cleanPhone = String(sub.phone || '').trim();
    const cleanEmail = String(sub.email || '').trim().toLowerCase();
    const phoneDigits = cleanPhone.replace(/[^0-9]/g, '').slice(-10);

    if (!phoneDigits || phoneDigits.length < 8) {
      return { success: false, reason: 'missing_phone', message: 'Veuillez entrer un numéro WhatsApp / Mobile valide.' };
    }

    const existing = list.find(s => {
      const sDigits = String(s.phone || '').replace(/[^0-9]/g, '').slice(-10);
      if (phoneDigits && sDigits && sDigits === phoneDigits) return true;
      if (cleanEmail && s.email && String(s.email).trim().toLowerCase() === cleanEmail) return true;
      return false;
    });
    if (existing) {
      return { success: false, reason: 'duplicate', message: 'Ce numéro WhatsApp est déjà inscrit à notre Cercle Beauté.' };
    }

    const newSub = {
      ...sub,
      id: 'sub-' + Date.now(),
      name: String(sub.name || '').trim() || 'Membre Privilégié',
      phone: cleanPhone,
      email: cleanEmail,
      subscribedAt: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }),
      status: 'active'
    };
    list.unshift(newSub);
    this.saveSubscribers(list);
    return { success: true, subscriber: newSub };
  },
  deleteSubscriber: function(id) {
    try {
      const deleted = this.getDeletedSubscriberIds();
      if (!deleted.includes(String(id))) {
        deleted.push(String(id));
        localStorage.setItem(this.DELETED_SUBS_KEY, JSON.stringify(deleted));
      }
    } catch (e) {}
    let list = this.getSubscribers().filter(s => s.id !== id);
    this.saveSubscribers(list);
    return list;
  },

  // ── Client Accounts Registry (+ Supabase Cloud Sync) ──
  CLIENT_ACCOUNTS_KEY: 'abp_client_accounts_v1',
  getClientAccounts: function() {
    this._ensureSnapshotApplied();
    try {
      const raw = localStorage.getItem(this.CLIENT_ACCOUNTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return DEFAULT_CLIENT_ACCOUNTS.map(c => ({ ...c }));
  },
  saveClientAccounts: function(accounts, skipCloudPush) {
    try {
      const list = Array.isArray(accounts) ? accounts : [];
      localStorage.setItem(this.CLIENT_ACCOUNTS_KEY, JSON.stringify(list));
      if (!skipCloudPush) {
        this.pushClientAccountsToCloud(list);
      }
    } catch (e) {}
  },
  pushClientAccountsToCloud: async function(accountsOpt) {
    if (typeof fetch === 'undefined') return { success: false };
    try {
      const cfg = this._getCloudConfig();
      const accounts = Array.isArray(accountsOpt) ? accountsOpt : this.getClientAccounts();
      const nowIso = new Date().toISOString();
      const rows = [{ id: '_client_accounts_directory', data: accounts, updated_at: nowIso }];
      const payloadJson = JSON.stringify(rows);
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) { this._markDomainDirty('clients', 'http_' + res.status); return { success: false }; }
      this._clearDomainDirty('clients');
      return { success: true };
    } catch (e) {
      this._markDomainDirty('clients', e.message || 'network_error');
      return { success: false, error: e.message };
    }
  },
  syncClientAccountsFromCloud: async function() {
    if (this._clientSyncInProgress || typeof fetch === 'undefined') return null;
    this._clientSyncInProgress = true;
    try {
      const cfg = this._getCloudConfig();
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}?id=eq._client_accounts_directory&select=*`, {
        headers: { 'apikey': cfg.key, 'Authorization': `Bearer ${cfg.key}` }
      });
      if (!res.ok) return null;
      const records = await res.json();
      const dirRow = Array.isArray(records) ? records.find(r => r.id === '_client_accounts_directory') : null;
      const localList = this.getClientAccounts();
      if (dirRow && Array.isArray(dirRow.data)) {
        const map = new Map();
        const cloudEmails = new Set();
        let shouldPushBack = false;
        localList.forEach(la => { if (la && la.email) map.set(la.email.toLowerCase(), la); });
        dirRow.data.forEach(ca => {
          if (!ca || !ca.email) return;
          const k = ca.email.toLowerCase();
          cloudEmails.add(k);
          const la = map.get(k);
          if (!la) {
            map.set(k, ca);
          } else {
            const ct = ca.updatedAt ? Date.parse(ca.updatedAt) : 0;
            const lt = la.updatedAt ? Date.parse(la.updatedAt) : 0;
            if (ct >= lt) map.set(k, { ...la, ...ca });
            else shouldPushBack = true;
          }
        });
        localList.forEach(la => {
          if (la && la.email && !cloudEmails.has(la.email.toLowerCase())) shouldPushBack = true;
        });
        const merged = Array.from(map.values());
        this.saveClientAccounts(merged, true);
        if (shouldPushBack) this.pushClientAccountsToCloud(merged);
        return merged;
      } else if (localList.length > 0) {
        await this.pushClientAccountsToCloud(localList);
        return localList;
      }
      return null;
    } catch (e) {
      return null;
    } finally {
      this._clientSyncInProgress = false;
    }
  },
  registerClientAccount: async function(payload) {
    const email = String(payload.email || '').trim().toLowerCase();
    if (!email) return { success: false, message: 'Email requis.' };
    await this.syncClientAccountsFromCloud().catch(() => null);
    const list = this.getClientAccounts();
    const existingIdx = list.findIndex(a => a.email && a.email.toLowerCase() === email);
    const nowIso = new Date().toISOString();

    if (existingIdx !== -1 && payload.authProvider !== 'google') {
      return { success: false, message: 'Un compte existe déjà avec cette adresse email. Veuillez vous connecter.' };
    }

    let referralInfo = null;
    const cleanRef = String(payload.referralCode || '').trim().toUpperCase();
    if (cleanRef) {
      const linkRes = this.linkClientReferralAccount({
        customerId: existingIdx !== -1 ? list[existingIdx].id : ('cli-' + Date.now()),
        customerName: ((payload.firstName || '') + ' ' + (payload.lastName || '')).trim() || email.split('@')[0],
        phone: payload.phone || '',
        email: email,
        commune: payload.commune || '',
        promoCode: cleanRef
      });
      if (!linkRes.valid) {
        return { success: false, message: linkRes.message || 'Code parrain / influenceur invalide.' };
      }
      referralInfo = linkRes.referral;
    }

    let account;
    if (existingIdx !== -1) {
      account = {
        ...list[existingIdx],
        firstName: payload.firstName || list[existingIdx].firstName || '',
        lastName: payload.lastName || list[existingIdx].lastName || '',
        name: (((payload.firstName || list[existingIdx].firstName || '') + ' ' + (payload.lastName || list[existingIdx].lastName || '')).trim()) || list[existingIdx].name,
        phone: payload.phone || list[existingIdx].phone || '',
        authProvider: payload.authProvider || list[existingIdx].authProvider || 'email',
        updatedAt: nowIso
      };
      if (referralInfo) {
        account.referredByCode = referralInfo.code;
        account.referredByPartnerId = referralInfo.partnerId;
        account.referredByPartnerName = referralInfo.partnerName;
        account.referredByCodeMode = referralInfo.codeMode || 'both';
        account.referredAt = nowIso;
      }
      list[existingIdx] = account;
    } else {
      const id = payload.id || ('cli-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5));
      const fullName = (((payload.firstName || '') + ' ' + (payload.lastName || '')).trim()) || payload.name || email.split('@')[0];
      account = {
        id: id,
        firstName: payload.firstName || '',
        lastName: payload.lastName || '',
        name: fullName,
        email: email,
        phone: payload.phone || '',
        commune: payload.commune || '',
        addresses: [],
        passwordHash: payload.passwordHash || null,
        authProvider: payload.authProvider || 'email',
        referredByCode: referralInfo ? referralInfo.code : null,
        referredByPartnerId: referralInfo ? referralInfo.partnerId : null,
        referredByPartnerName: referralInfo ? referralInfo.partnerName : null,
        referredByCodeMode: referralInfo ? (referralInfo.codeMode || 'both') : null,
        referredAt: referralInfo ? nowIso : null,
        createdAt: nowIso,
        updatedAt: nowIso
      };
      list.unshift(account);
    }

    this.saveClientAccounts(list);
    const { passwordHash, ...safeUser } = account;
    return { success: true, user: { ...safeUser, isLoggedIn: true } };
  },
  authenticateClientAccount: async function(emailRaw, passwordHash) {
    const email = String(emailRaw || '').trim().toLowerCase();
    await this.syncClientAccountsFromCloud().catch(() => null);
    const list = this.getClientAccounts();
    const match = list.find(a => a.email && a.email.toLowerCase() === email);
    if (!match) {
      return { success: false, message: 'Aucun compte client trouvé avec cette adresse email. Veuillez créer un compte.' };
    }
    if (match.passwordHash && passwordHash && match.passwordHash !== passwordHash) {
      return { success: false, message: 'Mot de passe incorrect.' };
    }
    const { passwordHash: _ignored, ...safeUser } = match;
    return { success: true, user: { ...safeUser, isLoggedIn: true } };
  },
  updateClientAccount: function(emailOrId, patch) {
    const list = this.getClientAccounts();
    const key = String(emailOrId || '').trim().toLowerCase();
    const idx = list.findIndex(a => (a.id && a.id.toLowerCase() === key) || (a.email && a.email.toLowerCase() === key));
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
      this.saveClientAccounts(list);
      const { passwordHash, ...safeUser } = list[idx];
      return { ...safeUser, isLoggedIn: true };
    }
    return null;
  },

  flushOfflineQueue: async function() {
    const dirty = this._getDirtyDomains();
    if (dirty.length === 0) return true;
    const actions = {
      merchants: () => this.pushMerchantsToCloud(),
      partners: () => this.pushPartnersToCloud(),
      ledgers: () => this.pushAffiliationLedgersToCloud(),
      orders: () => this.pushOrdersToCloud(),
      promotions: () => this.pushPromotionsToCloud(),
      subscribers: () => this.pushSubscribersToCloud(),
      clients: () => this.pushClientAccountsToCloud()
    };
    for (const d of dirty) {
      if (actions[d]) await actions[d]();
    }
    return this._getDirtyDomains().length === 0;
  },

  exportOfflineBackup: function() {
    const products = (typeof ProductStore !== 'undefined' && ProductStore.getAll) ? ProductStore.getAll() : [];
    const deletedProducts = (typeof ProductStore !== 'undefined' && ProductStore.getDeletedIds) ? ProductStore.getDeletedIds() : [];
    return {
      format: 'amabellepeau-backup-v1',
      exportedAt: new Date().toISOString(),
      products,
      deletedProducts,
      merchants: this.getMerchants(),
      deletedMerchants: this.getDeletedMerchantIds(),
      partners: this.getPartners(),
      deletedPartners: this.getDeletedPartnerIds(),
      partnerSales: this.getPartnerSales(),
      partnerPayouts: this.getPartnerPayouts(),
      partnerCustomers: this.getPartnerCustomers(),
      promotions: this.getPromotions(),
      deletedPromotions: this.getDeletedPromotionIds(),
      orders: this.getOrders(),
      subscribers: this.getSubscribers(),
      deletedSubscribers: this.getDeletedSubscriberIds(),
      clientAccounts: this.getClientAccounts()
    };
  },

  importOfflineBackup: function(backup) {
    if (!backup || typeof backup !== 'object') {
      throw new Error('Fichier de sauvegarde invalide.');
    }
    if (Array.isArray(backup.deletedProducts)) {
      localStorage.setItem('abp_deleted_products_v1', JSON.stringify(backup.deletedProducts));
    }
    if (Array.isArray(backup.products) && typeof ProductStore !== 'undefined') {
      ProductStore.save(backup.products);
      localStorage.setItem(ProductStore.SNAPSHOT_APPLIED_KEY, ProductStore.SNAPSHOT_VERSION);
      ProductStore.pushAllToCloud();
    }
    if (Array.isArray(backup.deletedMerchants)) {
      localStorage.setItem(this.DELETED_MERCHANTS_KEY, JSON.stringify(backup.deletedMerchants));
    }
    if (Array.isArray(backup.merchants)) {
      this.saveMerchants(backup.merchants);
    }
    if (Array.isArray(backup.deletedPartners)) {
      localStorage.setItem(this.DELETED_PARTNERS_KEY, JSON.stringify(backup.deletedPartners));
    }
    if (Array.isArray(backup.partners)) {
      this.savePartners(backup.partners);
    }
    if (Array.isArray(backup.partnerSales)) {
      this.savePartnerSales(backup.partnerSales, true);
    }
    if (Array.isArray(backup.partnerPayouts)) {
      this.savePartnerPayouts(backup.partnerPayouts, true);
    }
    if (Array.isArray(backup.partnerCustomers)) {
      this.savePartnerCustomers(backup.partnerCustomers, true);
    }
    this.pushAffiliationLedgersToCloud();
    if (Array.isArray(backup.deletedPromotions)) {
      localStorage.setItem(this.DELETED_PROMOS_KEY, JSON.stringify(backup.deletedPromotions));
    }
    if (Array.isArray(backup.promotions)) {
      this.savePromotions(backup.promotions);
    }
    if (Array.isArray(backup.orders)) {
      this.saveOrders(backup.orders);
    }
    if (Array.isArray(backup.deletedSubscribers)) {
      localStorage.setItem(this.DELETED_SUBS_KEY, JSON.stringify(backup.deletedSubscribers));
    }
    if (Array.isArray(backup.subscribers)) {
      this.saveSubscribers(backup.subscribers);
    }
    if (Array.isArray(backup.clientAccounts)) {
      this.saveClientAccounts(backup.clientAccounts);
    }
    localStorage.setItem(this.SNAPSHOT_APPLIED_KEY, this.SNAPSHOT_VERSION);
    return {
      success: true,
      products: (Array.isArray(backup.products) ? backup.products.length : 0),
      merchants: this.getMerchants().length,
      promotions: this.getPromotions().length,
      partners: this.getPartners().length,
      orders: this.getOrders().length
    };
  },

  syncAllFromCloud: async function() {
    this._lastFullSyncAt = Date.now();
    await this.flushOfflineQueue().catch(() => false);
    const results = await Promise.allSettled([
      this.syncMerchantsFromCloud(),
      this.syncPromotionsFromCloud(),
      this.syncPartnersFromCloud(),
      this.syncAffiliationLedgersFromCloud(),
      this.syncOrdersFromCloud(),
      this.syncSubscribersFromCloud(),
      this.syncClientAccountsFromCloud()
    ]);
    const anyFulfilledData = results.some(r => r.status === 'fulfilled' && r.value !== null);
    if (anyFulfilledData && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('abp_admin_cloud_sync_ok'));
    } else if (!anyFulfilledData && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('abp_cloud_sync_offline', {
        detail: { source: 'admin', reason: 'unreachable', pendingCount: this._getDirtyDomains().length }
      }));
    }
    return results;
  }
};

if (typeof window !== 'undefined') {
  window.AdminStore = AdminStore;
  try {
    AdminStore.capturePromoFromUrl();
  } catch (e) {}
  try {
    setTimeout(() => {
      AdminStore.syncAllFromCloud();
    }, 60);
    window.addEventListener('online', () => {
      AdminStore.syncAllFromCloud();
    });
    if (AdminStore._isAdminContext()) {
      const refreshOnFocus = () => {
        const now = Date.now();
        if (!AdminStore._lastFullSyncAt || (now - AdminStore._lastFullSyncAt) > 12000) {
          AdminStore.syncAllFromCloud();
        }
      };
      window.addEventListener('focus', refreshOnFocus);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') refreshOnFocus();
        });
      }
    }
  } catch (e) {}
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AdminStore;
}
