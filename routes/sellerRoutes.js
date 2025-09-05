import express from "express";
import {
  registerSeller,
  loginSeller,
  getSellerProfile,
  updateSellerProfile,
  getAllSellers,
} from "../controllers/sellerController.js";

import { protect, isSeller, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/sellers/register
 * @desc    Register a new seller
 * @access  Public
 */
router.post("/register", registerSeller);

/**
 * @route   POST /api/sellers/login
 * @desc    Login seller and return token
 * @access  Public
 */
router.post("/login", loginSeller);

/**
 * @route   GET /api/sellers/profile
 * @desc    Get logged in seller profile
 * @access  Private (seller only)
 */
router.get("/profile", protect, isSeller, getSellerProfile);

/**
 * @route   PUT /api/sellers/profile
 * @desc    Update seller profile
 * @access  Private (seller only)
 */
router.put("/profile", protect, isSeller, updateSellerProfile);

/**
 * @route   GET /api/sellers
 * @desc    Get all sellers
 * @access  Admin only
 */
router.get("/", protect, isAdmin, getAllSellers);

export default router;
