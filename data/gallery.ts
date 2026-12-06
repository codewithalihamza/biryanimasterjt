export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  aspect: "tall" | "wide" | "square";
};

/** Illustrative Pakistani food photography — not photographs of this specific branch. */
export const galleryImages: GalleryImage[] = [
  {
    src: "/images/hero-biryani.jpg",
    alt: "Aromatic chicken biryani in a traditional serving pot",
    caption: "Biryani",
    aspect: "tall",
  },
  {
    src: "/images/chicken-biryani.jpg",
    alt: "Chicken biryani served in a bowl with raita and garnishes",
    caption: "Chicken biryani",
    aspect: "square",
  },
  {
    src: "/images/bbq-platter.jpg",
    alt: "Grilled meat skewers on a platter",
    caption: "BBQ",
    aspect: "wide",
  },
  {
    src: "/images/malai-boti.jpg",
    alt: "Grilled chicken skewers with charred edges",
    caption: "Grill",
    aspect: "square",
  },
  {
    src: "/images/seekh-kebab.jpg",
    alt: "Seekh kebab skewers with herbs",
    caption: "Kebab",
    aspect: "tall",
  },
  {
    src: "/images/tikka.jpg",
    alt: "Chicken tikka pieces on a plate",
    caption: "Tikka",
    aspect: "wide",
  },
  {
    src: "/images/pulao.jpg",
    alt: "Fragrant rice pulao in a serving dish",
    caption: "Pulao",
    aspect: "square",
  },
  {
    src: "/images/paratha-roll.jpg",
    alt: "Stuffed paratha roll cut in half",
    caption: "Paratha roll",
    aspect: "tall",
  },
  {
    src: "/images/raitasalad.jpg",
    alt: "Fresh salad bowl with colourful vegetables",
    caption: "Sides",
    aspect: "wide",
  },
  {
    src: "/images/biryani-plate.jpg",
    alt: "Plate of biryani with accompaniments",
    caption: "Platter",
    aspect: "square",
  },
];