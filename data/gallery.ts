export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  aspect: "tall" | "wide" | "square";
};

/** Food photography — branch/menu imagery from public/images and public/images/new. */
export const galleryImages: GalleryImage[] = [
  {
    src: "/images/biryani-karahi.webp",
    alt: "Chicken biryani served in a karahi with raita and chutney",
    caption: "Biryani",
    aspect: "tall",
  },
  {
    src: "/images/chicken-biryani.jpg",
    alt: "Chicken biryani in a bowl with raita and salad",
    caption: "Chicken biryani",
    aspect: "square",
  },
  {
    src: "/images/plain-biryani.jpg",
    alt: "Plate of seasoned biryani rice",
    caption: "Plain biryani",
    aspect: "wide",
  },
  {
    src: "/images/chicken-pulao.jpg",
    alt: "Chicken pulao on a plate with garnish",
    caption: "Chicken pulao",
    aspect: "square",
  },
  {
    src: "/images/plain-pulao.jpg",
    alt: "Pulao rice served on a plate",
    caption: "Pulao",
    aspect: "tall",
  },
  {
    src: "/images/tikka-biryani.webp",
    alt: "Chicken tikka pieces on biryani rice",
    caption: "Tikka biryani",
    aspect: "wide",
  },
  {
    src: "/images/biryani-tray.jpg",
    alt: "Chicken biryani tray with salad and raita",
    caption: "Biryani platter",
    aspect: "square",
  },
  {
    src: "/images/beef-biryani.jpg",
    alt: "Beef pulao with fried onions on a patterned plate",
    caption: "Beef pulao",
    aspect: "tall",
  },
  {
    src: "/images/malai-boti.jpg",
    alt: "Grilled chicken skewers with charred edges",
    caption: "Grill",
    aspect: "wide",
  },
  {
    src: "/images/bbq-platter.jpg",
    alt: "Grilled meat skewers on a platter",
    caption: "BBQ",
    aspect: "square",
  },
  {
    src: "/images/seekh-kebab.jpg",
    alt: "Seekh kebab skewers with herbs",
    caption: "Kebab",
    aspect: "wide",
  },
  {
    src: "/images/paratha-roll.jpg",
    alt: "Stuffed paratha roll cut in half",
    caption: "Paratha roll",
    aspect: "square",
  },
];