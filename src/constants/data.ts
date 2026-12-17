export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
};

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 16 Pro",
    description: "Apple smartphone with advanced camera system.",
    price: 1199,
    category: "Electronics",
    stock: 25,
    image: "https://placehold.co/600x400",
  },
  {
    id: "2",
    name: "MacBook Air M4",
    description: "Lightweight laptop powered by Apple M4.",
    price: 1099,
    category: "Laptops",
    stock: 15,
    image: "https://placehold.co/600x400",
  },
  {
    id: "3",
    name: "Samsung Galaxy S25",
    description: "Flagship Android smartphone.",
    price: 899,
    category: "Electronics",
    stock: 30,
    image: "https://placehold.co/600x400",
  },
  {
    id: "4",
    name: "Sony WH-1000XM5",
    description: "Wireless noise-cancelling headphones.",
    price: 349,
    category: "Accessories",
    stock: 40,
    image: "https://placehold.co/600x400",
  },
  {
    id: "5",
    name: "Apple Watch Series 10",
    description: "Smartwatch with health and fitness tracking.",
    price: 399,
    category: "Wearables",
    stock: 20,
    image: "https://placehold.co/600x400",
  },
];
