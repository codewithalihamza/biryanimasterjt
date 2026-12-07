export type MenuCategoryId =
  | "biryani-pulao"
  | "bbq"
  | "bbq-platters"
  | "karahi-handi"
  | "paratha-rolls"
  | "drinks"
  | "sides"
  | "desserts";

export type MenuItem = {
  id: string;
  name: string;
  nameUrdu?: string;
  description: string;
  category: MenuCategoryId;
  price?: number;
  priceMin?: number;
  priceMax?: number;
  image?: string;
  /** When true, cart uses priceMin or asks user to call for size. */
  hasVariants?: boolean;
};

export const menuCategories: {
  id: MenuCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: "biryani-pulao",
    label: "Biryani & Pulao",
    description: "Aromatic rice dishes — the heart of the menu.",
  },
  {
    id: "bbq",
    label: "BBQ",
    description: "Charcoal-grilled boti, tikka, and kabab.",
  },
  {
    id: "bbq-platters",
    label: "BBQ Platters",
    description: "Shareable grills for the table.",
  },
  {
    id: "karahi-handi",
    label: "Karahi & Handi",
    description: "Sizzling karahi and slow-cooked handi.",
  },
  {
    id: "paratha-rolls",
    label: "Paratha Rolls",
    description: "Loaded paratha rolls, ready to go.",
  },
  {
    id: "drinks",
    label: "Drinks",
    description: "Soft drinks and water.",
  },
  {
    id: "sides",
    label: "Sides",
    description: "Raita, salad, and essentials.",
  },
  {
    id: "desserts",
    label: "Desserts",
    description: "Traditional sweets (catering-scale portions on catalogue).",
  },
];

export const signatureDishIds = [
  "double-chicken-biryani",
  "tikka-biryani",
  "malai-boti-biryani",
  "double-chicken-pulao",
  "double-beef-pulao",
  "single-plain-biryani",
] as const;

export const menuItems: MenuItem[] = [
  // Biryani & Pulao — verified Johar Town prices (single / double portions)
  {
    id: "single-chicken-biryani",
    name: "Single Chicken Biryani",
    nameUrdu: "سنگل چکن بریانی",
    description: "Single portion chicken biryani with fragrant rice and house spicing.",
    category: "biryani-pulao",
    price: 320,
    image: "/images/chicken-biryani.jpg",
  },
  {
    id: "double-chicken-biryani",
    name: "Double Chicken Biryani",
    nameUrdu: "ڈبل چکن بریانی",
    description: "Double portion chicken biryani — generous serving for bigger appetite.",
    category: "biryani-pulao",
    price: 470,
    image: "/images/chicken-biryani.jpg",
  },
  {
    id: "single-plain-biryani",
    name: "Single Plain Biryani",
    nameUrdu: "سنگل بریانی سادہ",
    description: "Single portion plain biryani rice — pair with BBQ or sides.",
    category: "biryani-pulao",
    price: 200,
    image: "/images/plain-biryani.jpg",
  },
  {
    id: "double-plain-biryani",
    name: "Double Plain Biryani",
    nameUrdu: "ڈبل بریانی سادہ",
    description: "Double portion plain biryani rice.",
    category: "biryani-pulao",
    price: 300,
    image: "/images/plain-biryani.jpg",
  },
  {
    id: "single-chicken-pulao",
    name: "Single Chicken Pulao",
    nameUrdu: "سنگل چکن پلاؤ",
    description: "Single portion mild, aromatic chicken pulao.",
    category: "biryani-pulao",
    price: 320,
    image: "/images/chicken-pulao.jpg",
  },
  {
    id: "double-chicken-pulao",
    name: "Double Chicken Pulao",
    nameUrdu: "ڈبل چکن پلاؤ",
    description: "Double portion chicken pulao.",
    category: "biryani-pulao",
    price: 470,
    image: "/images/chicken-pulao.jpg",
  },
  {
    id: "single-plain-pulao",
    name: "Single Plain Pulao",
    nameUrdu: "سنگل پلاؤ سادہ",
    description: "Single portion plain pulao rice.",
    category: "biryani-pulao",
    price: 200,
    image: "/images/plain-pulao.jpg",
  },
  {
    id: "double-plain-pulao",
    name: "Double Plain Pulao",
    nameUrdu: "ڈبل پلاؤ سادہ",
    description: "Double portion plain pulao rice.",
    category: "biryani-pulao",
    price: 300,
    image: "/images/plain-pulao.jpg",
  },
  {
    id: "single-beef-pulao",
    name: "Single Beef Pulao",
    nameUrdu: "سنگل بیف پلاؤ",
    description: "Single portion hearty beef pulao.",
    category: "biryani-pulao",
    price: 330,
    image: "/images/beef-biryani.jpg",
  },
  {
    id: "double-beef-pulao",
    name: "Double Beef Pulao",
    nameUrdu: "ڈبل بیف پلاؤ",
    description: "Double portion beef pulao.",
    category: "biryani-pulao",
    price: 470,
    image: "/images/beef-biryani.jpg",
  },
  {
    id: "tikka-biryani",
    name: "Tikka Biryani",
    nameUrdu: "تکہ بریانی",
    description: "Smoky chicken tikka layered with seasoned biryani rice.",
    category: "biryani-pulao",
    price: 500,
    image: "/images/tikka-biryani.webp",
  },
  {
    id: "malai-boti-biryani",
    name: "Malai Boti Biryani",
    nameUrdu: "ملائی بوٹی بریانی",
    description: "Creamy malai boti served over fragrant biryani rice.",
    category: "biryani-pulao",
    price: 580,
    image: "/images/malai-boti.jpg",
  },
  // BBQ
  {
    id: "malai-boti",
    name: "Malai Boti",
    description: "Creamy, charcoal-kissed malai boti.",
    category: "bbq",
    priceMin: 440,
    priceMax: 880,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "kasturi-boti",
    name: "Kasturi Boti",
    description: "Fragrant kasturi marinade on tender chicken.",
    category: "bbq",
    priceMin: 500,
    priceMax: 1000,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "shish-taouq",
    name: "Shish Taouq",
    description: "Mediterranean-style grilled chicken cubes.",
    category: "bbq",
    priceMin: 470,
    priceMax: 940,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "spicy-boti",
    name: "Spicy Boti",
    description: "Heat-forward boti for spice lovers.",
    category: "bbq",
    priceMin: 400,
    priceMax: 800,
    hasVariants: true,
    image: "/images/bbq-platter.jpg",
  },
  {
    id: "chicken-bihari-boti",
    name: "Chicken Bihari Boti",
    description: "Classic Bihari boti with deep, smoky flavour.",
    category: "bbq",
    priceMin: 420,
    priceMax: 840,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "chicken-gola-kabab",
    name: "Chicken Gola Kabab",
    description: "Round, juicy gola kabab from the grill.",
    category: "bbq",
    priceMin: 450,
    priceMax: 900,
    hasVariants: true,
    image: "/images/seekh-kebab.jpg",
  },
  {
    id: "chicken-reshmi-kabab",
    name: "Chicken Reshmi Kabab",
    description: "Silky reshmi kabab with mild spice.",
    category: "bbq",
    priceMin: 450,
    priceMax: 900,
    hasVariants: true,
    image: "/images/seekh-kebab.jpg",
  },
  {
    id: "chicken-kabab",
    name: "Chicken Kabab",
    description: "House chicken kabab — grilled to order.",
    category: "bbq",
    priceMin: 400,
    priceMax: 800,
    hasVariants: true,
    image: "/images/seekh-kebab.jpg",
  },
  {
    id: "chicken-cheese-kabab",
    name: "Chicken Cheese Kabab",
    description: "Chicken kabab with melted cheese centre.",
    category: "bbq",
    priceMin: 440,
    priceMax: 810,
    hasVariants: true,
    image: "/images/seekh-kebab.jpg",
  },
  {
    id: "beef-kabab",
    name: "Beef Kabab",
    description: "Rich beef kabab with charcoal notes.",
    category: "bbq",
    priceMin: 440,
    priceMax: 880,
    hasVariants: true,
    image: "/images/seekh-kebab.jpg",
  },
  {
    id: "chicken-tikka-leg",
    name: "Chicken Tikka Leg",
    description: "Whole leg tikka — bold and smoky.",
    category: "bbq",
    price: 450,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  // BBQ Platters
  {
    id: "bbq-platter-4",
    name: "BBQ Platter (4 person)",
    description: "Mixed grill platter sized for four.",
    category: "bbq-platters",
    price: 3200,
    image: "/images/bbq-platter.jpg",
  },
  {
    id: "bbq-platter-6",
    name: "BBQ Platter (6 person)",
    description: "Generous mixed grill for six.",
    category: "bbq-platters",
    price: 4800,
    image: "/images/bbq-platter.jpg",
  },
  // Karahi & Handi
  {
    id: "chicken-karahi",
    name: "Chicken Karahi",
    description: "Tomato-forward karahi with fresh ginger and green chilli.",
    category: "karahi-handi",
    priceMin: 1100,
    priceMax: 2000,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "chicken-white-karahi",
    name: "Chicken White Karahi",
    description: "Creamy white karahi with subtle spice.",
    category: "karahi-handi",
    priceMin: 1150,
    priceMax: 2100,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "chicken-handi",
    name: "Chicken Handi",
    description: "Slow-simmered handi chicken — rich and comforting.",
    category: "karahi-handi",
    price: 1200,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "chicken-makhni-handi",
    name: "Chicken Makhni Handi",
    description: "Buttery makhni handi with balanced heat.",
    category: "karahi-handi",
    price: 1350,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  // Paratha Rolls
  {
    id: "chicken-chatni-roll",
    name: "Chicken Chatni Roll",
    description: "Chatni-packed chicken in a fresh paratha.",
    category: "paratha-rolls",
    price: 360,
    image: "/images/paratha-roll.jpg",
  },
  {
    id: "chicken-garlic-roll",
    name: "Chicken Garlic Roll",
    description: "Garlic-forward roll with grilled chicken.",
    category: "paratha-rolls",
    price: 400,
    image: "/images/paratha-roll.jpg",
  },
  {
    id: "chicken-bihari-roll",
    name: "Chicken Bihari Roll",
    description: "Bihari boti rolled in paratha.",
    category: "paratha-rolls",
    price: 380,
    image: "/images/paratha-roll.jpg",
  },
  {
    id: "bm-special-roll",
    name: "BM Special Roll",
    description: "House special loaded paratha roll.",
    category: "paratha-rolls",
    price: 460,
    image: "/images/paratha-roll.jpg",
  },
  {
    id: "chicken-malai-garlic-roll",
    name: "Chicken Malai Garlic Roll",
    description: "Malai chicken with garlic chutney in paratha.",
    category: "paratha-rolls",
    price: 440,
    image: "/images/paratha-roll.jpg",
  },
  // Drinks
  {
    id: "drink-345",
    name: "345ml Drink",
    description: "Soft drink — 345ml.",
    category: "drinks",
    price: 100,
  },
  {
    id: "drink-1-5l",
    name: "1.5 Ltr Drink",
    description: "Soft drink — 1.5 litre.",
    category: "drinks",
    price: 240,
  },
  {
    id: "water-small",
    name: "Water — Small",
    description: "Bottled water — small.",
    category: "drinks",
    price: 70,
  },
  {
    id: "water-large",
    name: "Water — Large",
    description: "Bottled water — large.",
    category: "drinks",
    price: 120,
  },
  // Sides
  {
    id: "raita",
    name: "Raita",
    description: "Cooling yogurt raita.",
    category: "sides",
    price: 40,
    image: "/images/raitasalad.jpg",
  },
  {
    id: "salad",
    name: "Salad",
    description: "Fresh cut salad.",
    category: "sides",
    price: 50,
    image: "/images/raitasalad.jpg",
  },
  {
    id: "bbq-sauce",
    name: "BBQ Sauce",
    description: "House BBQ sauce.",
    category: "sides",
    price: 40,
  },
  {
    id: "puri-paratha",
    name: "Puri Paratha",
    description: "Crisp puri paratha side.",
    category: "sides",
    price: 60,
  },
  // Desserts (catalogue lists catering-scale pricing)
  {
    id: "kheer",
    name: "Kheer",
    description: "Traditional rice kheer — ask for serving size when ordering.",
    category: "desserts",
    priceMin: 6000,
    priceMax: 12000,
    hasVariants: true,
  },
  {
    id: "lab-e-shireen",
    name: "Lab-e-shireen",
    description: "Creamy dessert — confirm portion with branch.",
    category: "desserts",
    priceMin: 8000,
    priceMax: 16000,
    hasVariants: true,
  },
  {
    id: "fruit-trifle",
    name: "Fruit Trifle",
    description: "Layered fruit trifle — confirm portion with branch.",
    category: "desserts",
    priceMin: 8000,
    priceMax: 16000,
    hasVariants: true,
  },
];

export const bbqHighlightIds = [
  "malai-boti",
  "chicken-bihari-boti",
  "chicken-gola-kabab",
  "chicken-reshmi-kabab",
  "chicken-tikka-leg",
] as const;

export function getMenuItem(id: string): MenuItem | undefined {
  return menuItems.find((item) => item.id === id);
}

export function getCartUnitPrice(item: MenuItem): number | null {
  if (item.price !== undefined) return item.price;
  if (item.priceMin !== undefined) return item.priceMin;
  return null;
}