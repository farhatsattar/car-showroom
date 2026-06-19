export type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
};

export const blogs: BlogPost[] = [
  {
    id: 1,
    title: "Jetour Dashing: A Complete Review for Pakistani Roads",
    excerpt:
      "Discover why the Jetour Dashing is becoming Lahore's favorite urban SUV with its blend of technology and performance.",
    date: "May 15, 2026",
    category: "Reviews",
    image: "/images/jetour/dashing.webp",
    imageAlt: "Jetour Dashing SUV",
  },
  {
    id: 2,
    title: "X70 Plus vs Dashing: Which Jetour SUV is Right for You?",
    excerpt:
      "A detailed comparison of two popular Jetour models to help you make the right choice for your family.",
    date: "May 8, 2026",
    category: "Comparison",
    image: "/images/jetour/x70-plus.webp",
    imageAlt: "Jetour X70 Plus SUV",
  },
  {
    id: 3,
    title: "Financing Your Jetour: Options Available in Pakistan",
    excerpt:
      "Learn about installment plans, bank partnerships, and how to get the best deal on your new Jetour.",
    date: "April 28, 2026",
    category: "Finance",
    image: "/images/jetour/showroom.webp",
    imageAlt: "Jetour showroom display",
  },
  {
    id: 4,
    title: "Jetour T1 & T2 Pickups: What to Expect at Launch",
    excerpt:
      "Everything we know about the upcoming Jetour pickup trucks coming to Pakistan.",
    date: "April 20, 2026",
    category: "News",
    image: "/images/jetour/t1-t2.webp",
    imageAlt: "Jetour T1 and T2 pickup trucks",
  },
];
