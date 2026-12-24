import { db } from "./db.js";

await db.transaction(async (tx) => {
  await tx.orm.public.Product.createAll([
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
  ]);

  await tx.orm.public.Subscription.createAll([
    {
      id: "snooze",
      name: "Snooze",
      description: "5 extra minutes every morning",
      monthlyPrice: 500,
      annualPrice: 5000,
    },
    {
      id: "long-lunch",
      name: "Long Lunch",
      description: "One extra hour every week",
      monthlyPrice: 1200,
      annualPrice: 12000,
    },
    {
      id: "spare-sunday",
      name: "Spare Sunday",
      description: "One extra Sunday every month",
      monthlyPrice: 2900,
      annualPrice: 29000,
    },
  ]);
});

await db.close();
