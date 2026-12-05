
import mongoose from "mongoose";
import connectToDb from "../config/db.js";
import userModel from "../model/auth.model.js";
import productModel from "../model/products.model.js";


const products = [
  // ELECTRONICS
  {
    title: "Wireless Bluetooth Headphones",
    description: "Premium wireless headphones with deep bass and noise isolation.",
    price: { amount: 1999, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Headphones"],
    category: "electronics",
    variants: [{ size: "M", stock: 20 }, { size: "L", stock: 15 }],
  },
  {
    title: "Smart Fitness Watch",
    description: "Smartwatch with fitness tracking and heart rate monitoring.",
    price: { amount: 3499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Smartwatch"],
    category: "electronics",
    variants: [{ size: "M", stock: 15 }],
  },
  {
    title: "Wireless Optical Mouse",
    description: "Ergonomic wireless mouse for everyday productivity.",
    price: { amount: 899, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Mouse"],
    category: "electronics",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Mechanical Gaming Keyboard",
    description: "RGB mechanical keyboard with tactile keys.",
    price: { amount: 2999, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Keyboard"],
    category: "electronics",
    variants: [{ size: "M", stock: 12 }],
  },
  {
    title: "Portable Bluetooth Speaker",
    description: "Compact speaker with powerful sound and portable design.",
    price: { amount: 1499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Speaker"],
    category: "electronics",
    variants: [{ size: "M", stock: 25 }],
  },
  {
    title: "USB C Fast Charger",
    description: "Fast charging USB C adapter for compatible devices.",
    price: { amount: 799, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Charger"],
    category: "electronics",
    variants: [{ size: "M", stock: 40 }],
  },
  {
    title: "HD Webcam",
    description: "Full HD webcam for online meetings and streaming.",
    price: { amount: 1899, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Webcam"],
    category: "electronics",
    variants: [{ size: "M", stock: 18 }],
  },
  {
    title: "Laptop Cooling Pad",
    description: "Cooling pad with quiet fans for laptop temperature control.",
    price: { amount: 1199, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Cooling+Pad"],
    category: "electronics",
    variants: [{ size: "M", stock: 22 }],
  },
  {
    title: "Power Bank 20000mAh",
    description: "High capacity portable power bank with fast charging.",
    price: { amount: 2199, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Power+Bank"],
    category: "electronics",
    variants: [{ size: "M", stock: 20 }],
  },
  {
    title: "Wireless Earbuds",
    description: "Compact earbuds with clear audio and charging case.",
    price: { amount: 1599, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Earbuds"],
    category: "electronics",
    variants: [{ size: "M", stock: 35 }],
  },

  // FASHION
  {
    title: "Oversized Cotton T-Shirt",
    description: "Comfortable oversized cotton t-shirt for daily wear.",
    price: { amount: 799, currency: "INR" },
    images: ["https://placehold.co/600x600?text=T-Shirt"],
    category: "fashion",
    variants: [{ size: "S", stock: 10 }, { size: "M", stock: 20 }, { size: "L", stock: 15 }, { size: "XL", stock: 10 }],
  },
  {
    title: "Classic Denim Jacket",
    description: "Stylish denim jacket with a comfortable fit.",
    price: { amount: 2199, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Denim+Jacket"],
    category: "fashion",
    variants: [{ size: "S", stock: 8 }, { size: "M", stock: 12 }, { size: "L", stock: 10 }],
  },
  {
    title: "Slim Fit Casual Shirt",
    description: "Smart casual shirt suitable for everyday outfits.",
    price: { amount: 1199, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Shirt"],
    category: "fashion",
    variants: [{ size: "S", stock: 10 }, { size: "M", stock: 15 }, { size: "L", stock: 15 }],
  },
  {
    title: "Classic Leather Wallet",
    description: "Minimal leather wallet with multiple card slots.",
    price: { amount: 999, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Wallet"],
    category: "fashion",
    variants: [{ size: "M", stock: 25 }],
  },
  {
    title: "Everyday Laptop Backpack",
    description: "Spacious backpack with padded laptop compartment.",
    price: { amount: 1499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Backpack"],
    category: "fashion",
    variants: [{ size: "M", stock: 18 }],
  },
  {
    title: "Running Sneakers",
    description: "Lightweight sneakers designed for daily walking and running.",
    price: { amount: 2499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Sneakers"],
    category: "fashion",
    variants: [{ size: "M", stock: 10 }, { size: "L", stock: 12 }, { size: "XL", stock: 8 }],
  },
  {
    title: "Cotton Hoodie",
    description: "Soft cotton hoodie for casual everyday styling.",
    price: { amount: 1699, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Hoodie"],
    category: "fashion",
    variants: [{ size: "S", stock: 10 }, { size: "M", stock: 15 }, { size: "L", stock: 12 }],
  },
  {
    title: "Women's Casual Kurti",
    description: "Comfortable printed kurti for everyday wear.",
    price: { amount: 899, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Kurti"],
    category: "fashion",
    variants: [{ size: "S", stock: 10 }, { size: "M", stock: 15 }, { size: "L", stock: 10 }],
  },
  {
    title: "Classic Baseball Cap",
    description: "Adjustable baseball cap with a minimal design.",
    price: { amount: 499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Cap"],
    category: "fashion",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Formal Office Trousers",
    description: "Comfortable formal trousers for office and business wear.",
    price: { amount: 1399, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Trousers"],
    category: "fashion",
    variants: [{ size: "S", stock: 8 }, { size: "M", stock: 12 }, { size: "L", stock: 10 }],
  },

  // HOME
  {
    title: "Ceramic Coffee Mug",
    description: "Premium ceramic mug for coffee and tea.",
    price: { amount: 399, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Coffee+Mug"],
    category: "home",
    variants: [{ size: "M", stock: 40 }],
  },
  {
    title: "Decorative Table Lamp",
    description: "Modern table lamp for bedroom and living room decor.",
    price: { amount: 1299, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Table+Lamp"],
    category: "home",
    variants: [{ size: "M", stock: 15 }],
  },
  {
    title: "Cotton Bedsheet Set",
    description: "Soft cotton bedsheet set for comfortable sleeping.",
    price: { amount: 1599, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Bedsheet"],
    category: "home",
    variants: [{ size: "M", stock: 20 }],
  },
  {
    title: "Stainless Steel Water Bottle",
    description: "Durable stainless steel bottle for everyday hydration.",
    price: { amount: 699, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Bottle"],
    category: "home",
    variants: [{ size: "M", stock: 35 }],
  },
  {
    title: "Wall Clock",
    description: "Minimal modern wall clock for home interiors.",
    price: { amount: 899, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Wall+Clock"],
    category: "home",
    variants: [{ size: "M", stock: 18 }],
  },
  {
    title: "Non Stick Cookware Set",
    description: "Essential non stick cookware set for everyday cooking.",
    price: { amount: 2499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Cookware"],
    category: "home",
    variants: [{ size: "M", stock: 12 }],
  },
  {
    title: "Soft Cushion Set",
    description: "Decorative cushions for sofas and beds.",
    price: { amount: 799, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Cushions"],
    category: "home",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Ceramic Flower Vase",
    description: "Elegant ceramic vase for living room decoration.",
    price: { amount: 599, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Vase"],
    category: "home",
    variants: [{ size: "M", stock: 20 }],
  },
  {
    title: "LED Desk Light",
    description: "Adjustable LED desk light for reading and studying.",
    price: { amount: 999, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Desk+Light"],
    category: "home",
    variants: [{ size: "M", stock: 25 }],
  },
  {
    title: "Storage Organizer Box",
    description: "Multipurpose organizer for home storage.",
    price: { amount: 499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Organizer"],
    category: "home",
    variants: [{ size: "M", stock: 40 }],
  },

  // SPORTS
  {
    title: "Yoga Mat",
    description: "Non slip yoga mat for workouts and stretching.",
    price: { amount: 899, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Yoga+Mat"],
    category: "sports",
    variants: [{ size: "M", stock: 25 }],
  },
  {
    title: "Adjustable Dumbbells",
    description: "Adjustable dumbbells for home strength training.",
    price: { amount: 2999, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Dumbbells"],
    category: "sports",
    variants: [{ size: "M", stock: 12 }],
  },
  {
    title: "Football Training Ball",
    description: "Durable football for training and recreational play.",
    price: { amount: 999, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Football"],
    category: "sports",
    variants: [{ size: "M", stock: 20 }],
  },
  {
    title: "Skipping Rope",
    description: "Lightweight skipping rope for cardio workouts.",
    price: { amount: 299, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Skipping+Rope"],
    category: "sports",
    variants: [{ size: "M", stock: 35 }],
  },
  {
    title: "Resistance Bands Set",
    description: "Resistance bands set for home fitness exercises.",
    price: { amount: 599, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Resistance+Bands"],
    category: "sports",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Sports Gym Gloves",
    description: "Comfortable gym gloves for weight training.",
    price: { amount: 499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Gym+Gloves"],
    category: "sports",
    variants: [{ size: "M", stock: 20 }, { size: "L", stock: 15 }],
  },
  {
    title: "Sports Water Bottle",
    description: "Leak proof sports bottle for workouts and outdoor activities.",
    price: { amount: 399, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Sports+Bottle"],
    category: "sports",
    variants: [{ size: "M", stock: 35 }],
  },
  {
    title: "Badminton Racket",
    description: "Lightweight badminton racket for recreational players.",
    price: { amount: 1199, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Badminton+Racket"],
    category: "sports",
    variants: [{ size: "M", stock: 18 }],
  },
  {
    title: "Cycling Helmet",
    description: "Protective lightweight helmet for cycling.",
    price: { amount: 1499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Helmet"],
    category: "sports",
    variants: [{ size: "M", stock: 15 }],
  },
  {
    title: "Training Sports Bag",
    description: "Spacious gym bag for sports and travel essentials.",
    price: { amount: 1099, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Sports+Bag"],
    category: "sports",
    variants: [{ size: "M", stock: 20 }],
  },

  // BEAUTY
  {
    title: "Daily Hydrating Moisturizer",
    description: "Lightweight moisturizer for daily skin hydration.",
    price: { amount: 599, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Moisturizer"],
    category: "beauty",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Gentle Face Cleanser",
    description: "Gentle daily cleanser for refreshing skin care.",
    price: { amount: 349, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Face+Cleanser"],
    category: "beauty",
    variants: [{ size: "M", stock: 35 }],
  },
  {
    title: "Vitamin C Face Serum",
    description: "Lightweight facial serum for daily skincare routines.",
    price: { amount: 799, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Face+Serum"],
    category: "beauty",
    variants: [{ size: "M", stock: 25 }],
  },
  {
    title: "Aloe Vera Gel",
    description: "Multipurpose aloe vera gel for skin care.",
    price: { amount: 249, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Aloe+Gel"],
    category: "beauty",
    variants: [{ size: "M", stock: 40 }],
  },
  {
    title: "Sunscreen SPF 50",
    description: "Daily sunscreen for outdoor skin protection.",
    price: { amount: 699, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Sunscreen"],
    category: "beauty",
    variants: [{ size: "M", stock: 28 }],
  },
  {
    title: "Lip Care Balm",
    description: "Moisturizing lip balm for everyday use.",
    price: { amount: 199, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Lip+Balm"],
    category: "beauty",
    variants: [{ size: "M", stock: 50 }],
  },
  {
    title: "Hair Care Shampoo",
    description: "Everyday shampoo for gentle hair cleansing.",
    price: { amount: 399, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Shampoo"],
    category: "beauty",
    variants: [{ size: "M", stock: 35 }],
  },
  {
    title: "Body Lotion",
    description: "Daily body lotion for soft and moisturized skin.",
    price: { amount: 449, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Body+Lotion"],
    category: "beauty",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Face Sheet Mask Pack",
    description: "Refreshing sheet masks for a simple skincare routine.",
    price: { amount: 299, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Sheet+Mask"],
    category: "beauty",
    variants: [{ size: "M", stock: 40 }],
  },
  {
    title: "Makeup Brush Set",
    description: "Soft makeup brushes for daily makeup application.",
    price: { amount: 899, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Brush+Set"],
    category: "beauty",
    variants: [{ size: "M", stock: 18 }],
  },

  // BOOKS
  {
    title: "Atomic Habits",
    description: "A practical book about building better habits.",
    price: { amount: 499, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Atomic+Habits"],
    category: "books",
    variants: [{ size: "M", stock: 25 }],
  },
  {
    title: "The Psychology of Money",
    description: "Lessons about money, behavior and personal finance.",
    price: { amount: 399, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Psychology+of+Money"],
    category: "books",
    variants: [{ size: "M", stock: 30 }],
  },
  {
    title: "Deep Work",
    description: "A guide to focused and distraction free work.",
    price: { amount: 449, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Deep+Work"],
    category: "books",
    variants: [{ size: "M", stock: 20 }],
  },
  {
    title: "Rich Dad Poor Dad",
    description: "A popular introduction to personal finance concepts.",
    price: { amount: 349, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Rich+Dad"],
    category: "books",
    variants: [{ size: "M", stock: 22 }],
  },
  {
    title: "The Alchemist",
    description: "A fiction novel about dreams and personal journeys.",
    price: { amount: 299, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Alchemist"],
    category: "books",
    variants: [{ size: "M", stock: 28 }],
  },
  {
    title: "Think and Grow Rich",
    description: "A classic book about ambition and achievement.",
    price: { amount: 299, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Think+Grow+Rich"],
    category: "books",
    variants: [{ size: "M", stock: 20 }],
  },
  {
    title: "Ikigai",
    description: "A book exploring purpose and everyday fulfillment.",
    price: { amount: 399, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Ikigai"],
    category: "books",
    variants: [{ size: "M", stock: 24 }],
  },
  {
    title: "The 5 AM Club",
    description: "A book about morning routines and personal productivity.",
    price: { amount: 349, currency: "INR" },
    images: ["https://placehold.co/600x600?text=5AM+Club"],
    category: "books",
    variants: [{ size: "M", stock: 18 }],
  },
  {
    title: "Wings of Fire",
    description: "An autobiography of Dr. APJ Abdul Kalam.",
    price: { amount: 299, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Wings+of+Fire"],
    category: "books",
    variants: [{ size: "M", stock: 26 }],
  },
  {
    title: "The Power of Your Subconscious Mind",
    description: "A book about thoughts, beliefs and the subconscious mind.",
    price: { amount: 249, currency: "INR" },
    images: ["https://placehold.co/600x600?text=Subconscious+Mind"],
    category: "books",
    variants: [{ size: "M", stock: 20 }],
  },
];

const seedProducts = async () => {
  try {
    await connectToDb();

    const seller = await userModel.findOne({ role: "seller" }).select("_id");

    if (!seller) {
      throw new Error("No seller found. Create a seller account first.");
    }

    const productsWithSeller = products.map((product) => ({
      ...product,
      seller: seller._id,
    }));

    const result = await productModel.insertMany(productsWithSeller);

    console.log(`${result.length} products inserted successfully.`);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();
