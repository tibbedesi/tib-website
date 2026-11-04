export interface Product {
  id: string;
  name: string;
  urduName: string;
  tagline: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  howToUse: string;
  price: number;
  originalPrice: number;
  image: string;
  cardBg: string;
  accentColor: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
}

export const products: Product[] = [
  {
    id: "jigar-gold",
    name: "Jigar Gold",
    urduName: "جگر گولڈ",
    tagline: "Liver Detox & Digestive Wellness",
    description:
      "A powerful Ayurvedic liver support formula made with Kutki, Bhumiamalaki and pure Haldi. Cleanses the liver, improves digestion, and restores natural energy from within.",
    benefits: [
      "Deep liver cleansing & detox",
      "Improves digestion & reduces bloating",
      "Boosts natural energy levels",
      "Supports healthy bile production",
      "Protects liver from daily toxins",
    ],
    ingredients: ["Kutki", "Bhumiamalaki", "Pure Haldi (Turmeric)", "Punarnava", "Makoy"],
    howToUse: "Take 2 drops in warm water every morning on an empty stomach. Continue for 30 days for best results.",
    price: 999,
    originalPrice: 1499,
    image: "/images/jigar_gold.jpg",
    cardBg: "#E8F5E9",
    accentColor: "#2E7D32",
    category: "Liver & Gut",
    rating: 4.9,
    reviewCount: 384,
  },
  {
    id: "mard-e-kamil",
    name: "Mard e Kamil",
    urduName: "مرد کامل",
    tagline: "Men's Vitality & Sexual Wellness",
    description:
      "A royal Ayurvedic formula trusted for generations. Ashwagandha, pure Shilajit and Safed Musli work together to restore mardana taqat, boost stamina, and bring back real confidence.",
    benefits: [
      "Long-lasting strength & stamina",
      "Improves hardness & performance",
      "Reduces stress & mental fatigue",
      "Boosts testosterone naturally",
      "Improves overall vitality & mood",
    ],
    ingredients: ["Ashwagandha Root Extract", "Pure Himalayan Shilajit", "Safed Musli", "Kesar (Saffron)", "Akarkara"],
    howToUse: "Take 2 capsules with warm milk at bedtime. Use consistently for 60 days for best results.",
    price: 1599,
    originalPrice: 2299,
    image: "/images/mard_e_kamil.jpg",
    cardBg: "#FFF3E0",
    accentColor: "#E65100",
    category: "Men's Health",
    rating: 4.95,
    reviewCount: 512,
  },
  {
    id: "madhumehari",
    name: "Madhumehari",
    urduName: "مدھومیہاری",
    tagline: "Blood Sugar Support Formula",
    description:
      "An authentic Ayurvedic blend to naturally support healthy blood sugar levels. Karela, Methi and Jamun seed powder work synergistically for balanced glucose management.",
    benefits: [
      "Supports healthy blood sugar levels",
      "Reduces sugar cravings naturally",
      "Improves insulin sensitivity",
      "Supports weight management",
      "Boosts energy without sugar spikes",
    ],
    ingredients: ["Karela (Bitter Gourd) Extract", "Methi Dana (Fenugreek)", "Jamun Seed Powder", "Gudmar", "Vijaysar"],
    howToUse: "Take 1 capsule twice daily before meals with water. Complement with a balanced diet.",
    price: 1199,
    originalPrice: 1799,
    image: "/images/madhumehari.jpg",
    cardBg: "#E3F2FD",
    accentColor: "#1565C0",
    category: "Blood Sugar",
    rating: 4.85,
    reviewCount: 290,
  },
  {
    id: "nari-amrit",
    name: "Nari Amrit",
    urduName: "ناری امرت",
    tagline: "Women's Hormonal & Reproductive Health",
    description:
      "Complete Ayurvedic tonic formulated for women. Enriched with Shatavari, Ashoka and Lodhra to regulate cycles, relieve cramps, and support hormonal balance.",
    benefits: [
      "Balances hormonal fluctuations",
      "Regulates menstrual cycles",
      "Relieves cramps & PMS discomfort",
      "Nourishes skin & hair health",
      "Enhances stamina & daily vitality",
    ],
    ingredients: ["Shatavari", "Ashoka Bark", "Lodhra", "Dashamool", "Ghritkumari (Aloe Vera)"],
    howToUse: "Take 2 teaspoons (10ml) twice daily with equal quantity of water after meals.",
    price: 899,
    originalPrice: 1299,
    image: "/images/nari_amrit.jpg",
    cardBg: "#FCE4EC",
    accentColor: "#C2185B",
    category: "Women's Health",
    rating: 4.9,
    reviewCount: 198,
  },
  {
    id: "shahi-josh",
    name: "Shahi Josh",
    urduName: "شاہی جوش",
    tagline: "Royal Stamina & Energy Booster",
    description:
      "A legendary Mughlai herbal formula infused with Gold Bhasma, Salab Misri, and Kesar for supreme physical vigor, endurance, and performance.",
    benefits: [
      "Extreme physical stamina & endurance",
      "Rapid recovery from fatigue",
      "Enhanced vigor and drive",
      "Supports muscle tone & strength",
      "Pure herbal formulation",
    ],
    ingredients: ["Swarna Bhasma (Gold Bhasma)", "Salab Misri", "Kesar (Pure Saffron)", "Gokshura", "Kaunch Beej"],
    howToUse: "Take 1 capsule every night with sweetened warm milk.",
    price: 1899,
    originalPrice: 2799,
    image: "/images/shahi_josh.jpg",
    cardBg: "#FFF8E1",
    accentColor: "#F57F17",
    category: "Men's Health",
    rating: 4.98,
    reviewCount: 340,
  },
  {
    id: "ojas-churna",
    name: "Ojas Churna",
    urduName: "اوجس چورن",
    tagline: "Immunity & Deep Rejuvenation",
    description:
      "A fine Rasayana powder crafted with Amla, Giloy, and Tulsi to build Ojas (vital life force), strengthen the immune system, and promote longevity.",
    benefits: [
      "Builds inner vitality (Ojas)",
      "Strengthens immunity against seasonal illnesses",
      "Promotes cellular longevity",
      "Aids digestion and nutrient absorption",
      "Reduces oxidative stress",
    ],
    ingredients: ["Amalaki (Indian Gooseberry)", "Guduchi (Giloy)", "Tulsi Extract", "Yashtimadhu (Licorice)", "Pippali"],
    howToUse: "Take 1 teaspoon (3g) with warm water or honey twice daily.",
    price: 699,
    originalPrice: 999,
    image: "/images/ojas_churna.jpg",
    cardBg: "#E0F2F1",
    accentColor: "#00796B",
    category: "Immunity & Detox",
    rating: 4.88,
    reviewCount: 175,
  },
  {
    id: "mardana-taqat",
    name: "Mardana Taqat Prash",
    urduName: "مردانہ طاقت",
    tagline: "Traditional Herbal Vitality Paste",
    description:
      "Time-tested Unani and Ayurvedic prash enriched with dried fruits, herbs, and natural extracts for holistic male vitality and sustained power.",
    benefits: [
      "Traditional Unani herbal power formula",
      "Improves blood circulation and nerve strength",
      "Enhances stamina and vigor",
      "Combats weakness and lethargy",
      "Natural aphrodisiac blend",
    ],
    ingredients: ["Pure Shilajit", "Majeeth", "Maghz Badam (Almond Extract)", "Maghz Akhrot (Walnut Extract)", "Zafran"],
    howToUse: "Take 1 spoonful (5g) every night with 250ml warm milk.",
    price: 1499,
    originalPrice: 2199,
    image: "/images/mardana_taqat.jpg",
    cardBg: "#FBE9E7",
    accentColor: "#D84315",
    category: "Men's Health",
    rating: 4.92,
    reviewCount: 220,
  },
];
