import express from "express";
import {
  createOrder,
  getAllOrders,
  getUserOrders,
  getSellerOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { protect, isAdmin, isSeller,authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create order (user only)
router.post("/", protect, createOrder);

// Get all orders (admin only)
router.get("/", protect, isAdmin, getAllOrders);

// Get logged-in user's orders
router.get("/my", protect, getUserOrders);

// Get seller orders
router.get("/seller", protect, isSeller, getSellerOrders);

// Update order status (seller/admin)
router.put("/:id/status", protect, authorizeRoles("admin", "seller"), updateOrderStatus);

export default router;
