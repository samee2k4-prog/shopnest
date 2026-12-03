
import axios from "axios";

const demoProducts = [
  {
    id: 1,
    name: "Classic Chocolate Brownie",
    category: "Brownie",
    price: 120,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
    description: "Rich, fudgy chocolate brownie made for chocolate lovers.",
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Belgian Chocolate Waffle",
    category: "Waffles",
    price: 180,
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900",
    description: "Crispy waffle topped with delicious chocolate."
  },
  {
    id: 3,
    name: "Chocolate Cookie Pie",
    category: "Cookie Pie",
    price: 160,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900",
    description: "A soft and delicious cookie pie."
  },
  {
    id: 4,
    name: "Fresh Mint Mojito",
    category: "Mojito",
    price: 100,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900",
    description: "Refreshing mint and lime drink."
  },
  {
    id: 5,
    name: "Crispy Chicken Nuggets",
    category: "Chicken Nuggets",
    price: 150,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=900",
    description: "Crispy golden chicken nuggets."
  },
  {
    id: 6,
    name: "Loaded Chicken Fries",
    category: "Loaded Chicken",
    price: 220,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900",
    description: "Loaded fries with tasty chicken toppings."
  },
  {
    id: 7,
    name: "Chicken Shawarma",
    category: "Shawarma",
    price: 140,
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=900",
    description: "Delicious chicken shawarma with fresh fillings."
  },
  {
    id: 8,
    name: "Classic Chicken Burger",
    category: "Burger",
    price: 190,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    description: "Juicy burger with fresh vegetables and chicken."
  },
  {
    id: 9,
    name: "Double Chocolate Brownie",
    category: "Brownie",
    price: 150,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
    description: "Extra chocolate for an extra special treat."
  },
  {
    id: 10,
    name: "Strawberry Waffle",
    category: "Waffles",
    price: 170,
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900",
    description: "Sweet waffle with strawberry flavour."
  },
  {
    id: 11,
    name: "Classic Mojito",
    category: "Mojito",
    price: 90,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=900",
    description: "Cool and refreshing lime mojito."
  },
  {
    id: 12,
    name: "Cheese Chicken Burger",
    category: "Burger",
    price: 230,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
    description: "A tasty burger with a cheesy filling."
  }
];

export async function getProducts() {
  const apiUrl = import.meta.env.VITE_API_URL;

  if (apiUrl) {
    const response = await axios.get(apiUrl);
    return response.data;
  }

  // Demo API request using the local Vite public folder.
  try {
    const response = await axios.get("/products.json");
    return response.data;
  } catch {
    // Use demo products if no local JSON or backend is available.
    return demoProducts;
  }
}
