import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  currency: {
    type: String,
    enum: ["INR", "USD"],
    default: "INR",
    required: true,
  },
},

images: {
  type: [String],
  required: true,
  validate: {
    validator: (value) => value.length >= 1,
    message: "At least 1 image is required",
  },
},
category: {
  type: String,
  required: true,
  lowercase: true,
  trim: true,
 enum: [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches"
]
},
variants: [
  {
    size: {
      type: String,
      enum: ["S", "M", "L", "XL", "XXL", "Free"],
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
  },
],
seller :{
  type: mongoose.Schema.Types.ObjectId,
  ref: 'users',
  required:true
}
});


const productModel = mongoose.model("products", productSchema)
export default productModel