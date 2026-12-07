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