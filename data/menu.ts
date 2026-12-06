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
  "chicken-biryani",
  "beef-biryani",
  "chicken-pulao",
  "malai-boti-biryani",
  "chicken-tikka-biryani",
  "chicken-kabab-biryani",
] as const;

export const menuItems: MenuItem[] = [
  // Biryani & Pulao
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    description:
      "Classic chicken biryani with fragrant rice and signature spicing.",
    category: "biryani-pulao",
    priceMin: 440,
    priceMax: 590,
    hasVariants: true,
    image: "/images/chicken-biryani.jpg",
  },
  {
    id: "chicken-pulao",
    name: "Chicken Pulao",
    description: "Milder, aromatic chicken pulao — comfort in every spoon.",
    category: "biryani-pulao",
    priceMin: 440,
    priceMax: 590,
    hasVariants: true,
    image: "/images/pulao.jpg",
  },
  {
    id: "beef-pulao",
    name: "Beef Pulao",
    description: "Hearty beef pulao with rich, slow-built flavour.",
    category: "biryani-pulao",
    priceMin: 490,
    priceMax: 640,
    hasVariants: true,
    image: "/images/pulao.jpg",
  },
  {
    id: "beef-biryani",
    name: "Beef Biryani",
    description: "Bold beef biryani for those who like depth and spice.",
    category: "biryani-pulao",
    priceMin: 490,
    priceMax: 640,
    hasVariants: true,
    image: "/images/beef-biryani.jpg",
  },
  {
    id: "malai-boti-biryani",
    name: "Malai Boti Biryani / Pulao",
    description: "Creamy malai boti layered into fragrant rice.",
    category: "biryani-pulao",
    priceMin: 630,
    priceMax: 820,
    hasVariants: true,
    image: "/images/malai-boti.jpg",
  },
  {
    id: "spicy-boti-biryani",
    name: "Spicy Boti Biryani / Pulao",
    description: "Fiery boti with full-bodied biryani rice.",
    category: "biryani-pulao",
    priceMin: 600,
    priceMax: 780,
    hasVariants: true,
    image: "/images/bbq-platter.jpg",
  },
  {
    id: "chicken-bihari-biryani",
    name: "Chicken Bihari Biryani / Pulao",
    description: "Bihari-marinated chicken with aromatic rice.",
    category: "biryani-pulao",
    priceMin: 590,
    priceMax: 770,
    hasVariants: true,
    image: "/images/chicken-biryani.jpg",
  },
  {
    id: "sada-biryani",
    name: "Sada Biryani / Pulao",
    description: "Simple, satisfying rice — great with sides and BBQ.",
    category: "biryani-pulao",
    priceMin: 280,
    priceMax: 380,
    hasVariants: true,
    image: "/images/pulao.jpg",
  },
  {
    id: "shaami-biryani",
    name: "Shaami Biryani / Pulao",
    description: "Shaami kabab paired with seasoned rice.",
    category: "biryani-pulao",
    priceMin: 350,
    priceMax: 450,
    hasVariants: true,
    image: "/images/chicken-biryani.jpg",
  },
  {
    id: "malai-tikka-biryani",
    name: "Malai Tikka Biryani / Pulao",
    description: "Malai tikka over fragrant biryani or pulao.",
    category: "biryani-pulao",
    price: 700,
    hasVariants: true,
    image: "/images/tikka.jpg",
  },
  {
    id: "chicken-tikka-biryani",
    name: "Chicken Tikka Biryani / Pulao",
    description: "Smoky chicken tikka with layered rice.",
    category: "biryani-pulao",
    price: 650,
    hasVariants: true,
    image: "/images/tikka.jpg",
  },
  {
    id: "chicken-kabab-biryani",
    name: "Chicken Kabab Biryani / Pulao",
    description: "Juicy chicken kabab with seasoned rice.",
    category: "biryani-pulao",
    price: 580,
    hasVariants: true,
    image: "/images/seekh-kebab.jpg",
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
    image: "/images/tikka.jpg",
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
    image: "/images/tikka.jpg",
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
    image: "/images/tikka.jpg",
  },
  {
    id: "chicken-white-karahi",
    name: "Chicken White Karahi",
    description: "Creamy white karahi with subtle spice.",
    category: "karahi-handi",
    priceMin: 1150,
    priceMax: 2100,
    hasVariants: true,
    image: "/images/tikka.jpg",
  },
  {
    id: "chicken-handi",
    name: "Chicken Handi",
    description: "Slow-simmered handi chicken — rich and comforting.",
    category: "karahi-handi",
    price: 1200,
    hasVariants: true,
    image: "/images/tikka.jpg",
  },
  {
    id: "chicken-makhni-handi",
    name: "Chicken Makhni Handi",
    description: "Buttery makhni handi with balanced heat.",
    category: "karahi-handi",
    price: 1350,
    hasVariants: true,
    image: "/images/tikka.jpg",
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