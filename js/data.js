/**
 * BLACK INK TATTOO - Central Data File
 * Defines studio data, gallery items, products, and configurations.
 */

const CONFIG = {
  whatsappNumber: "905321234567", // Easily changeable WhatsApp number
  studioName: "BLACK INK TATTOO",
  currency: "₺",
  shippingFee: 50,
  freeShippingThreshold: 1000
};

// Tattoo Portfolio Items
const TATTOOS = [
  {
    id: 1,
    title: "Shadow Dragon Sleeve",
    style: "blackwork",
    styleName: "Blackwork",
    image: "https://images.pexels.com/photos/11364054/pexels-photo-11364054.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Yoğun siyah gölgelendirme ve keskin anatomik çizgilerle tasarlanmış tam kol kurgusu.",
    artist: "Viktor Vane",
    placement: "Sol Kol (Sleeve)",
    timeTaken: "18 Saat (3 Oturum)"
  },
  {
    id: 2,
    title: "Gothique Hyper-Portrait",
    style: "realism",
    styleName: "Realism",
    image: "https://images.pexels.com/photos/36607084/pexels-photo-36607084.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Fotogerçekçi detaylar, derin kontrastlar ve dinamik ışık-gölge oyunları.",
    artist: "Eleni Vance",
    placement: "Ön Kol",
    timeTaken: "8 Saat"
  },
  {
    id: 3,
    title: "Minimal Geometric Moon",
    style: "minimal",
    styleName: "Minimal",
    image: "https://images.pexels.com/photos/28991660/pexels-photo-28991660.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Hassas milimetrik ölçülerle hazırlanmış, zarif ve çağdaş sembolik hatlar.",
    artist: "Kaan Arkan",
    placement: "Bilek İç Alan",
    timeTaken: "2 Saat"
  },
  {
    id: 4,
    title: "Micro Fine Line Compass",
    style: "fine-line",
    styleName: "Fine Line",
    image: "https://images.pexels.com/photos/20531533/pexels-photo-20531533.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Tek iğne (single needle) tekniği ile çizilmiş ultra ince pusula motifi.",
    artist: "Eleni Vance",
    placement: "Kaburga Üstü",
    timeTaken: "3.5 Saat"
  },
  {
    id: 5,
    title: "Traditional Panther Soul",
    style: "traditional",
    styleName: "Traditional",
    image: "https://images.pexels.com/photos/20519298/pexels-photo-20519298.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Klasik Amerikan dövme geleneğine saygı duruşu; kalın siyah hatlar ve ikonik duruş.",
    artist: "Viktor Vane",
    placement: "Göğüs Bölgesi",
    timeTaken: "6 Saat"
  },
  {
    id: 6,
    title: "Irezumi Samurai Mask",
    style: "japanese",
    styleName: "Japanese",
    image: "https://images.pexels.com/photos/29251831/pexels-photo-29251831.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Geleneksel Japon Irezumi stilinde Hannya maskesi ve dalga motifleri bileşimi.",
    artist: "Kaan Arkan",
    placement: "Omuz & Üst Kol",
    timeTaken: "12 Saat (2 Oturum)"
  },
  {
    id: 7,
    title: "Dark Ornamental Backpiece",
    style: "blackwork",
    styleName: "Blackwork",
    image: "https://images.pexels.com/photos/29211944/pexels-photo-29211944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Sırt anatomisine tam oturan simetrik ornamenta ve yoğun siyah dokular.",
    artist: "Viktor Vane",
    placement: "Tam Sırt",
    timeTaken: "24 Saat (4 Oturum)"
  },
  {
    id: 8,
    title: "Chiaroscuro Skull & Rose",
    style: "realism",
    styleName: "Realism",
    image: "https://images.pexels.com/photos/20531514/pexels-photo-20531514.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Karanlık tonlar ve kadifemsi dokunuşlarla işlenmiş memento mori temalı çalışma.",
    artist: "Eleni Vance",
    placement: "Üst Bacak",
    timeTaken: "9 Saat"
  },
  {
    id: 9,
    title: "Botanical Fine Line Rose",
    style: "fine-line",
    styleName: "Fine Line",
    image: "https://images.pexels.com/photos/28991536/pexels-photo-28991536.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Doğal floranın en narin halini ten üzerine yansıtan mikroskobik hatlar.",
    artist: "Eleni Vance",
    placement: "Köprücük Kemiği",
    timeTaken: "3 Saat"
  }
];

// E-Commerce Merchandise Products
const PRODUCTS = [
  {
    id: 1,
    name: "Black Ink Obsidian Heavyweight Oversized Hoodie",
    category: "apparel",
    categoryName: "Giyim",
    price: 1490,
    oldPrice: 1890,
    discount: "%21 İndirim",
    image: "https://images.pexels.com/photos/14241847/pexels-photo-14241847.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gallery: [
      "https://images.pexels.com/photos/14241847/pexels-photo-14241847.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/8272914/pexels-photo-8272914.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/1735559/pexels-photo-1735559.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    description: "Black Ink Studio özel serisi. 450 GSM pamuklu kumaş, sırtta kabartmalı tipografik nakış baskı, premium kapüşon ve dökümlü oversize kesim.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Mat Siyah", code: "#121212" },
      { name: "Kömür Grisi", code: "#2a2a2a" }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 2,
    name: "Signature Dark Craft Premium T-Shirt",
    category: "apparel",
    categoryName: "Giyim",
    price: 690,
    oldPrice: 850,
    discount: "%18 İndirim",
    image: "https://images.pexels.com/photos/34499379/pexels-photo-34499379.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gallery: [
      "https://images.pexels.com/photos/34499379/pexels-photo-34499379.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/33919350/pexels-photo-33919350.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    description: "%100 Penye süprem kumaş. Göğüste minimalist 'BLACK INK' monogramı, nefes alabilir yüksek kalite serigrafi baskı.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Siyah", code: "#111111" },
      { name: "Koyu Taş", code: "#333333" }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 3,
    name: "Black Ink Botanical Aftercare Healing Balm (100ml)",
    category: "care",
    categoryName: "Bakım",
    price: 390,
    oldPrice: 480,
    discount: "%19 İndirim",
    image: "https://images.pexels.com/photos/6311840/pexels-photo-6311840.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gallery: [
      "https://images.pexels.com/photos/6311840/pexels-photo-6311840.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/13196750/pexels-photo-13196750.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    description: "%100 Doğal vegan içerik. Karite yağı, aynısefa özü ve E vitamini katkılı dövme bakım merhemi. Rengi korur ve hızlı iyileşme sağlar.",
    sizes: ["100ml"],
    colors: [
      { name: "Standart", code: "#d4af37" }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 4,
    name: "Monochrome Studio Snapback Cap",
    category: "accessories",
    categoryName: "Aksesuar",
    price: 450,
    oldPrice: 550,
    discount: "%18 İndirim",
    image: "https://images.pexels.com/photos/28466759/pexels-photo-28466759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gallery: [
      "https://images.pexels.com/photos/28466759/pexels-photo-28466759.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    description: "Ayarlanabilir snapback klips, ön panelde kabartmalı 3D nakış logo. Güneş işığına dayanıklı özel sert doku.",
    sizes: ["Standart"],
    colors: [
      { name: "Mat Siyah", code: "#111111" }
    ],
    isFeatured: false,
    inStock: true
  },
  {
    id: 5,
    name: "Limited Edition Fine Art Print (Poster A2)",
    category: "art",
    categoryName: "Sanat & Poster",
    price: 520,
    oldPrice: 650,
    discount: "%20 İndirim",
    image: "https://images.pexels.com/photos/29211944/pexels-photo-29211944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gallery: [
      "https://images.pexels.com/photos/29211944/pexels-photo-29211944.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    description: "Numaralandırılmış 100 baskılık sınırlı edisyon. 300gr Hahnemühle müze kalitesinde mat pamuklu kağıt üzerine pigment baskı.",
    sizes: ["A2 (42x59cm)"],
    colors: [
      { name: "Siyah-Beyaz", code: "#222222" }
    ],
    isFeatured: true,
    inStock: true
  },
  {
    id: 6,
    name: "Studio Waterproof Flash Sticker Set (12 Parça)",
    category: "accessories",
    categoryName: "Aksesuar",
    price: 190,
    oldPrice: 250,
    discount: "%24 İndirim",
    image: "https://images.pexels.com/photos/8128071/pexels-photo-8128071.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    gallery: [
      "https://images.pexels.com/photos/8128071/pexels-photo-8128071.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    description: "Suya, matlaşmaya ve çizilmeye dayanıklı vinil sticker seti. Laptop, kask, kupa ve araç için idealdir.",
    sizes: ["Set"],
    colors: [
      { name: "Karışık Stiller", code: "#111111" }
    ],
    isFeatured: false,
    inStock: true
  }
];
