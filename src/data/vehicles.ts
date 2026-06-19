export type Vehicle = {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  displacement: string;
  maxPower: string;
  maxTorque: string;
  price: string;
  description: string;
  features: string[];
  image: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "dashing",
    name: "Jetour Dashing",
    tagline: "Vanguard Technology SUV",
    badge: "⚡",
    displacement: "1498cc",
    maxPower: "115 @ 5500",
    maxTorque: "230 @ 1750-4000",
    price: "PKR 7,899,000",
    description:
      "The Jetour Dashing combines cutting-edge technology with bold SUV styling. Built for urban explorers who demand performance, comfort, and innovation in every drive.",
    features: [
      "Panoramic Sunroof",
      "360° Camera System",
      "Wireless Charging",
      "Advanced Driver Assistance",
      "Premium Leather Interior",
      "10.25\" Touchscreen Display",
    ],
    image: "/images/jetour/dashing.webp",
  },
  {
    id: "x70-plus",
    name: "Jetour X70 Plus",
    tagline: "All-Round Travel SUV",
    badge: "⚡",
    displacement: "1498cc",
    maxPower: "115 @ 5500",
    maxTorque: "230 @ 1750-4000",
    price: "PKR 8,499,000",
    description:
      "The Jetour X70 Plus is designed for families and adventurers alike. Spacious, versatile, and packed with smart features for every journey across Pakistan.",
    features: [
      "7-Seater Configuration",
      "Dual-Zone Climate Control",
      "Keyless Entry & Start",
      "Rear Entertainment System",
      "Large Boot Space",
      "Fuel-Efficient Turbo Engine",
    ],
    image: "/images/jetour/x70-plus.webp",
  },
  {
    id: "t1-t2",
    name: "Jetour T1 & T2",
    tagline: "Next-Gen Off-Road Pickups",
    badge: "⚡",
    displacement: "1998cc",
    maxPower: "187 @ 5500",
    maxTorque: "390 @ 1750-4000",
    price: "Coming Soon",
    description:
      "The upcoming Jetour T1 and T2 pickup trucks bring rugged off-road capability with modern luxury. Stay tuned for launch details at our Gulberg III showroom.",
    features: [
      "4WD Capability",
      "High Ground Clearance",
      "Towing Package",
      "Off-Road Drive Modes",
      "Reinforced Chassis",
      "Advanced Infotainment",
    ],
    image: "/images/jetour/t1-t2.webp",
  },
];

export const pricingPlans = [
  {
    model: "Jetour Dashing",
    variants: [
      { name: "Standard", price: "PKR 7,899,000" },
      { name: "Premium", price: "PKR 8,299,000" },
      { name: "Flagship", price: "PKR 8,799,000" },
    ],
  },
  {
    model: "Jetour X70 Plus",
    variants: [
      { name: "Standard", price: "PKR 8,499,000" },
      { name: "Premium", price: "PKR 8,999,000" },
      { name: "Flagship", price: "PKR 9,499,000" },
    ],
  },
];
