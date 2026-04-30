const mongoose = require("mongoose");
const Product = require("./models/product.model");
const dotenv = require("dotenv");

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/ecommerce";

const products = [
  {
    name: "Essence Mascara Lash Princess",
    description: "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve false lash look with this.",
    stock: 120,
    price: 9,
    discount: 10,
    isNewproduct: true,
    sku: "BEA-MAS-001",
    images: ["https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png"],
    brand: "Essence",
    category: "Beauty"
  },
  {
    name: "Chanel Coco Noir Eau De",
    description: "Chanel Coco Noir is an elegant and mysterious fragrance. It features notes of grapefruit, bergamot, rose, and patchouli.",
    stock: 80,
    price: 129,
    discount: 0,
    isNewproduct: false,
    sku: "FRA-CHA-002",
    images: ["https://cdn.dummyjson.com/products/images/fragrances/Chanel%20Coco%20Noir%20Eau%20De/1.png"],
    brand: "Chanel",
    category: "Fragrances"
  },
  {
    name: "Annibale Colombo Bed",
    description: "The Annibale Colombo Bed is a luxurious and elegant bed frame crafted with high-quality materials for a comfortable and stylish bedroom.",
    stock: 45,
    price: 1899,
    discount: 15,
    isNewproduct: true,
    sku: "FUR-BED-003",
    images: ["https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Bed/1.png"],
    brand: "Annibale Colombo",
    category: "Furniture"
  },
  {
    name: "Annibale Colombo Sofa",
    description: "Experience ultimate comfort and sophistication with the Annibale Colombo Sofa, featuring a sleek design and premium upholstery.",
    stock: 60,
    price: 2499,
    discount: 5,
    isNewproduct: false,
    sku: "FUR-SOF-004",
    images: ["https://cdn.dummyjson.com/products/images/furniture/Annibale%20Colombo%20Sofa/1.png"],
    brand: "Annibale Colombo",
    category: "Furniture"
  },
  {
    name: "Fresh Red Apple",
    description: "Crisp and sweet fresh red apples, perfect for snacking or baking. Sourced locally for maximum freshness and flavor.",
    stock: 250,
    price: 2,
    discount: 10,
    isNewproduct: true,
    sku: "GRO-APP-005",
    images: ["https://cdn.dummyjson.com/products/images/groceries/Apple/1.png"],
    brand: "Fresh Farms",
    category: "Groceries"
  },
  {
    name: "Premium Beef Steak",
    description: "High-quality premium beef steak, perfect for grilling or pan-searing. Tender and juicy cuts for a delicious meal.",
    stock: 150,
    price: 18,
    discount: 0,
    isNewproduct: false,
    sku: "GRO-BEE-006",
    images: ["https://cdn.dummyjson.com/products/images/groceries/Beef%20Steak/1.png"],
    brand: "Prime Meats",
    category: "Groceries"
  },
  {
    name: "Decoration Wooden House",
    description: "A beautiful decorative wooden house to add a rustic charm to your home decor. Handcrafted with attention to detail.",
    stock: 100,
    price: 34,
    discount: 20,
    isNewproduct: true,
    sku: "HOM-DEC-007",
    images: ["https://cdn.dummyjson.com/products/images/home-decoration/Decoration%20Wooden%20House/1.png"],
    brand: "Rustic Decor",
    category: "Home"
  },
  {
    name: "Apple MacBook Pro 14 Inch",
    description: "The Apple MacBook Pro 14 Inch Space Grey is a powerful and portable laptop, featuring a stunning Liquid Retina XDR display.",
    stock: 50,
    price: 1999,
    discount: 15,
    isNewproduct: false,
    sku: "LAP-MAC-008",
    images: ["https://cdn.dummyjson.com/products/images/laptops/Apple%20MacBook%20Pro%2014%20Inch%20Space%20Grey/1.png"],
    brand: "Apple",
    category: "Electronics"
  },
  {
    name: "Mens Casual Slim Fit Shirt",
    description: "A comfortable and stylish mens casual slim fit shirt, perfect for both casual outings and semi-formal events.",
    stock: 300,
    price: 45,
    discount: 5,
    isNewproduct: true,
    sku: "CLO-SHI-009",
    images: ["https://cdn.dummyjson.com/products/images/mens-shirts/Mens%20Casual%20Slim%20Fit/1.png"],
    brand: "UrbanWear",
    category: "Clothing"
  },
  {
    name: "Nike Air Jordan 1 Red And Black",
    description: "Iconic Nike Air Jordan 1 sneakers in a classic red and black colorway. A must-have for sneaker enthusiasts.",
    stock: 45,
    price: 180,
    discount: 25,
    isNewproduct: true,
    sku: "SHO-NIK-010",
    images: ["https://cdn.dummyjson.com/products/images/mens-shoes/Nike%20Air%20Jordan%201%20Red%20And%20Black/1.png"],
    brand: "Nike",
    category: "Shoes"
  },
  {
    name: "Brown Leather Belt Watch",
    description: "A classic men's watch with a brown leather belt, offering a timeless and sophisticated look for any occasion.",
    stock: 100,
    price: 120,
    discount: 10,
    isNewproduct: false,
    sku: "ACC-WAT-011",
    images: ["https://cdn.dummyjson.com/products/images/mens-watches/Brown%20Leather%20Belt%20Watch/1.png"],
    brand: "TimeCraft",
    category: "Accessories"
  },
  {
    name: "Apple iPhone X",
    description: "The Apple iPhone X features a stunning Super Retina display, Face ID, and a powerful A11 Bionic chip.",
    stock: 35,
    price: 899,
    discount: 0,
    isNewproduct: true,
    sku: "PHO-IPH-012",
    images: ["https://cdn.dummyjson.com/products/images/smartphones/iPhone%20X/1.png"],
    brand: "Apple",
    category: "Electronics"
  },
  {
    name: "Black Sun Glasses",
    description: "Stylish black sunglasses providing UV protection while keeping you looking cool and fashionable.",
    stock: 55,
    price: 29,
    discount: 15,
    isNewproduct: false,
    sku: "ACC-SUN-013",
    images: ["https://cdn.dummyjson.com/products/images/sunglasses/Black%20Sun%20Glasses/1.png"],
    brand: "SunShield",
    category: "Accessories"
  },
  {
    name: "Blue Women's Handbag",
    description: "A chic and spacious blue women's handbag, perfect for carrying your essentials in style.",
    stock: 40,
    price: 85,
    discount: 0,
    isNewproduct: true,
    sku: "ACC-BAG-014",
    images: ["https://cdn.dummyjson.com/products/images/womens-bags/Blue%20Women's%20Handbag/1.png"],
    brand: "FashionBags",
    category: "Accessories"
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
