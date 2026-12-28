// Business details and lists used across the site. Change them here only.
export const site = {
  name: "SipUp",
  legalName: "Sip Up",
  url: "https://sipup.co.in",
  tagline: "India's #1 Drinking Water Delivery Platform",
  description:
    "Order drinking water bottles and 20 litre cans from shops near you. SipUp is starting in Raipur, Bhilai, Bilaspur, Korba and Pendra.",
  phone: "+919770818292",
  phoneText: "+91 97708 18292",
  email: "sipupp005@gmail.com",
  address: "Korba, Chhattisgarh 495684, India",
};

export const firstCities = ["Raipur", "Bhilai", "Bilaspur", "Korba", "Pendra"];
export const nextCities = ["Rajnandgaon", "Dhamtari", "Saraipali", "Champa", "Ambikapur", "Sitapur"];

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/subscriptions", label: "20 litre cans" },
  { href: "/suppliers", label: "For shops" },
  { href: "/delivery-partners", label: "For riders" },
  { href: "/faq", label: "FAQ" },
];

export const legalNav = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/refunds", label: "Refunds" },
];

export const whatsapp = (text: string) =>
  `https://wa.me/${site.phone.slice(1)}?text=${encodeURIComponent(text)}`;
