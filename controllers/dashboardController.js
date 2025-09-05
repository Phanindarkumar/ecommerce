// controllers/dashboardController.js
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";


export const getSellerDashboard = async (req, res) => {
  try {
    const sellerId = req.user._id; // from auth middleware

    // Total Orders
    const totalOrders = await Order.countDocuments({ sellerId });

    // Pending Orders
    const pendingOrders = await Order.countDocuments({
      sellerId,
      status: { $in: ["pending", "confirmed"] },
    });

    // Completed Orders
    const completedOrders = await Order.countDocuments({
      sellerId,
      status: { $in: ["delivered", "completed"] },
    });

    // Total Revenue from completed orders
    const revenueOrders = await Order.find({
      sellerId,
      status: { $in: ["delivered", "completed"] },
    });

    const totalRevenue = revenueOrders.reduce((sum, order) => sum + order.amounts.total, 0);

    // Products count
    const totalProducts = await Product.countDocuments({ sellerId });

    // Out-of-stock products
    const outOfStock = await Product.countDocuments({ sellerId, stock: 0 });

    res.json({
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue,
      totalProducts,
      outOfStock,
    });
  } catch (err) {
    console.error("Seller Dashboard Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
export const getAdminDashboard = async (req, res) => {
  try {
    // Total Orders
    const totalOrders = await Order.countDocuments();

    // Pending Orders
    const pendingOrders = await Order.countDocuments({
      status: { $in: ["pending", "confirmed"] },
    });

    // Completed Orders
    const completedOrders = await Order.countDocuments({
      status: { $in: ["delivered", "completed"] },
    });

    // Total Revenue from completed orders
    const revenueOrders = await Order.find({
      status: { $in: ["delivered", "completed"] },
    });

    const totalRevenue = revenueOrders.reduce(
      (sum, order) => sum + order.amounts.total,
      0
    );

    // Total users
    const totalUsers = await User.countDocuments({ role: "user" });

    // Total sellers
    const totalSellers = await User.countDocuments({ role: "seller" });

    // Total products
    const totalProducts = await Product.countDocuments();

    // Out-of-stock products
    const outOfStock = await Product.countDocuments({ stock: 0 });

    res.json({
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue,
      totalUsers,
      totalSellers,
      totalProducts,
      outOfStock,
    });
  } catch (err) {
    console.error("Admin Dashboard Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
