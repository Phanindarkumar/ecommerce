// routes/cartRoutes.js
import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";
import { protect, isUser } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All cart routes require authentication as a user
router.get("/", protect, isUser, getCart);
router.post("/", protect, isUser, addToCart);
router.delete("/:productId", protect, isUser, removeFromCart);
router.delete("/", protect, isUser, clearCart);

export default router;
