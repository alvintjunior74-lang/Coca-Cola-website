export interface Product {
    id: number;
    name: string;
    tagline: string;
    price: string;
    type: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Coca-Cola Classic",
    tagline: "The Original Magic",
    price: "$1.99",
    type: "Classic"
  },
  {
    id: 2,
    name: "Coca-Cola Zero Sugar",
    tagline: "Zero Sugar, Real Taste",
    price: "$1.99",
    type: "Zero"
  },
  {
    id: 3,
    name: "Diet Coke",
    tagline: "Just For The Taste Of It",
    price: "$1.99",
    type: "Diet"
  },
  {
    id: 4,
    name: "Coca-Cola Cherry",
    tagline: "A Cherry Twist",
    price: "$2.09",
    type: "Cherry"
  },
  {
    id: 5,
    name: "Coca-Cola Vanilla",
    tagline: "Smooth Vanilla Finish",
    price: "$2.09",
    type: "Vanilla"
  },
  {
    id: 6,
    name: "Sprite",
    tagline: "Clear, Crisp Lemon",
    price: "$1.89",
    type: "Sprite"
  },
  {
    id: 7,
    name: "Fanta Orange",
    tagline: "Bright & Bubbly",
    price: "$1.89",
    type: "Fanta"
  },
  {
    id: 8,
    name: "Barq's Root Beer",
    tagline: "It's Good",
    price: "$1.89",
    type: "Barqs"
  }
];

export const bundles = [
  {
    id: 1,
    name: "Weekend Party Pack",
    desc: "12x Classic, 12x Zero Sugar, 6x Sprite",
    price: "$24.99",
    oldPrice: "$30.00"
  },
  {
    id: 2,
    name: "Family Dinner Bundle",
    desc: "2L Classic + 2L Fanta",
    price: "$5.99",
    oldPrice: "$7.50"
  }
];
