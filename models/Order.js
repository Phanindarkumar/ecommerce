import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        title: String,
        qty: Number,
        price: Number,
      },
    ],
    amounts: {
      subtotal: Number,
      tax: Number,
      shipping: Number,
      total: Number,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "packed", "out_for_delivery", "delivered", "cancelled"],
      default: "pending",
    },
    timeline: [
      {
        at: { type: Date, default: Date.now },
        status: String,
        note: String,
      },
    ],
    shippingAddress: {
      name: String,
      phone: String,
      line1: String,
      city: String,
      pincode: String,
    },
    payment: {
      method: { type: String, default: "cod" },
      status: { type: String, default: "pending" },
      txnId: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
