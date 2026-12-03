/**
 * AMABELLEPEAU - Admin Back-Office Data Store
 * Handles persistence for Merchants, Commissions, Influencer codes, and Orders.
 */

const DEFAULT_MERCHANTS = [
  {
    id: 'merch-marie-andrea',
    slug: 'ets-marie-andrea',
    name: 'ETS Marie Andrea',
    owner: 'Marie Andrea',
    category: 'Savonnerie Artisanale & Soins',
    commune: 'Cocody Riviera 3, Abidjan',
    phone: '+225 07 09 72 40 96',
    waveNumber: '+225 07 09 72 40 96',
    commissionRate: 15,
    status: 'approved',
    productsCount: 15,
    salesVolume: 3450000,
    isOfficial: true,
    logo: 'assets/images/products/ets-marie-andrea-catalogue.jpg',
    banner: 'assets/images/products/ets-marie-andrea-catalogue.jpg',
    desc: 'Maître savonnier, formateur et consultant. Spécialiste du traitement des problèmes dermatologiques à base de plantes. Fondatrice de la gamme AMABELLEPEAU avec plus de 20 ans d\'expertise en savonnerie artisanale à base de plantes africaines.',
    joinedDate: '15 Jan 2026'
  },
  {
    id: 'merch-amabellebarbe',
    slug: 'amabellebarbe',
    name: 'AMABELLEBARBE Homme',
    owner: 'Direction AMABELLEPEAU',
    category: 'Grooming & Soins Barbe',
    commune: 'Marcory Zone 4, Abidjan',
    phone: '+225 07 99 10 81 08',
    waveNumber: '+225 07 99 10 81 08',
    commissionRate: 15,
    status: 'approved',
    productsCount: 4,
    salesVolume: 1850000,
    isOfficial: true,
    logo: 'assets/images/products/amabellebarbe-homme.jpg',
    banner: 'assets/images/products/amabellebarbe-homme.jpg',
    desc: 'Gamme exclusive de soins pour la barbe 100% naturels. L\'huile de barbe AMABELLEBARBE est une révolution dans le monde des cosmétiques masculins.',
    joinedDate: '01 Fév 2026'
  },
  {
    id: 'merch-amafleurdepeau',
    slug: 'amafleurdepeau',
    name: 'AMAFLEURDEPEAU Rituels',
    owner: 'Direction AMABELLEPEAU',
    category: 'Coffrets Cadeaux & Rituels',
    commune: 'Deux-Plateaux Vallons, Abidjan',
    phone: '+225 07 99 10 81 08',
    waveNumber: '+225 07 99 10 81 08',
    commissionRate: 15,
    status: 'approved',
    productsCount: 3,
    salesVolume: 2200000,
    isOfficial: true,
    logo: 'assets/images/products/amafleurdepeau-coffret.png',
    banner: 'assets/images/products/amafleurdepeau-coffret.png',
    desc: 'Plongez dans l\'univers d\'AMAFLEURDEPEAU, où chaque soin a été conçu pour vous envelopper d\'une délicatesse sans pareille.',
    joinedDate: '10 Fév 2026'
  },
  {
    id: 'merch-maison-botanique',
    slug: 'maison-botanique',
    name: 'Maison Botanique',
    owner: 'Koffi Yao',
    category: 'Savonnerie Artisanale',
    commune: 'Cocody Angré, Abidjan',
    phone: '+225 05 44 33 22 11',
    waveNumber: '+225 05 44 33 22 11',
    commissionRate: 15,
    status: 'approved',
    productsCount: 8,
    salesVolume: 1120000,
    isOfficial: false,
    logo: 'assets/images/products/1.png',
    banner: 'assets/images/products/1.png',
    desc: 'Spécialiste de la saponification à froid et des huiles essentielles d\'Afrique de l\'Ouest.',
    joinedDate: '20 Fév 2026'
  },
  {
    id: 'merch-ivoire-naturals',
    slug: 'ivoire-naturals',
    name: 'Ivoire Naturals',
    owner: 'Awa Diop',
    category: 'Soins Éco-certifiés',
    commune: 'Grand-Bassam Littoral',
    phone: '+225 07 11 22 33 44',
    waveNumber: '+225 07 11 22 33 44',
    commissionRate: 15,
    status: 'approved',
    productsCount: 6,
    salesVolume: 890000,
    isOfficial: false,
    logo: 'assets/images/products/2.png',
    banner: 'assets/images/products/2.png',
    desc: 'Huiles pures de première pression à froid et eaux florales distillées sur le littoral.',
    joinedDate: '05 Mar 2026'
  },
  {
    id: 'merch-aura-noire',
    slug: 'aura-noire',
    name: 'Aura Noire Cosmetics',
    owner: 'Salif Traoré',
    category: 'Beurres Rares d’Afrique',
    commune: 'Marcory Biétry, Abidjan',
    phone: '+225 01 23 45 67 89',
    waveNumber: '+225 01 23 45 67 89',
    commissionRate: 15,
    status: 'approved',
    productsCount: 5,
    salesVolume: 940000,
    isOfficial: false,
    logo: 'assets/images/products/3.png',
    banner: 'assets/images/products/3.png',
    desc: 'Chantillys fouettées à la main, karité bio de Korhogo et beurres de mangue sauvages.',
    joinedDate: '12 Mar 2026'
  },
  {
    id: 'merch-bioclat-ci',
    slug: 'bioclat-ci',
    name: 'BioÉclat CI',
    owner: 'Gisèle Konan',
    category: 'Botanique & Aloe Vera',
    commune: 'Plateau Centre, Abidjan',
    phone: '+225 07 55 66 77 88',
    waveNumber: '+225 07 55 66 77 88',
    commissionRate: 15,
    status: 'approved',
    productsCount: 4,
    salesVolume: 320000,
    isOfficial: false,
    logo: 'assets/images/products/4.png',
    banner: 'assets/images/products/4.png',
    desc: 'Formules à haute teneur en aloe vera frais cultivé biologiquement en Côte d\'Ivoire.',
    joinedDate: '24 Oct 2026'
  },
  {
    id: 'merch-botanica-sp',
    slug: 'botanica-san-pedro',
    name: 'Botanica San Pedro',
    owner: 'Éric Beugré',
    category: 'Soins Détox Marins',
    commune: 'San Pedro Ville',
    phone: '+225 05 99 88 77 66',
    waveNumber: '+225 05 99 88 77 66',
    commissionRate: 15,
    status: 'approved',
    productsCount: 3,
    salesVolume: 410000,
    isOfficial: false,
    logo: 'assets/images/products/5.png',
    banner: 'assets/images/products/5.png',
    desc: 'Savons noirs purifiants au charbon de bambou et gommages minéraux marins.',
    joinedDate: '26 Oct 2026'
  }
];

const DEFAULT_PARTNERS = [
  {
    id: 'rep-1',
    code: 'KOUAME15',
    name: 'Jean-Marc Kouamé',
    role: 'representative',
    roleLabel: 'Représentant Mandaté',
    zone: 'Abidjan — Cocody & Bingerville',
    phone: '+225 07 89 45 12 00',
    handle: '@jeanmarc_ci',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 5,
    salesCount: 148,
    usesCount: 148,
    salesVolume: 3250000,
    salesGenerated: 3250000,
    commissionDue: 487500,
    commissionEarned: 487500,
    paidAmount: 350000,
    paidCommission: 350000,
    pendingBalance: 137500,
    status: 'active',
    joinedDate: '15 Jan 2026'
  },
  {
    id: 'rep-2',
    code: 'ESTELLE15',
    name: 'Estelle Bamba',
    role: 'representative',
    roleLabel: 'Représentante Mandatée',
    zone: 'Abidjan — Plateau & Marcory',
    phone: '+225 05 12 34 56 78',
    handle: '@estelle_beaute',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 5,
    salesCount: 112,
    usesCount: 112,
    salesVolume: 2450000,
    salesGenerated: 2450000,
    commissionDue: 367500,
    commissionEarned: 367500,
    paidAmount: 300000,
    paidCommission: 300000,
    pendingBalance: 67500,
    status: 'active',
    joinedDate: '01 Fév 2026'
  },
  {
    id: 'rep-3',
    code: 'IBRAHIM15',
    name: 'Ibrahim Cissé',
    role: 'reseller',
    roleLabel: 'Revendeur Mandaté',
    zone: 'Abidjan — Yopougon & Attécoubé',
    phone: '+225 01 98 76 54 32',
    handle: '@ibrahim_savonnerie',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 5,
    salesCount: 84,
    usesCount: 84,
    salesVolume: 1680000,
    salesGenerated: 1680000,
    commissionDue: 252000,
    commissionEarned: 252000,
    paidAmount: 200000,
    paidCommission: 200000,
    pendingBalance: 52000,
    status: 'active',
    joinedDate: '10 Fév 2026'
  },
  {
    id: 'rep-4',
    code: 'CLARISSE15',
    name: 'Clarisse N’Goran',
    role: 'representative',
    roleLabel: 'Représentante Intérieur',
    zone: 'Intérieur — San Pedro & Littoral',
    phone: '+225 07 33 44 55 66',
    handle: '@clarisse_naturelle',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 5,
    salesCount: 65,
    usesCount: 65,
    salesVolume: 1320000,
    salesGenerated: 1320000,
    commissionDue: 198000,
    commissionEarned: 198000,
    paidAmount: 150000,
    paidCommission: 150000,
    pendingBalance: 48000,
    status: 'active',
    joinedDate: '20 Fév 2026'
  },
  {
    id: 'inf-1',
    code: 'AMABELLE10',
    name: 'Aminata Koné',
    role: 'influencer',
    roleLabel: 'Ambassadrice Lifestyle',
    zone: 'Abidjan — Cocody Deux Plateaux',
    phone: '+225 07 12 34 56 78',
    handle: '@aminata_naturelle',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 10,
    salesCount: 184,
    usesCount: 184,
    salesVolume: 2760000,
    salesGenerated: 2760000,
    commissionDue: 414000,
    commissionEarned: 414000,
    paidAmount: 300000,
    paidCommission: 300000,
    pendingBalance: 114000,
    status: 'active',
    joinedDate: '05 Jan 2026'
  },
  {
    id: 'inf-2',
    code: 'BEARD2026',
    name: 'Moussa Barbe Pro',
    role: 'influencer',
    roleLabel: 'Ambassadeur Homme & Barbe',
    zone: 'Abidjan — Treichville',
    phone: '+225 05 98 76 54 32',
    handle: '@moussa_barber',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 10,
    salesCount: 96,
    usesCount: 96,
    salesVolume: 1440000,
    salesGenerated: 1440000,
    commissionDue: 216000,
    commissionEarned: 216000,
    paidAmount: 150000,
    paidCommission: 150000,
    pendingBalance: 66000,
    status: 'active',
    joinedDate: '12 Jan 2026'
  },
  {
    id: 'inf-3',
    code: 'FATOU15',
    name: 'Fatou Beauté CI',
    role: 'affiliate',
    roleLabel: 'Affiliée & Créatrice Beauté',
    zone: 'Abidjan — Marcory Zone 4',
    phone: '+225 01 23 45 67 89',
    handle: '@fatou_beaute',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 10,
    salesCount: 142,
    usesCount: 142,
    salesVolume: 1980000,
    salesGenerated: 1980000,
    commissionDue: 297000,
    commissionEarned: 297000,
    paidAmount: 200000,
    paidCommission: 200000,
    pendingBalance: 97000,
    status: 'active',
    joinedDate: '18 Jan 2026'
  },
  {
    id: 'inf-4',
    code: 'FLEUR20',
    name: 'Aïcha Rituels',
    role: 'influencer',
    roleLabel: 'Ambassadrice Bien-Être',
    zone: 'Abidjan — Koumassi',
    phone: '+225 07 44 55 66 77',
    handle: '@aicha_glow',
    rate: 15,
    commissionPercent: 15,
    discountPercent: 10,
    salesCount: 68,
    usesCount: 68,
    salesVolume: 1020000,
    salesGenerated: 1020000,
    commissionDue: 153000,
    commissionEarned: 153000,
    paidAmount: 153000,
    paidCommission: 153000,
    pendingBalance: 0,
    status: 'active',
    joinedDate: '25 Jan 2026'
  }
];

const DEFAULT_REPRESENTATIVES = DEFAULT_PARTNERS;
const DEFAULT_INFLUENCERS = DEFAULT_PARTNERS;

/** House-wide promotional codes without partner commission payout */
const HOUSE_PROMOS = {
  BEAUTE10:   { code: 'BEAUTE10',   discountPercent: 10, discountFixed: 0,    label: '10% de réduction' },
  AMABELLE20: { code: 'AMABELLE20', discountPercent: 20, discountFixed: 0,    label: '20% de réduction' },
  WELCOME:    { code: 'WELCOME',    discountPercent: 0,  discountFixed: 1000, label: '1 000 XOF offerts' }
};

/** Seeded recent tracked sales linked to DEFAULT_PARTNERS for visibility */
const DEFAULT_PARTNER_SALES = [];

/** Seeded recent payout history */
const DEFAULT_PARTNER_PAYOUTS = [
  { id: 'pay-seed-1', date: '2026-10-25', partnerId: 'rep-1', partnerName: 'Jean-Marc Kouamé', code: 'KOUAME15', amount: 350000, provider: 'wave', reference: 'TXN-WV-JM1025', notes: 'Règlement commissions Octobre', status: 'paid' },
  { id: 'pay-seed-2', date: '2026-10-25', partnerId: 'inf-1', partnerName: 'Aminata Koné', code: 'AMABELLE10', amount: 300000, provider: 'wave', reference: 'TXN-WV-AK1025', notes: 'Règlement commissions Octobre', status: 'paid' },
  { id: 'pay-seed-3', date: '2026-10-24', partnerId: 'rep-2', partnerName: 'Estelle Bamba', code: 'ESTELLE15', amount: 300000, provider: 'orange_money', reference: 'TXN-OM-EB1024', notes: 'Règlement commissions Octobre', status: 'paid' }
];

const DEFAULT_ORDERS = [
  {
    id: 'AB-1048',
    customerName: 'Mariam Coulibaly',
    phone: '+225 07 88 12 34',
    commune: 'Cocody Angré',
    items: 'Savon CLARYLEX (200 g) x 2, Savon Miel x 1',
    subtotal: 11500,
    deliveryFee: 1500,
    total: 13000,
    paymentMethod: 'wave',
    paymentStatus: 'succeeded',
    orderStatus: 'preparing',
    date: '29 Oct 2026, 13:45',
    merchant: 'ETS Marie Andrea'
  },
  {
    id: 'AB-1047',
    customerName: 'Yapi Kouamé',
    phone: '+225 05 44 22 11',
    commune: 'Marcory Zone 4',
    items: 'Kit Entretien Barbe AMABELLEBARBE x 1',
    subtotal: 15000,
    deliveryFee: 1500,
    total: 16500,
    paymentMethod: 'orange_money',
    paymentStatus: 'succeeded',
    orderStatus: 'out_for_delivery',
    date: '29 Oct 2026, 12:20',
    merchant: 'AMABELLEBARBE Homme'
  },
  {
    id: 'AB-1046',
    customerName: 'Grace Amani',
    phone: '+225 01 23 89 76',
    commune: 'Plateau',
    items: 'Coffret Signature AMAFLEURDEPEAU x 1',
    subtotal: 18000,
    deliveryFee: 1500,
    total: 19500,
    paymentMethod: 'wave',
    paymentStatus: 'succeeded',
    orderStatus: 'delivered',
    date: '29 Oct 2026, 10:15',
    merchant: 'AMAFLEURDEPEAU Rituels'
  },
  {
    id: 'AB-1045',
    customerName: 'Stéphane B.',
    phone: '+225 07 55 11 99',
    commune: 'Yopougon Maroc',
    items: 'Savon Henné & Curcuma x 3',
    subtotal: 10500,
    deliveryFee: 2000,
    total: 12500,
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    orderStatus: 'pending_payment',
    date: '29 Oct 2026, 09:30',
    merchant: 'ETS Marie Andrea'
  },
  {
    id: 'AB-1044',
    customerName: 'Fanta Touré',
    phone: '+225 05 99 33 22',
    commune: 'Riviera Bonoumin',
    items: 'Savon Gel Aloès x 2, Savon Carapa x 1',
    subtotal: 10500,
    deliveryFee: 1500,
    total: 12000,
    paymentMethod: 'wave',
    paymentStatus: 'succeeded',
    orderStatus: 'delivered',
    date: '28 Oct 2026, 16:40',
    merchant: 'ETS Marie Andrea'
  }
];

const AdminStore = {
  // ── Merchants ──
  MERCHANTS_KEY: 'abp_admin_merchants',
  DELETED_MERCHANTS_KEY: 'abp_deleted_merchants_v1',

  getDeletedMerchantIds: function() {
    try {
      const s = localStorage.getItem(this.DELETED_MERCHANTS_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch(e) {}
    return [];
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
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify(rows)
      });
      if (!res.ok) return { success: false, error: await res.text() };
      return { success: true, count: cloudSafeMerchants.length };
    } catch (e) {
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
      if (delRow && Array.isArray(delRow.data)) {
        const mergedDel = Array.from(new Set([...this.getDeletedMerchantIds(), ...delRow.data.map(String)]));
        try { localStorage.setItem(this.DELETED_MERCHANTS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }

      const dirRow = records.find(r => r.id === '_merchants_directory');
      if (dirRow && Array.isArray(dirRow.data) && dirRow.data.length > 0) {
        const deletedNow = this.getDeletedMerchantIds();
        const localList = this.getMerchants();
        const mergedMap = new Map();
        let shouldPushBack = false;

        localList.forEach(lm => {
          if (lm && lm.id && !deletedNow.includes(String(lm.id)) && !deletedNow.includes(String(lm.slug))) {
            mergedMap.set(String(lm.slug || lm.id), lm);
          }
        });

        dirRow.data.forEach(cm => {
          if (!cm || (!cm.id && !cm.slug)) return;
          if (deletedNow.includes(String(cm.id)) || deletedNow.includes(String(cm.slug))) return;
          const k = String(cm.slug || cm.id);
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
  MIN_PAYOUT_THRESHOLD_XOF: 2000,

  getDeletedPartnerIds: function() {
    try {
      const raw = localStorage.getItem(this.DELETED_PARTNERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch (e) {}
    return [];
  },

  formatXOF: function(amount) {
    return new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(Math.round(Number(amount) || 0)) + ' XOF';
  },

  /** Returns active house promo codes registry */
  getHousePromos: function() {
    return HOUSE_PROMOS;
  },

  /**
   * Validates any promo code against active Partners first, then House Promos.
   * Returns { valid, isPartner, code, partnerId, partnerName, discountPercent, discountFixed, commissionPercent, label, message }.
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
      const disc = Number(match.discountPercent != null ? match.discountPercent : 5);
      const comm = Number(match.rate != null ? match.rate : (match.commissionPercent != null ? match.commissionPercent : 15));
      return {
        valid: true,
        isPartner: true,
        code: code,
        partnerId: match.id,
        partnerName: match.name,
        partnerRole: match.roleLabel || 'Partenaire',
        discountPercent: disc,
        discountFixed: 0,
        commissionPercent: comm,
        label: disc > 0 ? `-${disc}% (Partenaire : ${match.name})` : `Code suivi (${match.name})`
      };
    }

    if (HOUSE_PROMOS[code]) {
      return {
        valid: true,
        isPartner: false,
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
   * Commission is calculated on net merchandise amount after promo discount (excluding delivery fee).
   */
  calculatePromoMetrics: function(subtotalXof, promoObj, fallbackDiscountXof = 0) {
    const subtotal = Math.max(0, Math.round(Number(subtotalXof) || 0));
    let discount = Math.max(0, Math.round(Number(fallbackDiscountXof) || 0));
    let discountPercent = 0;
    let commissionRate = 0;

    if (promoObj) {
      discountPercent = Number(promoObj.discountPercent) || 0;
      if (discountPercent > 0) {
        discount = Math.round((subtotal * discountPercent) / 100);
      } else if (Number(promoObj.discountFixed) > 0) {
        discount = Math.min(Math.round(Number(promoObj.discountFixed)), subtotal);
      }
      if (promoObj.isPartner !== false && (promoObj.partnerId || Number(promoObj.commissionPercent) > 0 || Number(promoObj.rate) > 0)) {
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

  /** Captures ?promo=CODE or ?code=CODE from current page URL and persists it if valid */
  capturePromoFromUrl: function() {
    if (typeof window === 'undefined' || !window.location) return null;
    try {
      const params = new URLSearchParams(window.location.search);
      const urlCode = params.get('promo') || params.get('code') || params.get('ref');
      if (!urlCode) return null;
      const result = this.validatePromoCode(urlCode);
      if (result.valid) {
        localStorage.setItem('amabellepeau_promo', JSON.stringify(result));
        return result;
      }
    } catch (e) {}
    return null;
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
    return list;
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
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify(rows)
      });
      if (!res.ok) return { success: false, error: await res.text() };
      return { success: true, count: rawPartners.length };
    } catch (e) {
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
      if (delRow && Array.isArray(delRow.data)) {
        const mergedDel = Array.from(new Set([...this.getDeletedPartnerIds(), ...delRow.data.map(String)]));
        try { localStorage.setItem(this.DELETED_PARTNERS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }

      const dirRow = records.find(r => r.id === '_partners_directory');
      if (dirRow && Array.isArray(dirRow.data)) {
        const deletedNow = this.getDeletedPartnerIds();
        const localList = this.getPartners();
        const mergedMap = new Map();
        let shouldPushBack = false;

        localList.forEach(lp => {
          if (lp && lp.id && !deletedNow.includes(String(lp.id))) {
            mergedMap.set(String(lp.id), lp);
          }
        });

        dirRow.data.forEach(cp => {
          if (!cp || !cp.id || deletedNow.includes(String(cp.id))) return;
          const k = String(cp.id);
          const lp = mergedMap.get(k);
          if (!lp) {
            mergedMap.set(k, cp);
          } else {
            const ct = cp.updatedAt ? Date.parse(cp.updatedAt) : 0;
            const lt = lp.updatedAt ? Date.parse(lp.updatedAt) : 0;
            const ctValid = !isNaN(ct) && ct > 0;
            const ltValid = !isNaN(lt) && lt > 0;
            if ((ctValid && (!ltValid || ct >= lt)) || (!ltValid && !ctValid && (cp.code !== lp.code || cp.status !== lp.status))) {
              mergedMap.set(k, { ...lp, ...cp });
            } else if (ltValid && (!ctValid || lt > ct) && this._isAdminContext()) {
              shouldPushBack = true;
            }
          }
        });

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

    const rate = Number(p.rate != null ? p.rate : (p.commissionPercent != null ? p.commissionPercent : 15));
    p.rate = rate;
    p.commissionPercent = rate;
    p.discountPercent = Number(p.discountPercent != null ? p.discountPercent : 5);
    p.salesCount = Number(p.salesCount || 0);
    p.usesCount = p.salesCount;
    p.salesVolume = Number(p.salesVolume || 0);
    p.salesGenerated = p.salesVolume;
    p.commissionDue = p.commissionDue != null ? Number(p.commissionDue) : Math.round(p.salesVolume * (rate / 100));
    p.commissionEarned = p.commissionDue;
    p.paidAmount = Number(p.paidAmount || 0);
    p.paidCommission = p.paidAmount;
    p.pendingBalance = Math.max(0, p.commissionDue - p.paidAmount);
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
      const rate = Number(p.rate != null ? p.rate : (p.commissionPercent != null ? p.commissionPercent : 15));
      const rateChanged = rate !== Number(prev.rate != null ? prev.rate : prev.commissionPercent);
      const volChanged = data.salesVolume !== undefined || data.salesGenerated !== undefined;

      p.rate = rate;
      p.commissionPercent = rate;
      p.discountPercent = Number(p.discountPercent != null ? p.discountPercent : 5);
      p.salesVolume = Number(p.salesVolume != null ? p.salesVolume : (p.salesGenerated || 0));
      p.salesGenerated = p.salesVolume;
      p.salesCount = Number(p.salesCount != null ? p.salesCount : (p.usesCount || 0));
      p.usesCount = p.salesCount;
      if (rateChanged || volChanged || p.commissionDue == null) {
        p.commissionDue = Math.round(p.salesVolume * (rate / 100));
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

  // ── Partner Sales Ledger (Order-level tracking for promo codes) ──
  getPartnerSales: function() {
    try {
      const s = localStorage.getItem(this.PARTNER_SALES_KEY);
      if (s) {
        const parsed = JSON.parse(s);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch(e) {}
    return [...DEFAULT_PARTNER_SALES];
  },

  savePartnerSales: function(sales) {
    try {
      localStorage.setItem(this.PARTNER_SALES_KEY, JSON.stringify(sales));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_sales_updated', { detail: sales }));
      }
    } catch(e) {
      console.warn('savePartnerSales error:', e);
    }
  },

  /**
   * Records a promo code sale from a customer order (idempotent by orderId).
   * Calculates net base and commission per Contract Art. 3 and credits the partner.
   */
  recordPartnerSale: function(order) {
    if (!order || !order.promoCode) return null;
    const code = String(order.promoCode).trim().toUpperCase();
    const orderId = String(order.id || order.orderNumber || ('ABP-' + Date.now()));

    const sales = this.getPartnerSales();
    const existing = sales.find(s => String(s.orderId).toUpperCase() === orderId.toUpperCase());
    if (existing) {
      return existing;
    }

    const partners = this.getPartners();
    const partner = partners.find(p =>
      (order.partnerId && p.id === order.partnerId) ||
      (p.code && String(p.code).trim().toUpperCase() === code)
    ) || null;

    const subtotal = Number(order.subtotal) || 0;
    const discount = Number(order.discount) || 0;
    const netAmount = Math.max(0, subtotal - discount);
    const rate = partner
      ? Number(order.commissionPercent != null ? order.commissionPercent : (partner.rate != null ? partner.rate : 15))
      : 0;
    const commissionAmount = partner ? Math.round((netAmount * rate) / 100) : 0;

    const status = String(order.orderStatus || 'payment_received');
    const isCancelled = (status === 'cancelled' || status === 'refunded');
    const isDelivered = (status === 'delivered' || status === 'order_delivered');

    const saleEntry = {
      id: 'sale-' + orderId,
      orderId: orderId,
      date: order.createdAt || new Date().toISOString(),
      code: code,
      partnerId: partner ? partner.id : null,
      partnerName: partner ? partner.name : 'Code Boutique',
      partnerRole: partner ? (partner.roleLabel || 'Partenaire') : 'Offre Plateforme',
      buyerName: order.customerName || 'Client',
      buyerPhone: order.phone || '',
      commune: order.commune || 'Abidjan',
      subtotalXof: subtotal,
      discountPercent: Number(order.discountPercent) || 0,
      discountXof: discount,
      netAmountXof: netAmount,
      deliveryFeeXof: Number(order.deliveryFee) || 0,
      orderTotalXof: Number(order.total) || (netAmount + (Number(order.deliveryFee) || 0)),
      commissionRate: rate,
      commissionXof: commissionAmount,
      orderStatus: status,
      paymentMethod: order.paymentMethod || 'wave',
      status: isCancelled ? 'cancelled' : (isDelivered ? 'validated' : 'pending_delivery'),
      credited: Boolean(partner && !isCancelled)
    };

    sales.unshift(saleEntry);
    this.savePartnerSales(sales);

    if (partner && !isCancelled) {
      partner.salesCount = (Number(partner.salesCount) || 0) + 1;
      partner.usesCount = partner.salesCount;
      partner.salesVolume = (Number(partner.salesVolume) || 0) + netAmount;
      partner.salesGenerated = partner.salesVolume;
      partner.commissionDue = (Number(partner.commissionDue) || 0) + commissionAmount;
      partner.commissionEarned = partner.commissionDue;
      partner.pendingBalance = Math.max(0, partner.commissionDue - (Number(partner.paidAmount) || 0));
      this.savePartners(partners);
    }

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

    if (sale.partnerId) {
      const partners = this.getPartners();
      const partner = partners.find(p => p.id === sale.partnerId);
      if (partner) {
        if (isCancelled && sale.credited) {
          partner.salesCount = Math.max(0, (Number(partner.salesCount) || 0) - 1);
          partner.usesCount = partner.salesCount;
          partner.salesVolume = Math.max(0, (Number(partner.salesVolume) || 0) - (Number(sale.netAmountXof) || 0));
          partner.salesGenerated = partner.salesVolume;
          partner.commissionDue = Math.max(0, (Number(partner.commissionDue) || 0) - (Number(sale.commissionXof) || 0));
          partner.commissionEarned = partner.commissionDue;
          partner.pendingBalance = Math.max(0, partner.commissionDue - (Number(partner.paidAmount) || 0));
          sale.credited = false;
          this.savePartners(partners);
        } else if (!isCancelled && !sale.credited) {
          partner.salesCount = (Number(partner.salesCount) || 0) + 1;
          partner.usesCount = partner.salesCount;
          partner.salesVolume = (Number(partner.salesVolume) || 0) + (Number(sale.netAmountXof) || 0);
          partner.salesGenerated = partner.salesVolume;
          partner.commissionDue = (Number(partner.commissionDue) || 0) + (Number(sale.commissionXof) || 0);
          partner.commissionEarned = partner.commissionDue;
          partner.pendingBalance = Math.max(0, partner.commissionDue - (Number(partner.paidAmount) || 0));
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

  savePartnerPayouts: function(payouts) {
    try {
      localStorage.setItem(this.PARTNER_PAYOUTS_KEY, JSON.stringify(payouts));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_payouts_updated', { detail: payouts }));
      }
    } catch(e) {}
  },

  recordPayout: function(partnerId, amount, provider = 'wave', reference = '', notes = '') {
    const numAmount = Math.round(Number(amount) || 0);
    if (numAmount <= 0) return null;

    const list = this.getPartners();
    const p = list.find(r => r.id === partnerId);
    if (p) {
      const dateStr = new Date().toISOString().split('T')[0];
      const refStr = (reference || ('PAY-' + Date.now().toString(36).toUpperCase())).trim();

      p.paidAmount = (Number(p.paidAmount) || 0) + numAmount;
      p.paidCommission = p.paidAmount;
      p.pendingBalance = Math.max(0, (Number(p.commissionDue) || 0) - p.paidAmount);
      p.lastPayoutDate = dateStr;
      p.lastPayoutProvider = provider;
      p.lastPayoutRef = refStr;
      this.savePartners(list);

      // Append to payout ledger
      const payouts = this.getPartnerPayouts();
      payouts.unshift({
        id: 'pay-' + Date.now(),
        date: dateStr,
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
   * Builds a complete Vendeur / Ambassadeur summary report and formatted WhatsApp statement.
   */
  getPartnerReportSummary: function(partnerId) {
    const partners = this.getPartners();
    const partner = partners.find(p => p.id === partnerId);
    if (!partner) return null;

    const codeUpper = String(partner.code || '').toUpperCase();
    const allSales = this.getPartnerSales();
    const sales = allSales.filter(s => s.partnerId === partner.id || (codeUpper && String(s.code || '').toUpperCase() === codeUpper));
    const payouts = this.getPartnerPayouts().filter(py => py.partnerId === partner.id || (codeUpper && String(py.code || '').toUpperCase() === codeUpper));

    const activeSales = sales.filter(s => s.status !== 'cancelled');
    const deliveredSales = sales.filter(s => s.status === 'validated');
    const pendingSales = sales.filter(s => s.status === 'pending_delivery');
    const cancelledSales = sales.filter(s => s.status === 'cancelled');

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
      trackedOrdersCount: activeSales.length,
      deliveredCount: deliveredSales.length,
      pendingDeliveryCount: pendingSales.length,
      cancelledCount: cancelledSales.length,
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
🏷️ *Code Promo Personnel :* *${partner.code}*
📍 *Zone :* ${partner.zone || 'Abidjan'}
📅 *Date du relevé :* ${new Date().toLocaleDateString('fr-FR')}

📊 *RÉCAPITULATIF CUMULÉ (Art. 3 Contrat) :*
• Nombre de ventes attribuées : *${cumulativeSalesCount}*
• Chiffre d'affaires Net (hors remise) : *${this.formatXOF(cumulativeNetVolumeXof)}*
• Taux de commission : *${partner.rate || 15}%* (Remise client : -${partner.discountPercent || 5}%)
• Total Commissions générées : *${this.formatXOF(cumulativeCommissionDueXof)}*
• Déjà reversé (Wave / OM) : *${this.formatXOF(totalPaidXof)}*
• *SOLDE NET À PAYER :* *${this.formatXOF(pendingBalanceXof)}*

${sales.length > 0 ? `🧾 *Détail des dernières commandes suivies (${activeSales.length} actives, ${cancelledSales.length} annulées) :*\n` + sales.slice(0, 5).map(s => `• ${s.orderId} : Net ${this.formatXOF(s.netAmountXof)} → Comm. ${this.formatXOF(s.commissionXof)} (${s.status === 'cancelled' ? 'Annulée' : s.status === 'validated' ? 'Livrée ✓' : 'En cours'})`).join('\n') + '\n\n' : ''}ℹ️ _Rappel Art. 4 : Paiement mensuel au plus tard le 5 du mois suivant dès 2 000 XOF cumulés._
*L'équipe AMABELLEPEAU* ✨`;

    return { partner, sales, payouts, metrics, whatsappMessage };
  },

  // Proxies for 100% unified backward compatibility
  getRepresentatives: function() { return this.getPartners(); },
  saveRepresentatives: function(data) { return this.savePartners(data); },
  addRepresentative: function(r) { return this.addPartner({ ...r, role: r.role || 'representative' }); },
  getInfluencers: function() { return this.getPartners(); },
  saveInfluencers: function(data) { return this.savePartners(data); },
  addInfluencer: function(i) { return this.addPartner({ ...i, role: i.role || 'influencer' }); },
  deleteInfluencer: function(id) { return this.deletePartner(id); },

  // ── Orders ──
  getOrders: function() {
    try {
      const s = localStorage.getItem('abp_admin_orders');
      if (s) return JSON.parse(s);
    } catch(e){}
    localStorage.setItem('abp_admin_orders', JSON.stringify(DEFAULT_ORDERS));
    return DEFAULT_ORDERS;
  },
  saveOrders: function(data) {
    localStorage.setItem('abp_admin_orders', JSON.stringify(data));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('abp_orders_updated', { detail: data }));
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
    try {
      const raw = localStorage.getItem(this.DELETED_PROMOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch (e) {}
    return [];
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
      const defaultPromos = [
        {
          id: 'promo-1',
          title: 'Offre Découverte de Bienvenue : -10% sur tout le catalogue',
          subtitle: 'Utilisez le code promo exclusif AMABELLE10 lors de votre commande.',
          type: 'banner', // 'banner', 'video', 'advert'
          mediaUrl: 'assets/images/products/ets-marie-andrea-catalogue.jpg',
          badge: 'Offre Spéciale',
          targetUrl: 'catalogue.html',
          active: true,
          startDate: '2026-10-01',
          endDate: '2026-12-31'
        },
        {
          id: 'promo-2',
          title: 'Spotlight : AMABELLEBARBE Huile 100% Naturelle',
          subtitle: 'Découvrez la vidéo exclusive du rituel d\'entretien de barbe haut de gamme.',
          type: 'video',
          mediaUrl: 'assets/images/products/amabellebarbe-homme.jpg',
          videoUrl: '',
          badge: 'Vidéo & Démo',
          targetUrl: 'produit.html?id=prod-kit-barbe-amabellebarbe',
          active: true,
          startDate: '2026-10-15',
          endDate: '2026-12-31'
        },
        {
          id: 'promo-3',
          title: 'Coffret Signature AMAFLEURDEPEAU Édition Limitée',
          subtitle: 'L\'alliance du beurre de karité, du miel sauvage et du curcuma d\'exception.',
          type: 'advert',
          mediaUrl: 'assets/images/products/amafleurdepeau-coffret.png',
          badge: 'Édition Prestige',
          targetUrl: 'produit.html?id=prod-coffret-signature',
          active: true,
          startDate: '2026-10-20',
          endDate: '2026-12-31'
        }
      ].filter(p => !deletedIds.includes(String(p.id)));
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
      const res = await fetch(`${cfg.url}/rest/v1/${cfg.table}`, {
        method: 'POST',
        headers: {
          'apikey': cfg.key,
          'Authorization': `Bearer ${cfg.key}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify(rows)
      });
      if (!res.ok) return { success: false, error: await res.text() };
      return { success: true, count: cloudSafePromos.length };
    } catch (e) {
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
      if (delRow && Array.isArray(delRow.data)) {
        const mergedDel = Array.from(new Set([...this.getDeletedPromotionIds(), ...delRow.data.map(String)]));
        try { localStorage.setItem(this.DELETED_PROMOS_KEY, JSON.stringify(mergedDel)); } catch (e) {}
      }

      const listRow = records.find(r => r.id === '_promotions_list');
      if (listRow && Array.isArray(listRow.data)) {
        const deletedNow = this.getDeletedPromotionIds();
        const localList = this.getPromotions();
        const mergedMap = new Map();
        const cloudVideoIdsToFetch = [];
        let shouldPushBack = false;

        localList.forEach(lp => {
          if (lp && lp.id && !deletedNow.includes(String(lp.id))) {
            mergedMap.set(String(lp.id), lp);
          }
        });

        listRow.data.forEach(cp => {
          if (!cp || !cp.id || deletedNow.includes(String(cp.id))) return;
          const k = String(cp.id);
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

  // ── Newsletter & VIP Subscribers ──
  getSubscribers: function() {
    try {
      const s = localStorage.getItem('abp_newsletter_subscribers');
      if (s) return JSON.parse(s);
    } catch(e){}
    const defaultSubscribers = [
      {
        id: 'sub-1',
        name: 'Awa Konan',
        email: 'awa.konan@gmail.com',
        phone: '+225 07 48 99 21 00',
        interest: 'Savons dermatologiques & Teint',
        subscribedAt: '28 Oct 2026 14:22',
        status: 'active'
      },
      {
        id: 'sub-2',
        name: 'Jean-Marc Kouassi',
        email: 'jm.kouassi@outlook.com',
        phone: '+225 05 01 22 34 56',
        interest: 'Soins Barbe & Homme (AMABELLEBARBE)',
        subscribedAt: '27 Oct 2026 09:15',
        status: 'active'
      },
      {
        id: 'sub-3',
        name: 'Fatou Bamba',
        email: 'fatoubamba.ci@yahoo.fr',
        phone: '+225 01 44 88 12 30',
        interest: 'Coffrets Rituels & Cadeaux',
        subscribedAt: '26 Oct 2026 18:40',
        status: 'active'
      }
    ];
    localStorage.setItem('abp_newsletter_subscribers', JSON.stringify(defaultSubscribers));
    return defaultSubscribers;
  },
  saveSubscribers: function(data) {
    localStorage.setItem('abp_newsletter_subscribers', JSON.stringify(data));
  },
  addSubscriber: function(sub) {
    const list = this.getSubscribers();
    // Check duplicate by email
    const existing = list.find(s => s.email.toLowerCase() === sub.email.toLowerCase());
    if (existing) {
      return { success: false, message: 'Cette adresse email est déjà inscrite à notre Cercle Beauté.' };
    }
    sub.id = 'sub-' + Date.now();
    sub.subscribedAt = new Date().toLocaleDateString('fr-FR', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    sub.status = 'active';
    list.unshift(sub);
    this.saveSubscribers(list);
    return { success: true, subscriber: sub };
  },
  deleteSubscriber: function(id) {
    let list = this.getSubscribers().filter(s => s.id !== id);
    this.saveSubscribers(list);
    return list;
  }
};

if (typeof window !== 'undefined') {
  window.AdminStore = AdminStore;
  try {
    AdminStore.capturePromoFromUrl();
  } catch (e) {}
  try {
    setTimeout(() => {
      AdminStore.syncMerchantsFromCloud();
      AdminStore.syncPromotionsFromCloud();
      AdminStore.syncPartnersFromCloud();
    }, 60);
  } catch (e) {}
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AdminStore;
}
