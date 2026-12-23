import type { Product } from "../components/types";

// TODO: load products from the server (GET /api/products) once the database is ready
export const products: Product[] = [
  {
    id: "sleep-5",
    name: "5 more minutes of sleep",
    description: "Starts when your alarm rings",
    price: 300,
    minutes: 5,
    image: "/products/sleep-5.png",
  },
  {
    id: "quiet-hour",
    name: "One quiet hour",
    description: "No messages, no calls",
    price: 1200,
    minutes: 60,
    image: "/products/quiet-hour.png",
  },
  {
    id: "free-sunday",
    name: "A free Sunday",
    description: "Nothing planned, nobody visiting",
    price: 4900,
    minutes: 1440,
    image: "/products/free-sunday.png",
  },
  {
    id: "slow-coffee",
    name: "A slow coffee",
    description: "Stays hot until you finish it",
    price: 500,
    minutes: 15,
    image: "/products/slow-coffee.png",
  },
  {
    id: "long-sunset",
    name: "A longer sunset",
    description: "The sun waits for you",
    price: 700,
    minutes: 10,
    image: "/products/long-sunset.png",
  },
  {
    id: "one-more-day",
    name: "One more day",
    description: "Added just before the deadline",
    price: 3900,
    minutes: 1440,
    image: "/products/one-more-day.png",
  },
];
