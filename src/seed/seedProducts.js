import mongoose from "mongoose";
import connectToDb from "../config/db.js";
import userModel from "../model/auth.model.js";
import productModel from "../model/products.model.js";

const clothingCategories = [
  "mens-shirts",
  "mens-shoes",
  "womens-dresses",
  "womens-shoes",
  "tops",
  "womens-bags",
];

const clothingSizes = ["S", "M", "L", "XL", "XXL"];

const seedAllProducts = async () => {
  try {
    await connectToDb();

    const seller = await userModel.findOne({ role: "seller" }).select("_id");
    if (!seller) {
      throw new Error("No seller found. Create a seller account first.");
    }

    const response = await fetch("https://dummyjson.com/products?limit=0");
    const data = await response.json();

    console.log(`Fetched ${data.products.length} products from DummyJSON.`);

    const productsWithSeller = data.products.map((product) => {
      const isClothing = clothingCategories.includes(product.category);

      const variants = isClothing
        ? clothingSizes.map((size) => ({
            size,
            stock: Math.floor(Math.random() * 26) + 5,
          }))
        : [{ size: "Free", stock: product.stock || 10 }];

      return {
        title: product.title,
        description: product.description,
        price: {
          amount: Math.round(product.price * 80),
          currency: "INR",
        },
        images:
          product.images && product.images.length > 0
            ? product.images
            : [product.thumbnail],
        category: product.category,
        variants,
        seller: seller._id,
      };
    });

    // Purane products delete karna ho toh (optional)
    // await productModel.deleteMany({});

    const result = await productModel.insertMany(productsWithSeller);
    console.log(`${result.length} products inserted successfully.`);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedAllProducts();