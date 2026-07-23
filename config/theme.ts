// ============================================================================
// THEME CONFIGURATION
// ----------------------------------------------------------------------------
// This is the ONLY file you need to edit to rebrand this site for a new salon.
// Change the values below — logo, name, colors, fonts, contact info — and every
// page updates automatically. No component code needs to change.
// ============================================================================

export type ThemeConfig = {
  salonName: string;
  tagline: string;
  logo: {
    light: string; // logo for light backgrounds
    dark: string; // logo for dark / photo backgrounds (e.g. footer, hero)
    monogram: string; // short mark, 1-3 letters, used as a decorative signature
  };
  colors: {
    primary: string; // deep brand color — buttons, headings accents
    secondary: string; // warm neutral — backgrounds, section fills
    accent: string; // metallic/gold highlight — dividers, icons, price tags
    background: string; // page background
    surface: string; // card / panel background
    text: string; // body copy
    textMuted: string; // secondary copy, captions
    border: string;
  };
  fonts: {
    heading: string; // display serif
    body: string; // UI / body sans
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    email: string;
    whatsapp: string; // digits only, international format, no + or spaces
    address: string;
    mapEmbedUrl: string;
  };
  hours: { day: string; time: string }[];
  socialLinks: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    youtube?: string;
  };
  branches?: { name: string; address: string; phone: string }[];
};

export const theme: ThemeConfig = {
  salonName: "Fusion by Madiha",
  tagline: "Beauty, composed.",
  logo: {
    light: "/logos/logo-dark.svg",
    dark: "/logos/logo-light.svg",
    monogram: "F.M",
  },
  colors: {
    primary: "#6E2C3A", // deep bordeaux
    secondary: "#E7D9C8", // warm sand
    accent: "#B4874F", // antique gold
    background: "#FAF6F1", // ivory
    surface: "#F4EAE3", // soft blush panel
    text: "#241C1A", // ink
    textMuted: "#7A6F69",
    border: "#E3D6CB",
  },
  fonts: {
    heading: "var(--font-heading)",
    body: "var(--font-body)",
  },
  contact: {
    phone: "+15551234567",
    phoneDisplay: "(555) 123-4567",
    email: "hello@fusionbymadiha.com",
    whatsapp: "15551234567",
    address: "214 Bellevue Avenue, Seattle, WA 98101",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2689.0!2d-122.335!3d47.608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDM2JzI4LjgiTiAxMjLCsDIwJzA2LjAiVw!5e0!3m2!1sen!2sus",
  },
  hours: [
    { day: "Monday — Friday", time: "9:00 AM – 8:00 PM" },
    { day: "Saturday", time: "9:00 AM – 7:00 PM" },
    { day: "Sunday", time: "11:00 AM – 5:00 PM" },
  ],
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
  },
  branches: [
    {
      name: "Bellevue Ave Flagship",
      address: "214 Bellevue Avenue, Seattle, WA 98101",
      phone: "(555) 123-4567",
    },
    {
      name: "Capitol Hill Studio",
      address: "88 Pine Street, Seattle, WA 98122",
      phone: "(555) 987-6543",
    },
  ],
};
