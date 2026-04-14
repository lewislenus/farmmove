export type NavLink = {
  name: string;
  href: string;
  children?: { name: string; href: string }[];
};

export const siteLinks = {
  nav: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Impact", href: "/impact" },
    {
      name: "Media",
      href: "/media",
      children: [
        { name: "All Media", href: "/media" },
        { name: "Articles", href: "/media/articles" },
        { name: "Videos", href: "/media/videos" },
        { name: "Photos", href: "/media/photos" },
      ],
    },
    { name: "Get Involved", href: "/get-involved" },
  ] satisfies NavLink[],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export const contactDetails = {
  email: "hello@agrimoveghana.org",
  phoneDisplay: "+233 20 000 0000",
  phoneHref: "tel:+233200000000",
  address: "12 Independence Ave, Ridge, Accra, Ghana",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=12+Independence+Ave%2C+Ridge%2C+Accra%2C+Ghana",
};

export const quickActions = [
  {
    label: "Email",
    href: `mailto:${contactDetails.email}`,
    kind: "email" as const,
  },
  {
    label: "Call",
    href: contactDetails.phoneHref,
    kind: "phone" as const,
  },
  {
    label: "Visit",
    href: contactDetails.mapHref,
    kind: "map" as const,
  },
];
