export const restaurant = {
  name: "Biryani Master",
  tagline: "Pakistani biryani, BBQ & desi favourites",
  address: {
    line: "L Block Road, Block L, Johar Town",
    city: "Lahore",
    country: "Pakistan",
    full: "L Block Road, Block L, Johar Town, Lahore, Pakistan",
  },
  phones: [
    {
      display: "0300 8923928",
      tel: "tel:+923008923928",
      e164: "+923008923928",
      whatsappDigits: "923008923928",
    },
    {
      display: "0322 8494309",
      tel: "tel:+923228494309",
      e164: "+923228494309",
      whatsappDigits: "923228494309",
    },
  ] as const,
  phone: {
    display: "0300 8923928",
    tel: "tel:+923008923928",
    e164: "+923008923928",
    whatsappDigits: "923008923928",
  },
  cateringNote:
    "All dishes are prepared on order for weddings and other events. شادی بیاہ اور دیگر تقریبات کے لئے تمام کھانے آرڈر پر تیار کئے جاتے ہیں۔",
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
    "Biryani & Pulao prices below are verified for this Johar Town branch (single and double portions). Other categories may vary — call to confirm before ordering.",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Delivery", href: "/order" },
  { label: "Contact", href: "#contact" },
] as const;