import mongoose from "mongoose";
import Seller from "../models/Seller.js";


const productSchema = new mongoose.Schema(
  {
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "Seller", required: true },
    name: { type: String, required: true },
    slug: { type: String, required: true },
    description: String,
    image: { type: String },  // ✅ single image (controller expects this)
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    sku: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true }, // ✅ renamed
    attributes: { type: Object, default: {} },
    status: { type: String, enum: ["active", "hidden"], default: "active" },
  },
  { timestamps: true }
);

// Index for search
productSchema.index({ name: "text", description: "text" });

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;

