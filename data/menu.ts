export type MenuCategoryId = "biryani-pulao";

export type MenuItem = {
  id: string;
  name: string;
  nameUrdu?: string;
  description: string;
  category: MenuCategoryId;
  price: number;
  image?: string;
};

/** Categories shown in the menu section (Johar Town branch order menu). */
export const menuCategories: {
  id: MenuCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: "biryani-pulao",
    label: "Biryani & Pulao",
    description: "Aromatic rice dishes — the full Johar Town menu.",
  },
];

/**
 * Menu tabs. Only Biryani & Pulao has verified Johar Town prices.
 * Other photos are illustrative stock, not this branch's plates.
 */
export const browseCategories: {
  id: string;
  label: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  showBbqHighlights?: boolean;
}[] = [
  {
    id: "biryani-pulao",
    label: "Biryani & Pulao",
    summary:
      "Verified single and double portion prices for Biryani Master, Johar Town.",
  },
  {
    id: "bbq",
    label: "BBQ",
    summary: "Boti, kabab, and tikka from the grill. Call for today’s portions and prices.",
    image: "/images/malai-boti.jpg",
    imageAlt: "Grilled meat on a plate — illustrative photography",
    showBbqHighlights: true,
  },
  {
    id: "bbq-platter",
    label: "BBQ Platter",
    summary: "Sharing platters for the table. Call to confirm size and price.",
    image: "/images/bbq-platter.jpg",
    imageAlt: "Grilled platter — illustrative photography",
  },
  {
    id: "karahi-handi",
    label: "Karahi & Handi",
    summary:
      "Karahi and handi are cooked to order. Call for the Johar Town list and prices.",
    image: "/images/biryani-karahi.webp",
    imageAlt: "Karahi with rice",
  },
  {
    id: "fish",
    label: "Fish",
    summary: "Ask the Johar Town branch which fish dishes are on today.",
    image: "/images/fish.jpg",
    imageAlt: "Spiced grilled fish — illustrative photography",
  },
  {
    id: "tandoor",
    label: "Tandoor",
    summary: "Tandoor items vary by day. Call for what is coming out of the oven.",
    image: "/images/tandoor-naan.jpg",
    imageAlt: "Garlic naan — illustrative photography",
  },
  {
    id: "drinks",
    label: "Drinks",
    summary: "Coke, 7UP, and Next. Call the branch for the current bottle size and price.",
  },
  {
    id: "rice",
    label: "Rice",
    summary:
      "Larger rice orders for gatherings. Call the branch for deg sizes and prices.",
    image: "/images/chicken-pulao.jpg",
    imageAlt: "Chicken pulao",
  },
];

/** Soft drinks sold at the branch. Prices are confirmed by phone. Photos are generic stock, not brand packaging. */
export const drinkItems: {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  priceLabel: string;
}[] = [
  {
    id: "coke",
    name: "Coke",
    image: "/images/drink-cola.jpg",
    imageAlt: "A glass of cola with ice — illustrative photography",
    priceLabel: "Contact for current price",
  },
  {
    id: "7up",
    name: "7UP",
    image: "/images/drink-lime.jpg",
    imageAlt: "A glass of lime soda — illustrative photography",
    priceLabel: "Contact for current price",
  },
  {
    id: "next",
    name: "Next",
    image: "/images/drink-soda.jpg",
    imageAlt: "A glass of sparkling soda — illustrative photography",
    priceLabel: "Contact for current price",
  },
];

export const signatureDishIds = [
  "double-chicken-pulao",
  "double-chicken-biryani",
  "tikka-biryani",
  "malai-boti-biryani",
  "double-beef-pulao",
  "single-plain-biryani",
] as const;

/** Order menu — biryani & pulao only (verified prices). */
export const menuItems: MenuItem[] = [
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
    description: "Single portion plain biryani rice.",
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
];

export function getMenuItem(id: string): MenuItem | undefined {
  return menuItems.find((item) => item.id === id);
}

export function getCartUnitPrice(item: MenuItem): number {
  return item.price;
}