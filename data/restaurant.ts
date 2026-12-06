export const restaurant = {
  name: "Biryani Master",
  tagline: "Pakistani biryani, BBQ & desi favourites",
  address: {
    line: "L Block Road, Block L, Johar Town",
    city: "Lahore",
    country: "Pakistan",
    full: "L Block Road, Block L, Johar Town, Lahore, Pakistan",
  },
  phone: {
    display: "0300 8923928",
    tel: "tel:+923008923928",
    e164: "+923008923928",
  },
  hours: {
    opensAt: "10:00 AM",
    /** Closing time should be confirmed with the Johar Town branch before publishing. */
    closingNote: "Opens daily at 10:00 AM. Please call for current closing time.",
  },
  maps: {
    search:
      "https://www.google.com/maps/search/?api=1&query=Biryani+Master+L+Block+Road+Johar+Town+Lahore",
    embed:
      "https://maps.google.com/maps?q=Biryani+Master,+L+Block+Road,+Block+L,+Johar+Town,+Lahore,+Pakistan&z=15&output=embed",
  },
  website: "https://biryanimaster.pk/",
  announcement:
    "Freshly prepared. Full of flavour. Made for your cravings.",
  menuNote:
    "Menu and prices reflect the Biryani Master menu catalogue. Confirm portion sizes, availability, and current prices with this Johar Town branch when ordering.",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;