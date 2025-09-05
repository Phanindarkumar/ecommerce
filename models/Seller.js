import mongoose from "mongoose";

const sellerSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
    brandName: { type: String, required: true },
    bio: String,
    logoUrl: String,
    coverUrl: String,
    businessInfo: {
      gstNumber: String,
      address: String,
      city: String,
      pincode: String,
    },
    settings: {
      orderAutoAccept: { type: Boolean, default: false },
      notifPrefs: { type: Object, default: {} },
    },
    qr: {
      slug: { type: String, unique: true },
      qrImageUrl: String,
    },
    metrics: {
      totalRevenue: { type: Number, default: 0 },
      totalOrders: { type: Number, default: 0 },
      rating: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Seller", sellerSchema);
