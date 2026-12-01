export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  nameCn: string;
  category: "sweets" | "tea-sets" | "tea" | "gifts";
  price: number;
  originalPrice?: number;
  currency: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  weight?: string;
  origin?: string;
  badge?: string;
}

export const imagePaths = {
  hero: "/manus-storage/public/souk-hero-v2_505b9f7d.jpg",
  baklava: "/manus-storage/public/baklava-v2_9b64dc98.jpg",
  teaware: "/manus-storage/public/teaware-v2_f0c24c8c.jpg",
  maamoul: "/manus-storage/public/maamoul-v2_8d4d749d.jpg",
  giftbox: "/manus-storage/public/giftbox-v2_fe2f8b35.jpg",
};

export const categories = [
  { id: "all", nameAr: "الكل", nameEn: "All", nameCn: "全部" },
  { id: "sweets", nameAr: "حلويات شرقية", nameEn: "Sweets", nameCn: "东方甜品" },
  { id: "tea-sets", nameAr: "أواني الشاي", nameEn: "Tea Ware", nameCn: "茶器" },
  { id: "tea", nameAr: "شاي وبهارات", nameEn: "Tea & Spices", nameCn: "茶与香料" },
  { id: "gifts", nameAr: "هدايا الضيافة", nameEn: "Gifting", nameCn: "礼赠" },
] as const;

export const products: Product[] = [
  {
    id: "pistachio-baklava",
    nameAr: "بقلاوة الفستق الحلبي",
    nameEn: "Aleppo Pistachio Baklava",
    nameCn: "阿勒颇开心果巴克拉瓦",
    category: "sweets",
    price: 148,
    originalPrice: 175,
    currency: "AED",
    descriptionAr: "طبقات رقيقة ومقرمشة من عجين الفيلو، محشوة بفستق حلبي فاخر ومُعطّرة بشراب العسل والورد.",
    descriptionEn: "Delicate layers of phyllo pastry filled with premium Aleppo pistachios, finished with honey and rose syrup.",
    image: imagePaths.baklava,
    rating: 4.9,
    reviews: 128,
    inStock: true,
    weight: "500 غ",
    origin: "حلب",
    badge: "الأكثر طلباً",
  },
  {
    id: "date-maamoul",
    nameAr: "معمول تمر فاخر",
    nameEn: "Medjool Date Maamoul",
    nameCn: "玛德胡尔椰枣玛莫尔",
    category: "sweets",
    price: 96,
    currency: "AED",
    descriptionAr: "بسكويت معمول طري محشو بعجينة تمر المجهول، مطبوع بقوالب خشبية تقليدية من بلاد الشام.",
    descriptionEn: "Tender maamoul cookies filled with Medjool date paste and pressed in traditional Levantine wooden molds.",
    image: imagePaths.maamoul,
    rating: 4.8,
    reviews: 94,
    inStock: true,
    weight: "350 غ",
    origin: "بلاد الشام",
    badge: "وصفة عائلية",
  },
  {
    id: "brass-dallah-set",
    nameAr: "طقم الدلة النحاسية",
    nameEn: "Brass Dallah Tea Set",
    nameCn: "黄铜阿拉伯咖啡壶茶具套装",
    category: "tea-sets",
    price: 420,
    originalPrice: 490,
    currency: "AED",
    descriptionAr: "دلة نحاسية مصقولة مع ستة أكواب شاي زجاجية وصينية من خشب الجوز. نقش هندسي مستوحى من أبواب الخليج القديمة.",
    descriptionEn: "A polished brass dallah with six tea glasses and a walnut serving tray, engraved with Gulf-inspired geometry.",
    image: imagePaths.teaware,
    rating: 4.9,
    reviews: 61,
    inStock: true,
    origin: "الإمارات",
    badge: "قطعة مميزة",
  },
  {
    id: "rose-cardamom-tea",
    nameAr: "شاي الورد والهيل",
    nameEn: "Rose & Cardamom Tea",
    nameCn: "玫瑰豆蔻香料茶",
    category: "tea",
    price: 78,
    currency: "AED",
    descriptionAr: "مزيج عطري من الشاي الأسود، الهيل الأخضر، بتلات الورد والزعفران. صُمم لجلسة شاي هادئة بعد الغروب.",
    descriptionEn: "A fragrant blend of black tea, green cardamom, rose petals and saffron, made for slow evening gatherings.",
    image: imagePaths.giftbox,
    rating: 4.7,
    reviews: 86,
    inStock: true,
    weight: "120 غ",
    origin: "الخليج",
    badge: "مزيج جديد",
  },
  {
    id: "hospitality-gift-box",
    nameAr: "صندوق الضيافة الخليجية",
    nameEn: "Gulf Hospitality Gift Box",
    nameCn: "海湾待客礼盒",
    category: "gifts",
    price: 265,
    currency: "AED",
    descriptionAr: "هدية متكاملة تضم معمول التمر، شوكولاتة الفستق، شاي الزعفران وملعقة نحاسية داخل صندوق أخضر فاخر.",
    descriptionEn: "A considered gift with date maamoul, pistachio sweets, saffron tea and a brass spoon in an emerald box.",
    image: imagePaths.giftbox,
    rating: 4.9,
    reviews: 73,
    inStock: true,
    origin: "دبي",
    badge: "هدية مثالية",
  },
  {
    id: "mint-tea-service",
    nameAr: "خدمة شاي النعناع",
    nameEn: "Mint Tea Service",
    nameCn: "薄荷茶待客套装",
    category: "tea-sets",
    price: 320,
    currency: "AED",
    descriptionAr: "خدمة شاي أنيقة من إبريق مزخرف وأربعة أكواب ذات حافة ذهبية، لتقديم الشاي بالنعناع بأسلوب مغاربي.",
    descriptionEn: "A refined teapot and four gold-rimmed glasses for serving Moroccan-style mint tea with ease.",
    image: imagePaths.teaware,
    rating: 4.8,
    reviews: 48,
    inStock: true,
    origin: "مراكش",
  },
  {
    id: "saffron-delight",
    nameAr: "راحة الزعفران والفستق",
    nameEn: "Saffron Pistachio Delight",
    nameCn: "藏红花开心果软糖",
    category: "sweets",
    price: 112,
    currency: "AED",
    descriptionAr: "مكعبات طرية بنكهة الزعفران وماء الورد، مرشوشة بالفستق والمقدمة في علبة هدايا صغيرة.",
    descriptionEn: "Silky saffron and rosewater cubes finished with pistachio, packed in a petite gifting tin.",
    image: imagePaths.maamoul,
    rating: 4.6,
    reviews: 39,
    inStock: true,
    weight: "280 غ",
    origin: "إسطنبول",
  },
  {
    id: "saffron-date-pantry",
    nameAr: "مجموعة الزعفران والتمر",
    nameEn: "Saffron & Date Pantry Set",
    nameCn: "藏红花椰枣伴手礼",
    category: "gifts",
    price: 188,
    currency: "AED",
    descriptionAr: "علبة ضيافة يومية تجمع تمر الخلاص، خيوط الزعفران وشاي الهيل في ترتيب بسيط وأنيق.",
    descriptionEn: "A daily hosting set pairing Khalas dates, saffron threads and cardamom tea in a simple elegant arrangement.",
    image: imagePaths.giftbox,
    rating: 4.8,
    reviews: 52,
    inStock: true,
    origin: "الأحساء",
  },
];
