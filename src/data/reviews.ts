export type Review = {
  id: number;
  name: string;
  vehicle: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    id: 1,
    name: "Ahmed Khan",
    vehicle: "Jetour Dashing",
    rating: 5,
    text: "Excellent service from start to finish. The team at Gulberg III helped me choose the perfect Dashing. Highly recommended!",
  },
  {
    id: 2,
    name: "Sara Malik",
    vehicle: "Jetour X70 Plus",
    rating: 5,
    text: "Spacious, comfortable, and great value for money. The test drive experience was smooth and professional.",
  },
  {
    id: 3,
    name: "Usman Ali",
    vehicle: "Jetour Dashing",
    rating: 5,
    text: "Best Jetour dealership in Lahore. Transparent pricing and genuine parts. Very satisfied with my purchase.",
  },
  {
    id: 4,
    name: "Fatima Raza",
    vehicle: "Jetour X70 Plus",
    rating: 5,
    text: "Perfect family SUV. The sales staff explained every feature patiently. Financing options were very flexible too.",
  },
  {
    id: 5,
    name: "Hassan Sheikh",
    vehicle: "Jetour Dashing",
    rating: 5,
    text: "Quick delivery and excellent after-sales support. The Dashing drives beautifully on Lahore roads.",
  },
  {
    id: 6,
    name: "Ayesha Tariq",
    vehicle: "Jetour X70 Plus",
    rating: 5,
    text: "Visited multiple showrooms but this one stood out. Professional team, clean showroom, and honest advice.",
  },
];
