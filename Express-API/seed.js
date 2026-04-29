const mongoose = require("mongoose");
const Product = require("./models/product.model");
const dotenv = require("dotenv");

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ecommerce";

const products = [
  {
    name: "Premium Wireless Headphones",
    description: "High-quality noise-canceling wireless headphones with 30-hour battery life and immersive sound experience.",
    stock: 45,
    price: 299,
    discount: 10,
    isNewproduct: true,
    sku: "ELEC-HP-001",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop"],
    brand: "SoundMax",
    category: "Electronics"
  },
  {
    name: "Minimalist Leather Watch",
    description: "Elegant and minimalist leather watch for everyday wear. Water-resistant up to 50 meters.",
    stock: 20,
    price: 150,
    discount: 0,
    isNewproduct: false,
    sku: "ACC-WT-002",
    images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1000&auto=format&fit=crop"],
    brand: "TimeCraft",
    category: "Accessories"
  },
  {
    name: "Classic Denim Jacket",
    description: "Timeless denim jacket made with 100% organic cotton. Perfect for layering in any season.",
    stock: 60,
    price: 89,
    discount: 15,
    isNewproduct: true,
    sku: "CLO-DJ-003",
    images: ["https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1000&auto=format&fit=crop"],
    brand: "UrbanWear",
    category: "Clothing"
  },
  {
    name: "Professional Camera Lens",
    description: "50mm f/1.8 prime lens for stunning portraits and low-light photography. Compatible with major DSLR mounts.",
    stock: 12,
    price: 349,
    discount: 5,
    isNewproduct: false,
    sku: "ELEC-CL-004",
    images: ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop"],
    brand: "OptiShot",
    category: "Electronics"
  },
  {
    name: "Smart Fitness Tracker",
    description: "Track your daily activity, heart rate, and sleep patterns with this sleek, waterproof smart band.",
    stock: 100,
    price: 59,
    discount: 20,
    isNewproduct: true,
    sku: "ELEC-FT-005",
    images: ["https://images.unsplash.com/photo-1575311373937-040b8e1fd5b9?q=80&w=1000&auto=format&fit=crop"],
    brand: "FitTech",
    category: "Electronics"
  },
  {
    name: "Designer Sunglasses",
    description: "UV400 protection polarized sunglasses with a stylish, modern frame design.",
    stock: 35,
    price: 120,
    discount: 0,
    isNewproduct: false,
    sku: "ACC-SG-006",
    images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop"],
    brand: "SunShield",
    category: "Accessories"
  },
  {
    name: "Ergonomic Office Chair",
    description: "Fully adjustable ergonomic office chair with lumbar support and breathable mesh back.",
    stock: 15,
    price: 249,
    discount: 25,
    isNewproduct: true,
    sku: "FURN-OC-007",
    images: ["https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=1000&auto=format&fit=crop"],
    brand: "ComfortPlus",
    category: "Furniture"
  },
  {
    name: "Wireless Gaming Mouse",
    description: "Ultra-fast wireless gaming mouse with 16000 DPI optical sensor and customizable RGB lighting.",
    stock: 50,
    price: 79,
    discount: 10,
    isNewproduct: true,
    sku: "ELEC-GM-008",
    images: ["https://images.unsplash.com/photo-1527814050087-15222debc0a1?q=80&w=1000&auto=format&fit=crop"],
    brand: "GamerPro",
    category: "Electronics"
  }
];

mongoose
  .connect(MONGO_URL)
  .then(async () => {
    console.log("Connected to MongoDB!");
    console.log("Clearing existing products...");
    await Product.deleteMany({});
    
    console.log("Inserting new products...");
    await Product.insertMany(products);
    
    console.log("Products seeded successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Error seeding products:", err);
    process.exit(1);
  });
