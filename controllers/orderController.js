// controllers/orderController.js
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// =========================
// Create Order from Cart or Items
// =========================
export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, payment } = req.body;
    const userId = req.user._id; // from auth middleware

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    let subtotal = 0;
    let sellerId = null;
    const orderItems = [];

    // Build order items, check stock, and calculate totals
    for (let item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }

      const qty = item.qty || 1;

      // Check stock
      if (product.stock < qty) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }

      // Deduct stock
      product.stock -= qty;
      await product.save();

      if (!sellerId) sellerId = product.sellerId || product.seller;

      subtotal += qty * product.price;

      orderItems.push({
        productId: product._id,
        title: product.name,
        qty,
        price: product.price,
      });
    }

    const tax = subtotal * 0.1; // 10% tax
    const shipping = 50; // flat shipping
    const total = subtotal + tax + shipping;

    const newOrder = new Order({
      userId,
      sellerId,
      items: orderItems,
      amounts: { subtotal, tax, shipping, total },
      shippingAddress,
      payment: payment || { method: "cod", status: "pending" }, // default COD
      status: "pending",
      timeline: [{ status: "pending", note: "Order created" }],
    });

    await newOrder.save();

    // Optional: clear the user's cart here if needed
    // await Cart.findOneAndUpdate({ user: userId }, { items: [] });

    res.status(201).json(newOrder);
  } catch (err) {
    console.error("Order Creation Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// =========================
// Get All Orders (Admin only)
// =========================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email role")
      .populate("sellerId", "name email role")
      .populate("items.productId", "name image price");
    res.json(orders);
  } catch (err) {
    console.error("Get All Orders Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// =========================
// Get Orders for Logged-in User
// =========================
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate("items.productId", "name image price");
    res.json(orders);
  } catch (err) {
    console.error("Get User Orders Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// =========================
// Get Orders for Logged-in Seller
// =========================
export const getSellerOrders = async (req, res) => {
  try {
    const user = req.user;

    // Ensure logged-in user is a seller
    if (!user || user.role !== "seller") {
      return res.status(403).json({ message: "Seller access only" });
    }

    // Fetch orders where sellerId matches logged-in user's _id
    const orders = await Order.find({ sellerId: user._id })
      .populate("userId", "name email")
      .populate("items.productId", "name image price");

    res.json(orders);
  } catch (err) {
    console.error("Get Seller Orders Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// =========================
// Update Order Status (Admin/Seller)
// =========================
// controllers/orderController.js
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const allowedStatuses = ["pending", "confirmed", "shipped", "delivered", "completed", "cancelled"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // Prevent skipping steps
    const currentIndex = allowedStatuses.indexOf(order.status);
    const nextIndex = allowedStatuses.indexOf(status);
    if (nextIndex < currentIndex) {
      return res.status(400).json({ message: `Cannot move back from ${order.status} to ${status}` });
    }

    // Update status
    order.status = status;
    order.timeline.push({ status, note: note || `Status updated to ${status}` });

    await order.save();

    res.json(order);
  } catch (err) {
    console.error("Update Order Status Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

