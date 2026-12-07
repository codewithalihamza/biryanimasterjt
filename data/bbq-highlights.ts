/** BBQ highlight cards for the homepage grill section (not part of the Johar Town order menu). */

export type BbqHighlight = {
  id: string;
  name: string;
  image: string;
  priceLabel: string;
};

export const bbqHighlights: BbqHighlight[] = [
  {
    id: "malai-boti",
    name: "Malai Boti",
    image: "/images/malai-boti.jpg",
    priceLabel: "Contact for current price",
  },
  {
    id: "chicken-bihari-boti",
    name: "Chicken Bihari Boti",
    image: "/images/malai-boti.jpg",
    priceLabel: "Contact for current price",
  },
  {
    id: "chicken-gola-kabab",
    name: "Chicken Gola Kabab",
    image: "/images/seekh-kebab.jpg",
    priceLabel: "Contact for current price",
  },
  {
    id: "chicken-reshmi-kabab",
    name: "Chicken Reshmi Kabab",
    image: "/images/seekh-kebab.jpg",
    priceLabel: "Contact for current price",
  },
  {
    id: "chicken-tikka-leg",
    name: "Chicken Tikka Leg",
    image: "/images/malai-boti.jpg",
    priceLabel: "Contact for current price",
  },
];