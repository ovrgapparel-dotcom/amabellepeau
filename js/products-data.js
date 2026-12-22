/**
 * AMABELLEPEAU - Master Catalog Store (v5.4 Offline-Resilient)
 * Real product data curated from ETS Marie Andrea, AMABELLEBARBE & AMAFLEURDEPEAU
 * Synced production snapshot embedded so latest updates persist even when disconnected from Supabase.
 */

const SNAPSHOT_VERSION = '2026-12-22T19:00:00Z';

const DEFAULT_DELETED_PRODUCTS = [
  "prod-soap-29",
  "prod-soap-27",
  "prod-soap-25",
  "prod-soap-24",
  "prod-soap-23",
  "prod-soap-22",
  "prod-soap-21",
  "prod-soap-20",
  "prod-soap-19",
  "prod-soap-18",
  "prod-soap-16",
  "prod-soap-17",
  "prod-soap-15",
  "prod-soap-14",
  "prod-soap-13",
  "prod-soap-12",
  "prod-soap-11",
  "prod-soap-09",
  "prod-soap-08",
  "prod-soap-07",
  "prod-soap-06",
  "prod-soap-05",
  "prod-soap-04",
  "prod-soap-10",
  "prod-soap-02",
  "prod-soap-03",
  "prod-karite-brut-200g",
  "prod-gel-aloes-200g",
  "prod-bamboucha-250ml",
  "prod-combocreme-250ml",
  "prod-coco-a-250ml",
  "prod-huile-baobab-100ml",
  "prod-huile-carapa-100ml",
  "prod-huile-safou-100ml",
  "prod-barbe-baume-60g"
];

const DEFAULT_PRODUCTS = [
  {
    "id": "prod-amabellebarbe-kit",
    "name": "Kit Entretien Barbe Complet AMABELLEBARBE",
    "badge": "Coffret Prestige",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-amabellebarbe-kit.jpg",
    "price": 16000,
    "stock": 35,
    "images": [
      "assets/images/synced/prod_prod-amabellebarbe-kit_0.jpg"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Rituel complet de soins barbe pour une densité, brillance et fraîcheur exemplaires.",
    "weight": "Coffret 4 pièces",
    "reviews": 79,
    "category": "coffrets",
    "featured": true,
    "merchant": "AMABELLEPEAU Rituels",
    "oldPrice": 22000,
    "skinType": "Cadeau idéal pour homme distingué.",
    "shortDesc": "Rituel complet de soins barbe pour une densité, brillance et fraîcheur exemplaires.",
    "updatedAt": "2026-12-06T12:59:56.663Z",
    "badgeClass": "badge-bestseller",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Huile stimulante 50ml + Baume 60g + Savon barbe 100g + Peigne antistatique en bois de santal.",
    "description": "Le coffret de référence des gentlemen abidjanais. Comprend tous les indispensables du soin de la barbe.",
    "categoryName": "Coffrets Cadeaux & Rituels",
    "reviewsCount": 79,
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-amafleurdepeau-coffret",
    "name": "Coffret Rituel Signature AMAFLEURDEPEAU",
    "badge": "Édition Luxe",
    "brand": "AMAFLEURDEPEAU",
    "image": "assets/images/synced/prod_prod-amafleurdepeau-coffret.jpg",
    "price": 9500,
    "stock": 25,
    "images": [
      "assets/images/synced/prod_prod-amafleurdepeau-coffret_0.jpg"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Rituel royal de purification, régénération et éclat du teint.",
    "weight": "Coffret 5 soins",
    "reviews": 68,
    "category": "coffrets",
    "featured": true,
    "merchant": "AMABELLEPEAU Rituels",
    "oldPrice": 26000,
    "skinType": "Tous types de peaux, rituel complet visage et corps.",
    "shortDesc": "Rituel royal de purification, régénération et éclat du teint.",
    "updatedAt": "2026-12-06T12:58:46.478Z",
    "badgeClass": "badge-bestseller",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Savon CLARYLEX 200g + Combocrème 250ml + Huile de Baobab 100ml + Savon Aloès + Éponge loofah végétale.",
    "description": "Une malle d'or végétale contenant les plus grands trésors botaniques de la maison AMABELLEPEAU.",
    "categoryName": "Coffrets Cadeaux & Rituels",
    "reviewsCount": 68,
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-barbe-stimulante-50ml",
    "name": "Huile à Barbe Stimulante AMABELLEBARBE (50 ml)",
    "badge": "Densifiant",
    "brand": "AMABELLEBARBE",
    "image": "assets/images/synced/prod_prod-barbe-stimulante-50ml.jpg",
    "price": 6500,
    "stock": 60,
    "images": [
      "assets/images/synced/prod_prod-barbe-stimulante-50ml_0.jpg"
    ],
    "rating": 4.9,
    "status": "in_stock",
    "vertus": "Booste la pousse de la barbe, élimine les trous et pellicules de barbe, parfum viril noble.",
    "weight": "50 ml",
    "reviews": 67,
    "category": "barbe",
    "featured": true,
    "merchant": "AMABELLEBARBE Homme",
    "oldPrice": 8000,
    "skinType": "Barbes clairsemées, courtes, moyennes ou longues.",
    "shortDesc": "Booste la pousse de la barbe, élimine les trous et pellicules de barbe, parfum viril noble.",
    "badgeClass": "badge-bestseller",
    "merchantId": "amabellebarbe",
    "_customized": true,
    "composition": "Huile de Ricin noir, Huile de Jojoba, Extrait de Chébé, Huile essentielle de Cèdre de l'Atlas.",
    "description": "Cocktail botanique stimulant pour activer les follicules pileux et densifier la barbe sans effet gras.",
    "categoryName": "Soins Barbe & Homme",
    "reviewsCount": 67,
    "fallbackImage": "assets/images/products/1.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-carapa-200g",
    "name": "Savon au Carapa Procera (200 g)",
    "badge": "Dermatologique",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/products/36.png",
    "price": 2500,
    "stock": 85,
    "images": [
      "assets/images/products/36.png"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Antiseptique puissant – Traitement eczéma, dartres, démangeaisons et mycoses.",
    "weight": "200 g",
    "reviews": 104,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": 5000,
    "skinType": "Peaux à problèmes dermatologiques sévères.",
    "shortDesc": "Antiseptique puissant – Traitement eczéma, dartres, démangeaisons et mycoses.",
    "badgeClass": "badge-promo",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Huile pure de Carapa (Touloucouna) – Palmiste – Karité brut.",
    "description": "Le soin roi de la pharmacopée forestière ivoirienne. Soulage instantanément tiraillements et irritations cutanées.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 104,
    "fallbackImage": "assets/images/products/36.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-carotte-200g",
    "name": "Savon à la Carotte & Bêta-Carotène (200 g)",
    "badge": "Éclat Soleil",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-carotte-200g.jpg",
    "price": 2500,
    "stock": 100,
    "images": [
      "assets/images/synced/prod_prod-carotte-200g_0.jpg"
    ],
    "rating": 4.8,
    "status": "in_stock",
    "vertus": "Illumine le teint – Révélateur d’éclat doré – Antioxydant puissant – Teint éclatant.",
    "weight": "200 g",
    "reviews": 82,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": 4500,
    "skinType": "Peaux ternes, fatiguées en manque de lumière.",
    "shortDesc": "Illumine le teint – Révélateur d’éclat doré – Antioxydant puissant – Teint éclatant.",
    "badgeClass": "badge-new",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Macérât huileux de Carotte fraîche – Huile de Palmiste – Karité – Vitamine E.",
    "description": "Riche en provitamine A végétale pour redonner bonne mine et stimuler le renouvellement cellulaire naturel.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 82,
    "fallbackImage": "assets/images/products/1.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-chebe-shampoo-250ml",
    "name": "Le Chébé Shampoo — Soins Capillaires (250 ml)",
    "badge": "Pousse & Vitalité",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-chebe-shampoo-250ml.jpg",
    "price": 7500,
    "stock": 75,
    "images": [
      "assets/images/products/chebe-shampoo.jpg"
    ],
    "rating": 4.9,
    "status": "in_stock",
    "vertus": "Hydratant puissant, Anti-chute, Favorise la pousse active, Anti-inflammatoire, Neutraliseur de cuir chevelu alcalin.",
    "weight": "250 ml",
    "reviews": 112,
    "category": "cheveux",
    "featured": true,
    "merchant": "AMABELLEPEAU Rituels",
    "oldPrice": 9000,
    "skinType": "Cheveux secs, cassants, crépus, frisés ou dévitalisés.",
    "shortDesc": "Hydratant puissant, Anti-chute, Favorise la pousse active, Anti-inflammatoire, Neutraliseur de cuir chevelu alcalin.",
    "updatedAt": "2026-12-03T20:52:31.397Z",
    "badgeClass": "badge-new",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Savon noir Carapa & huile de Palme, Potasse végétale, Extrait authentique de Chébé du Tchad, Parfum.",
    "description": "Shampoing purifiant traditionnel enrichi aux graines de Chébé torréfiées. Fortifie les racines et stimule la repousse.",
    "categoryName": "Soins Capillaires & Chébé",
    "reviewsCount": 112,
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-chebeserum-barbe",
    "name": "Le Chébé Sérum — Huile & Soin Capillaire (100 ml)",
    "badge": "Élixir Homme",
    "brand": "AMAFLEURDEPEAU",
    "image": "assets/images/synced/prod_prod-chebeserum-barbe.jpg",
    "price": 8500,
    "stock": 65,
    "images": [
      "assets/images/products/chebeserum-barbe.jpg"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Nourrissant, favorise la repousse, assouplissant, démêlant et densifie la toison masculine.",
    "weight": "100 ml",
    "reviews": 96,
    "category": "barbe",
    "featured": true,
    "merchant": "AMABELLEPEAU Rituels",
    "oldPrice": 10000,
    "skinType": "Tous types de barbes et cuir chevelu masculin.",
    "shortDesc": "Nourrissant, favorise la repousse, assouplissant, démêlant et densifie la toison masculine.",
    "updatedAt": "2026-12-03T20:42:58.131Z",
    "badgeClass": "badge-bestseller",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Sérum capillaire au Chébé pur, complexe d’huiles végétales fortifiantes, karité liquide, parfum boisé.",
    "description": "Élixir noble conçu pour discipliner, hydrater et densifier la barbe tout en apaisant les irritations de rasage.",
    "categoryName": "Soins Barbe & Homme",
    "reviewsCount": 96,
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-clarylex-200g",
    "name": "Savon CLARYLEX Pain Artisanal (200 g)",
    "badge": "Bestseller",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-clarylex-200g.jpg",
    "price": 2500,
    "stock": 120,
    "images": [
      "assets/images/synced/prod_prod-clarylex-200g_0.jpg"
    ],
    "rating": 4.9,
    "status": "in_stock",
    "vertus": "Clarifiant – Nettoyant – Éclat du teint – Anti-rides – Régénérant.",
    "weight": "200 g",
    "reviews": 138,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": 5000,
    "skinType": "Teint noir – Teint métis – Clarifiant & Éclaircissant doux.",
    "shortDesc": "Clarifiant – Nettoyant – Éclat du teint – Anti-rides – Régénérant.",
    "badgeClass": "badge-bestseller",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Palmiste – Karité – Acides de fruits naturels – Parfum.",
    "description": "Formulé à base d'acides de fruits naturels et de beurre de karité pur. Clarifie en douceur et régénère les cellules de l'épiderme.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 138,
    "fallbackImage": "assets/images/products/1.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-clarylex-featured",
    "name": "Le CLARYLEX — Visage & Corps (200 g)",
    "badge": "Produit Vedette",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-clarylex-featured.jpg",
    "price": 2500,
    "stock": 90,
    "images": [
      "assets/images/synced/prod_prod-clarylex-featured_0.jpg"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Nettoyant, Renforçant, Régénérant, Uniformisation de Teint et Éclat, Antirides.",
    "weight": "200 g",
    "reviews": 184,
    "category": "visage",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": 6500,
    "skinType": "Teint noir & métis — Éclat suprême visage & corps.",
    "shortDesc": "Nettoyant, Renforçant, Régénérant, Uniformisation de Teint et Éclat, Antirides.",
    "badgeClass": "badge-bestseller",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Huile de Palmiste, Acide de fruits naturels (AHA), Parfums naturels.",
    "description": "Soin clarifiant haute tolérance aux acides de fruits naturels et palmiste pressé à froid. Illumine sans décaper et unifie les teints ternes.",
    "categoryName": "Soins Visage & Éclat du Teint",
    "reviewsCount": 184,
    "fallbackImage": "assets/images/products/1.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-soap-01",
    "name": "Savon Henne & Curcuma  (200 g)",
    "badge": "Teint Éclat",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-soap-01.jpg",
    "price": 2500,
    "stock": 90,
    "images": [
      "assets/images/synced/prod_prod-soap-01_0.jpg"
    ],
    "rating": 4.9,
    "status": "in_stock",
    "vertus": "Anti-taches, illuminateur de teint, antiseptique et cicatrisant.",
    "weight": "200 g",
    "reviews": 135,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": null,
    "skinType": "Peaux ternes, taches pigmentaires, peaux à imperfections.",
    "shortDesc": "Anti-taches, illuminateur de teint, antiseptique et cicatrisant.",
    "badgeClass": "badge-bestseller",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Curcuma longa d’Afrique de l’Ouest, Miel de forêt brut, Huile de palmiste saponifiée.",
    "description": "Le célèbre savon éclat au curcuma doré et miel crémeux. Atténue visiblement les taches sombres et donne un éclat chaud au teint.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 135,
    "fallbackImage": "assets/images/products/1.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-soap-26",
    "name": "Savon Bambou de Chine & Charbon Pur (200 g)",
    "badge": "Micro-Pores",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/products/26.png",
    "price": 2500,
    "stock": 95,
    "images": [
      "assets/images/products/26.png"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Resserre les pores visibles, effet matifiant longue durée et peau de bébé.",
    "weight": "200 g",
    "reviews": 114,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": null,
    "skinType": "Pores dilatés, brillance excessive, grain irrégulier.",
    "shortDesc": "Resserre les pores visibles, effet matifiant longue durée et peau de bébé.",
    "badgeClass": "badge-bestseller",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Charbon de bambou ultrafin, Silice végétale de bambou, Palmiste, Karité.",
    "description": "Le secret des peaux nettes au charbon de bambou micronisé pour lisser et matifier durablement.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 114,
    "fallbackImage": "assets/images/products/26.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-soap-28",
    "name": "Savon Nicotinamide B3 & Arbutine (200 g)",
    "badge": "Anti-Taches Expert",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-soap-28.jpg",
    "price": 2500,
    "stock": 90,
    "images": [
      "assets/images/synced/prod_prod-soap-28_0.jpg"
    ],
    "rating": 5,
    "status": "in_stock",
    "vertus": "Estompe radicalement les taches de mélasma, régule la mélanine sans agression et illumine le teint.",
    "weight": "200 g",
    "reviews": 142,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": 5000,
    "skinType": "Taches pigmentaires tenaces, masque de grossesse, hyperpigmentation post-inflammatoire.",
    "shortDesc": "Estompe radicalement les taches de mélasma, régule la mélanine sans agression et illumine le teint.",
    "badgeClass": "badge-bestseller",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Niacinamide (Vitamine B3), Alpha-Arbutine d’origine végétale, Palmiste, Karité.",
    "description": "La formule dermo-cosmétique la plus avancée pour corriger les taches et uniformiser le teint avec respect.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 142,
    "fallbackImage": "assets/images/products/1.png",
    "updatedAt": "2026-12-03T10:14:40.862+00:00"
  },
  {
    "id": "prod-tetrapleura-200g",
    "name": "Savon au Tétrapleura / 4 Côtés (200 g)",
    "badge": "Secret d’Afrique",
    "brand": "AMABELLEPEAU",
    "image": "assets/images/synced/prod_prod-tetrapleura-200g.jpg",
    "price": 2500,
    "stock": 90,
    "images": [
      "assets/images/products/37.png"
    ],
    "rating": 4.9,
    "status": "in_stock",
    "vertus": "Raffermissant – Purifiant intime et corporel – Élimination des toxines – Parfum envoûtant.",
    "weight": "200 g",
    "reviews": 142,
    "category": "savons",
    "featured": true,
    "merchant": "ETS Marie Andrea",
    "oldPrice": 5000,
    "skinType": "Tous types de peaux, particulièrement recommandé pour le rituel femme.",
    "shortDesc": "Raffermissant – Purifiant intime et corporel – Élimination des toxines – Parfum envoûtant.",
    "updatedAt": "2026-12-03T11:26:25.331Z",
    "badgeClass": "badge-bestseller",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "Extrait concentré de Tetrapleura tetraptera (4 Côtés) – Huile de Palmiste – Karité.",
    "description": "Formulé avec le fruit sacré du tétrapéla (Prekese), réputé pour ses vertus détoxifiantes et raffermissantes.",
    "categoryName": "Savons Saponifiés à Froid",
    "reviewsCount": 142,
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796321360214-ot6",
    "name": "Lotion anti-taches, fard et Mamy",
    "brand": "ETS Marie Andrea",
    "image": "assets/images/synced/prod_prod-1796321360214-ot6.jpg",
    "price": 6500,
    "stock": 50,
    "images": [
      "assets/images/products/1.png"
    ],
    "status": "in_stock",
    "vertus": "",
    "weight": "50 ML",
    "category": "huiles",
    "merchant": "ETS Marie Andrea",
    "createdAt": "2026-12-03T18:09:20.214Z",
    "shortDesc": "",
    "updatedAt": "2026-12-03T20:36:46.615Z",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "",
    "description": "",
    "categoryName": "Huiles Végétales & Sérums",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796321700177-2rk",
    "name": "Sérum bio pour le visage",
    "brand": "ETS Marie Andrea",
    "image": "assets/images/synced/prod_prod-1796321700177-2rk.jpg",
    "price": 7000,
    "stock": 50,
    "images": [
      "assets/images/products/1.png"
    ],
    "status": "in_stock",
    "vertus": "",
    "weight": "50 ML",
    "category": "huiles",
    "merchant": "ETS Marie Andrea",
    "createdAt": "2026-12-03T18:15:00.177Z",
    "shortDesc": "",
    "updatedAt": "2026-12-03T20:37:05.393Z",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "",
    "description": "",
    "categoryName": "Huiles Végétales & Sérums",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796321905703-7ge",
    "name": "Huile éclaircissante concentrée",
    "brand": "ETS Marie Andrea",
    "image": "assets/images/synced/prod_prod-1796321905703-7ge.jpg",
    "price": 6500,
    "stock": 50,
    "images": [
      "assets/images/products/1.png"
    ],
    "status": "in_stock",
    "vertus": "",
    "weight": "100 ML",
    "category": "huiles",
    "merchant": "ETS Marie Andrea",
    "createdAt": "2026-12-03T18:18:25.703Z",
    "shortDesc": "",
    "updatedAt": "2026-12-03T20:37:52.968Z",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "",
    "description": "",
    "categoryName": "Huiles Végétales & Sérums",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796322153168-wvk",
    "name": "Huile de Massage & Relaxation",
    "brand": "ETS Marie Andrea",
    "image": "assets/images/synced/prod_prod-1796322153168-wvk.jpg",
    "price": 6000,
    "stock": 50,
    "images": [
      "assets/images/products/1.png"
    ],
    "status": "in_stock",
    "vertus": "",
    "weight": "100 ML",
    "category": "huiles",
    "merchant": "ETS Marie Andrea",
    "createdAt": "2026-12-03T18:22:33.168Z",
    "shortDesc": "",
    "updatedAt": "2026-12-03T20:36:22.425Z",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "",
    "description": "",
    "categoryName": "Huiles Végétales & Sérums",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796322559060-ibp",
    "name": "Lotion anti-taches QUINTO",
    "brand": "ETS Marie Andrea",
    "image": "assets/images/synced/prod_prod-1796322559060-ibp.jpg",
    "price": 7500,
    "stock": 50,
    "images": [
      "assets/images/products/1.png"
    ],
    "status": "in_stock",
    "vertus": "",
    "weight": "100 ML",
    "category": "huiles",
    "merchant": "ETS Marie Andrea",
    "createdAt": "2026-12-03T18:29:19.060Z",
    "shortDesc": "",
    "updatedAt": "2026-12-03T20:37:22.536Z",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "",
    "description": "",
    "categoryName": "Huiles Végétales & Sérums",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796323282823-34a",
    "name": "Huile Vierge de Coco",
    "brand": "ETS Marie Andrea",
    "image": "assets/images/synced/prod_prod-1796323282823-34a.jpg",
    "price": 5500,
    "stock": 50,
    "images": [
      "assets/images/products/1.png"
    ],
    "status": "in_stock",
    "vertus": "",
    "weight": "100 ML",
    "category": "huiles",
    "merchant": "ETS Marie Andrea",
    "createdAt": "2026-12-03T18:41:22.823Z",
    "shortDesc": "",
    "updatedAt": "2026-12-03T20:35:57.173Z",
    "merchantId": "ets-marie-andrea",
    "_customized": true,
    "composition": "",
    "description": "",
    "categoryName": "Huiles Végétales & Sérums",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796414129773-ceu",
    "name": "Éclat Naturel — Kit Teint Claire /Éclat Doux",
    "brand": "AMAFLEURDEPEAU",
    "image": "assets/images/synced/prod_prod-1796414129773-ceu.jpg",
    "price": 9500,
    "stock": 50,
    "images": [
      "assets/images/synced/prod_prod-1796414129773-ceu_0.jpg"
    ],
    "status": "in_stock",
    "vertus": "Un rituel en trois étapes pour nettoyer la peau et accompagner son éclat naturel. Ce coffret associe le savon facial à la vitamine B3, le savon Carilys à la carotte et une lotion faciale pour compléter la routine.",
    "weight": "200 g",
    "category": "coffrets",
    "merchant": "AMABELLEPEAU Rituels",
    "createdAt": "2026-12-04T19:55:29.773Z",
    "shortDesc": "Un rituel en trois étapes pour nettoyer la peau et accompagner son éclat naturel. Ce coffret associe le savon facial à la vitamine B3, le savon Carilys à la carotte et une lotion faciale pour compléter la routine.",
    "updatedAt": "2026-12-06T18:36:13.712Z",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Vitamine B3, Carilys & Lotion faciale",
    "description": "Un rituel en trois étapes pour nettoyer la peau et accompagner son éclat naturel. Ce coffret associe le savon facial à la vitamine B3, le savon Carilys à la carotte et une lotion faciale pour compléter la routine.",
    "categoryName": "Coffrets Cadeaux & Rituels",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796414295906-99b",
    "name": "Beauté Révélée — Kit Teint Noir/Harmonie",
    "brand": "AMAFLEURDEPEAU",
    "image": "assets/images/synced/prod_prod-1796414295906-99b.jpg",
    "price": 9500,
    "stock": 50,
    "images": [
      "assets/images/synced/prod_prod-1796414295906-99b_0.jpg"
    ],
    "status": "in_stock",
    "vertus": "Un trio de soins pour accompagner la routine quotidienne du visage : le savon à la vitamine B3, le savon Clarylex aux acides de fruits et le sérum bio visage.",
    "weight": "200 g",
    "category": "coffrets",
    "merchant": "AMABELLEPEAU Rituels",
    "createdAt": "2026-12-04T19:58:15.906Z",
    "shortDesc": "Un trio de soins pour accompagner la routine quotidienne du visage : le savon à la vitamine B3, le savon Clarylex aux acides de fruits et le sérum bio visage.",
    "updatedAt": "2026-12-06T18:37:17.342Z",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Vitamine B3, Clarylex & Sérum bio visage",
    "description": "Un trio de soins pour accompagner la routine quotidienne du visage : le savon à la vitamine B3, le savon Clarylex aux acides de fruits et le sérum bio visage.",
    "categoryName": "Coffrets Cadeaux & Rituels",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-1796415849174-xfd",
    "name": "Rituel Renaissance — KIT RÉPARATEUR/Renaissance Douce",
    "brand": "AMAFLEURDEPEAU",
    "image": "assets/images/synced/prod_prod-1796415849174-xfd.jpg",
    "price": 15000,
    "stock": 50,
    "images": [
      "assets/images/synced/prod_prod-1796415849174-xfd_0.jpg"
    ],
    "status": "in_stock",
    "vertus": "Une routine composée du savon facial à la vitamine B3, du savon Senna Alata et d’une crème régénérante. Trois soins à intégrer à votre rituel quotidien.",
    "weight": "200 g",
    "category": "coffrets",
    "merchant": "AMABELLEPEAU Rituels",
    "createdAt": "2026-12-04T20:24:09.174Z",
    "shortDesc": "Une routine composée du savon facial à la vitamine B3, du savon Senna Alata et d’une crème régénérante. Trois soins à intégrer à votre rituel quotidien.",
    "updatedAt": "2026-12-06T18:38:33.193Z",
    "merchantId": "amafleurdepeau",
    "_customized": true,
    "composition": "Vitamine B3, Senna Alata & Crème régénérante",
    "description": "Une routine composée du savon facial à la vitamine B3, du savon Senna Alata et d’une crème régénérante. Trois soins à intégrer à votre rituel quotidien.",
    "categoryName": "Coffrets Cadeaux & Rituels",
    "fallbackImage": "assets/images/products/1.png"
  },
  {
    "id": "prod-barbe-savon-100g",
    "name": "Shampoing Solide Barbe (200 g)",
    "badge": "Purifiant Homme",
    "brand": "AMABELLEBARBE",
    "image": "assets/images/synced/prod_prod-barbe-savon-100g.jpg",
    "price": 3500,
    "stock": 80,
    "images": [
      "assets/images/products/barbe-3.png"
    ],
    "rating": 4.9,
    "status": "in_stock",
    "vertus": "Nettoie en profondeur le poil de barbe, élimine sébum et poussières sans assécher.",
    "weight": "200 g",
    "reviews": 43,
    "category": "barbe",
    "featured": false,
    "merchant": "AMABELLEBARBE Homme",
    "oldPrice": 4500,
    "skinType": "Peau masculine sous la barbe.",
    "shortDesc": "Nettoie en profondeur le poil de barbe, élimine sébum et poussières sans assécher.",
    "updatedAt": "2026-12-03T20:41:45.043Z",
    "badgeClass": "badge-promo",
    "merchantId": "amabellebarbe",
    "_customized": true,
    "composition": "Huile de Palmiste, Huile de Chebe",
    "description": "Pain purifiant à mousse fraîche conçu spécifiquement pour le pH de la barbe et de la peau masculine.",
    "categoryName": "Soins Barbe & Homme",
    "reviewsCount": 43,
    "fallbackImage": "assets/images/products/1.png"
  }
];

// Product Store with LocalStorage + IndexedDB + Offline Outbox Persistence
const ProductStore = {
  STORAGE_VERSION: 'v5.4',
  SNAPSHOT_VERSION: SNAPSHOT_VERSION,
  STORAGE_KEY: 'abp_products_catalog_v5',
  DELETED_KEY: 'abp_deleted_products_v1',
  SNAPSHOT_APPLIED_KEY: 'abp_products_snapshot_ver',
  OUTBOX_KEY: 'abp_products_outbox_v1',

  // ── Cloud Synchronization (Supabase) ──
  SUPABASE_URL: 'https://uwtbmntwujtcybusxsen.supabase.co',
  SUPABASE_ANON: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV3dGJtbnR3dWp0Y3lidXN4c2VuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMwMzI3MjIsImV4cCI6MjEwODYwODcyMn0.3WaCiwJKpSk1QE4dYnBGxZemqJktsSmzQwICPaV5xao',
  TABLE_NAME: 'app_catalog',
  _syncInProgress: false,

  _getOutbox: function() {
    try {
      const raw = localStorage.getItem(this.OUTBOX_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            upsertIds: Array.isArray(parsed.upsertIds) ? parsed.upsertIds.map(String) : [],
            deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds.map(String) : []
          };
        }
      }
    } catch (e) {}
    return { upsertIds: [], deletedIds: [] };
  },

  _saveOutbox: function(box) {
    try {
      localStorage.setItem(this.OUTBOX_KEY, JSON.stringify({
        upsertIds: Array.from(new Set(box.upsertIds || [])),
        deletedIds: Array.from(new Set(box.deletedIds || []))
      }));
    } catch (e) {}
  },

  _queueOutboxUpsert: function(id) {
    if (!id) return;
    const strId = String(id);
    const box = this._getOutbox();
    if (!box.upsertIds.includes(strId)) box.upsertIds.push(strId);
    box.deletedIds = box.deletedIds.filter(d => d !== strId);
    this._saveOutbox(box);
  },

  _clearOutboxUpsert: function(id) {
    const strId = String(id || '');
    const box = this._getOutbox();
    box.upsertIds = box.upsertIds.filter(u => u !== strId);
    this._saveOutbox(box);
  },

  _queueOutboxDelete: function(id) {
    if (!id) return;
    const strId = String(id);
    const box = this._getOutbox();
    if (!box.deletedIds.includes(strId)) box.deletedIds.push(strId);
    box.upsertIds = box.upsertIds.filter(u => u !== strId);
    this._saveOutbox(box);
  },

  _clearOutboxDelete: function(id) {
    const strId = String(id || '');
    const box = this._getOutbox();
    box.deletedIds = box.deletedIds.filter(d => d !== strId);
    this._saveOutbox(box);
  },

  _emitOffline: function(reason) {
    if (typeof window !== 'undefined') {
      const box = this._getOutbox();
      window.dispatchEvent(new CustomEvent('abp_cloud_sync_offline', {
        detail: {
          source: 'products',
          reason: reason || 'offline',
          pendingCount: box.upsertIds.length + box.deletedIds.length
        }
      }));
    }
  },

  _ensureSnapshotApplied: function() {
    try {
      const applied = localStorage.getItem(this.SNAPSHOT_APPLIED_KEY);
      if (applied === this.SNAPSHOT_VERSION) return;

      const snapTs = Date.parse(this.SNAPSHOT_VERSION);
      const rawStored = localStorage.getItem(this.STORAGE_KEY);
      const rawDel = localStorage.getItem(this.DELETED_KEY);
      let localDeleted = [];
      try {
        const pd = rawDel ? JSON.parse(rawDel) : null;
        if (Array.isArray(pd)) localDeleted = pd.map(String);
      } catch (e) {}

      let localList = null;
      try {
        const pl = rawStored ? JSON.parse(rawStored) : null;
        if (Array.isArray(pl)) localList = pl;
      } catch (e) {}

      const snapDelSet = new Set(DEFAULT_DELETED_PRODUCTS.map(String));
      const snapMap = new Map(DEFAULT_PRODUCTS.map(sp => [String(sp.id), sp]));

      if (!Array.isArray(localList)) {
        const combinedDel = Array.from(new Set([...localDeleted, ...DEFAULT_DELETED_PRODUCTS.map(String)]));
        localStorage.setItem(this.DELETED_KEY, JSON.stringify(combinedDel));
        const activeSnap = DEFAULT_PRODUCTS.filter(p => !combinedDel.includes(String(p.id)));
        this.save(activeSnap);
      } else {
        const finalDeleted = new Set(localDeleted);
        const mergedMap = new Map();

        localList.forEach(lp => {
          if (!lp || !lp.id) return;
          const k = String(lp.id);
          const lt = lp.updatedAt ? Date.parse(lp.updatedAt) : 0;
          const ltValid = !isNaN(lt) && lt > 0;
          if (finalDeleted.has(k)) return;
          if (snapDelSet.has(k) && (!ltValid || lt < snapTs)) {
            finalDeleted.add(k);
            return;
          }
          mergedMap.set(k, lp);
        });

        DEFAULT_DELETED_PRODUCTS.forEach(did => {
          const k = String(did);
          if (!mergedMap.has(k)) finalDeleted.add(k);
        });

        snapMap.forEach((sp, k) => {
          if (finalDeleted.has(k)) return;
          const lp = mergedMap.get(k);
          if (!lp) {
            mergedMap.set(k, sp);
          } else {
            const ct = sp.updatedAt ? Date.parse(sp.updatedAt) : snapTs;
            const lt = lp.updatedAt ? Date.parse(lp.updatedAt) : 0;
            const ltValid = !isNaN(lt) && lt > 0;
            if (!ltValid || ct > lt) {
              mergedMap.set(k, { ...lp, ...sp });
            }
          }
        });

        localStorage.setItem(this.DELETED_KEY, JSON.stringify(Array.from(finalDeleted)));
        this.save(Array.from(mergedMap.values()));
      }
      localStorage.setItem(this.SNAPSHOT_APPLIED_KEY, this.SNAPSHOT_VERSION);
    } catch (e) {
      console.warn('[ProductStore] snapshot bootstrap error:', e);
    }
  },

  flushOfflineQueue: async function() {
    if (typeof fetch === 'undefined') return false;
    const box = this._getOutbox();
    if (box.upsertIds.length === 0 && box.deletedIds.length === 0) return true;

    const products = this.getAll();
    let allOk = true;
    for (const id of [...box.upsertIds]) {
      const prod = products.find(p => String(p.id) === String(id));
      if (prod) {
        const ok = await this.syncToCloud(prod);
        if (!ok) allOk = false;
      } else {
        this._clearOutboxUpsert(id);
      }
    }
    for (const id of [...box.deletedIds]) {
      const ok = await this.deleteFromCloud(id);
      if (!ok) allOk = false;
    }
    return allOk;
  },

  // Fetch latest products from Supabase and hydrate local storage (never loses offline edits)
  syncFromCloud: async function() {
    if (this._syncInProgress || typeof fetch === 'undefined') return null;
    this._syncInProgress = true;
    try {
      await this.flushOfflineQueue();

      const url = `${this.SUPABASE_URL}/rest/v1/${this.TABLE_NAME}?select=*`;
      const res = await fetch(url, {
        headers: {
          'apikey': this.SUPABASE_ANON,
          'Authorization': `Bearer ${this.SUPABASE_ANON}`
        }
      });
      if (!res.ok) {
        this._emitOffline('http_' + res.status);
        return null;
      }
      const records = await res.json();
      if (!Array.isArray(records) || records.length === 0) {
        this._emitOffline('empty_or_offline');
        return null;
      }

      // Handle deleted records list from cloud (union with local offline deletions)
      const delRecord = records.find(r => r.id === '_deleted_products');
      const localDeleted = this.getDeletedIds();
      const cloudDeleted = (delRecord && Array.isArray(delRecord.data)) ? delRecord.data.map(String) : [];
      const cloudDeletedSet = new Set(cloudDeleted);
      const combinedDeleted = Array.from(new Set([...localDeleted, ...cloudDeleted]));
      try {
        localStorage.setItem(this.DELETED_KEY, JSON.stringify(combinedDeleted));
      } catch(e) {}

      // Push back any local deletions missing from cloud
      if (localDeleted.some(id => !cloudDeletedSet.has(id))) {
        await fetch(`${this.SUPABASE_URL}/rest/v1/${this.TABLE_NAME}`, {
          method: 'POST',
          headers: {
            'apikey': this.SUPABASE_ANON,
            'Authorization': `Bearer ${this.SUPABASE_ANON}`,
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates'
          },
          body: JSON.stringify({
            id: '_deleted_products',
            data: combinedDeleted,
            updated_at: new Date().toISOString()
          })
        }).catch(() => {});
      }

      // Extract products from cloud and merge cleanly with timestamp precedence
      const cloudRows = records.filter(r => r && r.id && !String(r.id).startsWith('_') && r.data);
      if (cloudRows.length > 0) {
        const deletedNow = this.getDeletedIds();
        const localProducts = this.getAll();
        const mergedMap = new Map();
        const cloudIdSet = new Set();
        const toPushBack = [];

        localProducts.forEach(lp => {
          if (lp && lp.id && !deletedNow.includes(String(lp.id))) {
            mergedMap.set(String(lp.id), lp);
          }
        });

        cloudRows.forEach(row => {
          const cp = row.data;
          if (!cp || !cp.id || deletedNow.includes(String(cp.id))) return;
          const key = String(cp.id);
          cloudIdSet.add(key);
          const localP = mergedMap.get(key);
          if (!localP) {
            mergedMap.set(key, cp);
          } else {
            const ct = cp.updatedAt ? Date.parse(cp.updatedAt) : (row.updated_at ? Date.parse(row.updated_at) : 0);
            const lt = localP.updatedAt ? Date.parse(localP.updatedAt) : 0;
            const ctValid = !isNaN(ct) && ct > 0;
            const ltValid = !isNaN(lt) && lt > 0;
            if (ltValid && (!ctValid || lt > ct)) {
              // Preserve strictly newer local offline edits and push back to Supabase
              toPushBack.push(localP);
            } else if ((ctValid && (!ltValid || ct > lt)) || (!ltValid && !ctValid && !localP._customized && cp._customized)) {
              mergedMap.set(key, cp);
            }
          }
        });

        // Push back any locally created products missing from cloud
        localProducts.forEach(lp => {
          if (lp && lp.id && !deletedNow.includes(String(lp.id)) && !cloudIdSet.has(String(lp.id))) {
            toPushBack.push(lp);
          }
        });

        const mergedList = Array.from(mergedMap.values());
        this.save(mergedList);
        for (const pushProd of toPushBack) {
          this.syncToCloud(pushProd);
        }
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('abp_cloud_sync_success', { detail: { count: mergedList.length } }));
        }
        console.log(`[CloudSync] Synchronisé (fusion): ${cloudRows.length} cloud / ${mergedList.length} total.`);
        return mergedList;
      }
      return null;
    } catch(err) {
      console.warn('[CloudSync] Mode hors-ligne (données locales conservées):', err.message || err);
      this._emitOffline(err.message || 'network_error');
      return null;
    } finally {
      this._syncInProgress = false;
    }
  },

  // Save/upsert a single product to Supabase cloud (queues offline if disconnected)
  syncToCloud: async function(product) {
    if (!product || !product.id) return false;
    if (typeof fetch === 'undefined') {
      this._queueOutboxUpsert(product.id);
      return false;
    }
    try {
      const payloadProduct = { ...product };
      if (typeof ABPStorage !== 'undefined' && typeof ABPStorage.getImage === 'function') {
        if (payloadProduct.image && String(payloadProduct.image).startsWith('idb:')) {
          const cached = ABPStorage.getImage(payloadProduct.image.replace('idb:', ''));
          if (cached) payloadProduct.image = cached;
        }
        if (Array.isArray(payloadProduct.images)) {
          payloadProduct.images = payloadProduct.images.map((im, i) => {
            if (im && String(im).startsWith('idb:')) {
              const cachedG = ABPStorage.getImage(im.replace('idb:', ''));
              if (cachedG) return cachedG;
            }
            return im;
          });
        }
      }

      const url = `${this.SUPABASE_URL}/rest/v1/${this.TABLE_NAME}`;
      const payload = {
        id: String(payloadProduct.id),
        data: payloadProduct,
        updated_at: new Date().toISOString()
      };
      const payloadJson = JSON.stringify(payload);
      const res = await fetch(url, {
        method: 'POST',
        keepalive: payloadJson.length < 58000,
        headers: {
          'apikey': this.SUPABASE_ANON,
          'Authorization': `Bearer ${this.SUPABASE_ANON}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: payloadJson
      });
      if (!res.ok) {
        this._queueOutboxUpsert(product.id);
        this._emitOffline('http_' + res.status);
        return false;
      }
      this._clearOutboxUpsert(product.id);
      return true;
    } catch(err) {
      console.warn('[CloudSync] Sauvegarde locale uniquement (Supabase déconnecté):', product.id);
      this._queueOutboxUpsert(product.id);
      this._emitOffline(err.message || 'network_error');
      return false;
    }
  },

  // Delete a product from Supabase cloud (queues offline if disconnected)
  deleteFromCloud: async function(id) {
    if (!id) return false;
    if (typeof fetch === 'undefined') {
      this._queueOutboxDelete(id);
      return false;
    }
    try {
      const url = `${this.SUPABASE_URL}/rest/v1/${this.TABLE_NAME}?id=eq.${encodeURIComponent(String(id))}`;
      const resDel = await fetch(url, {
        method: 'DELETE',
        headers: {
          'apikey': this.SUPABASE_ANON,
          'Authorization': `Bearer ${this.SUPABASE_ANON}`
        }
      });

      const deletedIds = this.getDeletedIds();
      const delUrl = `${this.SUPABASE_URL}/rest/v1/${this.TABLE_NAME}`;
      const resMeta = await fetch(delUrl, {
        method: 'POST',
        headers: {
          'apikey': this.SUPABASE_ANON,
          'Authorization': `Bearer ${this.SUPABASE_ANON}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify({
          id: '_deleted_products',
          data: deletedIds,
          updated_at: new Date().toISOString()
        })
      });

      if (!resDel.ok || !resMeta.ok) {
        this._queueOutboxDelete(id);
        this._emitOffline('http_delete_error');
        return false;
      }
      this._clearOutboxDelete(id);
      return true;
    } catch(err) {
      console.warn('[CloudSync] Suppression enregistrée localement (Supabase déconnecté):', id);
      this._queueOutboxDelete(id);
      this._emitOffline(err.message || 'network_error');
      return false;
    }
  },

  // Push all local products to Supabase cloud
  pushAllToCloud: async function() {
    const products = this.getAll();
    if (!Array.isArray(products) || typeof fetch === 'undefined') return { success: false, error: 'Aucun produit' };
    try {
      const rows = products.map(p => {
        const cleanP = { ...p };
        if (cleanP.image && String(cleanP.image).startsWith('idb:') && typeof ABPStorage !== 'undefined' && ABPStorage.getImage) {
          const cached = ABPStorage.getImage(cleanP.image.replace('idb:', ''));
          if (cached) cleanP.image = cached;
        }
        return {
          id: String(cleanP.id),
          data: cleanP,
          updated_at: new Date().toISOString()
        };
      });

      const deletedIds = this.getDeletedIds();
      rows.push({
        id: '_deleted_products',
        data: deletedIds,
        updated_at: new Date().toISOString()
      });

      const url = `${this.SUPABASE_URL}/rest/v1/${this.TABLE_NAME}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'apikey': this.SUPABASE_ANON,
          'Authorization': `Bearer ${this.SUPABASE_ANON}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify(rows)
      });
      if (!res.ok) {
        const text = await res.text();
        this._saveOutbox({ upsertIds: products.map(p => String(p.id)), deletedIds });
        this._emitOffline('http_' + res.status);
        return { success: false, offline: res.status === 503, error: text, status: res.status };
      }
      this._saveOutbox({ upsertIds: [], deletedIds: [] });
      return { success: true, count: products.length };
    } catch(err) {
      this._saveOutbox({ upsertIds: products.map(p => String(p.id)), deletedIds: this.getDeletedIds() });
      this._emitOffline(err.message || 'network_error');
      return { success: false, offline: true, error: err.message };
    }
  },

  getDeletedIds: function() {
    try {
      const stored = localStorage.getItem(this.DELETED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed.map(String);
      }
    } catch(e) {}
    return [...DEFAULT_DELETED_PRODUCTS];
  },

  getAll: function() {
    this._ensureSnapshotApplied();
    try {
      const deletedIds = this.getDeletedIds();
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const activeDefaults = DEFAULT_PRODUCTS.filter(defP =>
            !deletedIds.includes(String(defP.id))
          );
          const merged = activeDefaults.map(defP => {
            const saved = parsed.find(s => s.id === defP.id || String(s.id) === String(defP.id));
            if (!saved) return { ...defP };
            return {
              ...defP,
              ...saved,
              image: saved.image || defP.image,
              images: (Array.isArray(saved.images) && saved.images.length > 0) ? saved.images : defP.images
            };
          });

          // Keep any newly created user products not present in DEFAULT_PRODUCTS and not deleted
          const customUserProducts = parsed.filter(p =>
            p && p.id &&
            !deletedIds.includes(String(p.id)) &&
            !DEFAULT_PRODUCTS.some(d => d.id === p.id || String(d.id) === String(p.id))
          );
          const finalList = [...merged, ...customUserProducts];

          // Re-hydrate images & gallery from IndexedDB cache; never leak raw idb: URLs before IDB is ready
          finalList.forEach(p => {
            const defMatch = DEFAULT_PRODUCTS.find(d => d.id === p.id || String(d.id) === String(p.id));
            const safeFallback = (p.fallbackImage && !String(p.fallbackImage).startsWith('idb:'))
              ? p.fallbackImage
              : (defMatch && defMatch.image && !String(defMatch.image).startsWith('idb:') ? defMatch.image : 'assets/images/products/1.png');

            if (typeof ABPStorage !== 'undefined' && ABPStorage.cache) {
              if (p.image && String(p.image).startsWith('idb:')) {
                const cached = ABPStorage.getImage(p.image.replace('idb:', ''));
                p.image = cached || safeFallback;
              } else {
                const cached = ABPStorage.getImage('prod_img_' + p.id);
                if (cached) p.image = cached;
              }

              if (Array.isArray(p.images)) {
                p.images = p.images.map((img, i) => {
                  if (img && String(img).startsWith('idb:')) {
                    const cached = ABPStorage.getImage(img.replace('idb:', ''));
                    return cached || safeFallback;
                  } else if (typeof ABPStorage !== 'undefined' && ABPStorage.getImage) {
                    const cached = ABPStorage.getImage('prod_img_' + p.id + '_' + i);
                    return cached || img;
                  }
                  return img;
                });
              }
            } else {
              if (p.image && String(p.image).startsWith('idb:')) {
                p.image = safeFallback;
              }
              if (Array.isArray(p.images)) {
                p.images = p.images.map(img => (img && String(img).startsWith('idb:')) ? safeFallback : img);
              }
            }
          });

          try {
            localStorage.setItem('abp_catalog_version', this.STORAGE_VERSION);
          } catch(e) {}
          return finalList;
        }
      }
    } catch(e) {
      console.warn('Could not read product storage, using defaults', e);
    }
    const deletedIds = this.getDeletedIds();
    const activeDefaults = DEFAULT_PRODUCTS.filter(defP => !deletedIds.includes(String(defP.id))).map(p => ({ ...p }));
    this.save(activeDefaults);
    try {
      localStorage.setItem('abp_catalog_version', this.STORAGE_VERSION);
    } catch(e) {}
    return activeDefaults;
  },

  getFeatured: function() {
    return this.getAll().filter(p => p.featured);
  },

  getByCategory: function(category) {
    if (!category || category === 'all') return this.getAll();
    return this.getAll().filter(p => p.category === category);
  },

  getById: function(id) {
    const p = this.getAll().find(prod => prod.id === id || String(prod.id) === String(id));
    if (p) {
      if (typeof ABPStorage !== 'undefined') {
        const idbKey = (p.image && p.image.startsWith('idb:')) ? p.image.replace('idb:', '') : ('prod_img_' + p.id);
        const cached = ABPStorage.getImage(idbKey);
        if (cached) {
          p.image = cached;
        } else if (p.image && p.image.startsWith('idb:')) {
          p.image = p.fallbackImage || 'assets/images/products/1.png';
        }

        if (Array.isArray(p.images)) {
          p.images = p.images.map((img, i) => {
            if (img && img.startsWith('idb:')) {
              const cachedG = ABPStorage.getImage(img.replace('idb:', ''));
              return cachedG || img;
            } else {
              const cachedG = ABPStorage.getImage('prod_img_' + p.id + '_' + i);
              return cachedG || img;
            }
          });
        }
      } else if (p.image && p.image.startsWith('idb:')) {
        p.image = p.fallbackImage || 'assets/images/products/1.png';
      }
    }
    return p;
  },

  save: function(products) {
    try {
      if (typeof ABPStorage !== 'undefined') {
        const slim = products.map(p => {
          let updatedImage = p.image;
          if (p.image && p.image.startsWith('data:')) {
            ABPStorage.setImage('prod_img_' + p.id, p.image);
            updatedImage = 'idb:prod_img_' + p.id;
          }

          let updatedImages = p.images;
          if (Array.isArray(p.images)) {
            updatedImages = p.images.map((img, i) => {
              if (img && img.startsWith('data:')) {
                const k = 'prod_img_' + p.id + '_' + i;
                ABPStorage.setImage(k, img);
                return 'idb:' + k;
              }
              return img;
            });
          }

          return Object.assign({}, p, {
            image: updatedImage,
            images: updatedImages
          });
        });
        ABPStorage.safeSetItem(this.STORAGE_KEY, JSON.stringify(slim));
      } else {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(products));
      }

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('abp_products_updated', { detail: products }));
      }
    } catch(e) {
      console.error('Failed to save products', e);
    }
  },

  _touchMerchantTimestamp: function(product, nowIso) {
    if (!product || typeof AdminStore === 'undefined' || typeof AdminStore.touchMerchantUpdatedAt !== 'function') return;
    try {
      const targetRef = product.merchantId || product.merchant || product.brand;
      if (targetRef) {
        AdminStore.touchMerchantUpdatedAt(targetRef, nowIso || new Date().toISOString());
      }
    } catch(e) {}
  },

  add: function(product) {
    const nowIso = new Date().toISOString();
    if (!product.id) {
      product.id = 'prod-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5);
    }
    product.createdAt = product.createdAt || nowIso;
    product.updatedAt = product.updatedAt || nowIso;
    product._customized = true;

    try {
      const deleted = this.getDeletedIds().filter(d => d !== String(product.id));
      localStorage.setItem(this.DELETED_KEY, JSON.stringify(deleted));
    } catch(e) {}

    const products = this.getAll();
    if (product.image && product.image.startsWith('data:') && typeof ABPStorage !== 'undefined') {
      ABPStorage.setImage('prod_img_' + product.id, product.image);
    }
    if (Array.isArray(product.images) && typeof ABPStorage !== 'undefined') {
      product.images.forEach((img, i) => {
        if (img && img.startsWith('data:')) {
          ABPStorage.setImage('prod_img_' + product.id + '_' + i, img);
        }
      });
    }
    products.unshift(product);
    this.save(products);
    this._touchMerchantTimestamp(product, nowIso);
    this.syncToCloud(product);
    return product;
  },

  update: function(id, data) {
    const nowIso = new Date().toISOString();
    const products = this.getAll();
    const idx = products.findIndex(p => p.id === id || String(p.id) === String(id));
    if (idx !== -1) {
      if (data.image && data.image.startsWith('data:') && typeof ABPStorage !== 'undefined') {
        ABPStorage.setImage('prod_img_' + id, data.image);
      }
      if (Array.isArray(data.images) && typeof ABPStorage !== 'undefined') {
        data.images.forEach((img, i) => {
          if (img && img.startsWith('data:')) {
            ABPStorage.setImage('prod_img_' + id + '_' + i, img);
          }
        });
      }
      products[idx] = { ...products[idx], ...data, _customized: true, updatedAt: data.updatedAt || nowIso };
      this.save(products);
      this._touchMerchantTimestamp(products[idx], products[idx].updatedAt);
      this.syncToCloud(products[idx]);
      return products[idx];
    }
    return null;
  },

  remove: function(id) {
    const strId = String(id);
    const allBefore = this.getAll();
    const removedProd = allBefore.find(p => p.id === id || String(p.id) === strId);

    try {
      const deleted = this.getDeletedIds();
      if (!deleted.includes(strId)) {
        deleted.push(strId);
        localStorage.setItem(this.DELETED_KEY, JSON.stringify(deleted));
      }
    } catch(e) {
      console.warn('Could not persist deleted product ID', e);
    }

    const products = allBefore.filter(p => p.id !== id && String(p.id) !== strId);
    this.save(products);
    if (removedProd) {
      this._touchMerchantTimestamp(removedProd, new Date().toISOString());
    }
    this.deleteFromCloud(id);
    return products;
  },

  formatPrice: function(amount) {
    return new Intl.NumberFormat('fr-FR').format(amount) + ' XOF';
  },

  search: function(query) {
    const q = (query || '').toLowerCase().trim();
    if (!q) return this.getAll();
    return this.getAll().filter(p =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.brand || '').toLowerCase().includes(q) ||
      (p.vertus || '').toLowerCase().includes(q) ||
      (p.composition || '').toLowerCase().includes(q) ||
      (p.categoryName || '').toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q)
    );
  },

  resetDefaults: function() {
    try {
      localStorage.setItem(this.DELETED_KEY, JSON.stringify(DEFAULT_DELETED_PRODUCTS));
      localStorage.setItem(this.SNAPSHOT_APPLIED_KEY, this.SNAPSHOT_VERSION);
    } catch(e) {}
    const active = DEFAULT_PRODUCTS.filter(p => !DEFAULT_DELETED_PRODUCTS.includes(String(p.id))).map(p => ({ ...p }));
    this.save(active);
    this.pushAllToCloud();
    return active;
  }
};

// Export to window
if (typeof window !== 'undefined') {
  window.ProductStore = ProductStore;
  window.DEFAULT_PRODUCTS = DEFAULT_PRODUCTS;

  // Background Cloud Sync on page load & when connection recovers
  try {
    setTimeout(() => ProductStore.syncFromCloud(), 60);
    window.addEventListener('online', () => ProductStore.syncFromCloud());
  } catch(e) {}
}
