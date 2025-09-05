import Seller from "../models/Seller.js";
import generateToken from "../utils/generateToken.js";
import bcrypt from "bcryptjs";

/**
 * @desc    Register a new seller
 * @route   POST /api/sellers/register
 * @access  Public
 */
export const registerSeller = async (req, res) => {
  try {
    const { shopName, ownerName, email, password } = req.body;

    // Check if seller already exists
    const sellerExists = await Seller.findOne({ email });
    if (sellerExists) {
      return res.status(400).json({ message: "Seller already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create seller
    const seller = await Seller.create({
      shopName,
      ownerName,
      email,
      password: hashedPassword,
    });

    if (seller) {
      res.status(201).json({
        _id: seller._id,
        shopName: seller.shopName,
        ownerName: seller.ownerName,
        email: seller.email,
        token: generateToken(seller._id, "seller"),
      });
    } else {
      res.status(400).json({ message: "Invalid seller data" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * @desc    Login seller
 * @route   POST /api/sellers/login
 * @access  Public
 */
export const loginSeller = async (req, res) => {
  try {
    const { email, password } = req.body;

    const seller = await Seller.findOne({ email });

    if (seller && (await bcrypt.compare(password, seller.password))) {
      res.json({
        _id: seller._id,
        shopName: seller.shopName,
        ownerName: seller.ownerName,
        email: seller.email,
        token: generateToken(seller._id, "seller"),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * @desc    Get seller profile
 * @route   GET /api/sellers/profile
 * @access  Private (seller only)
 */
export const getSellerProfile = async (req, res) => {
  try {
    const seller = await Seller.findById(req.user._id).select("-password");

    if (seller) {
      res.json(seller);
    } else {
      res.status(404).json({ message: "Seller not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * @desc    Update seller profile
 * @route   PUT /api/sellers/profile
 * @access  Private (seller only)
 */
export const updateSellerProfile = async (req, res) => {
  try {
    const seller = await Seller.findById(req.user._id);

    if (seller) {
      seller.shopName = req.body.shopName || seller.shopName;
      seller.ownerName = req.body.ownerName || seller.ownerName;
      seller.email = req.body.email || seller.email;

      if (req.body.password) {
        const salt = await bcrypt.genSalt(10);
        seller.password = await bcrypt.hash(req.body.password, salt);
      }

      const updatedSeller = await seller.save();

      res.json({
        _id: updatedSeller._id,
        shopName: updatedSeller.shopName,
        ownerName: updatedSeller.ownerName,
        email: updatedSeller.email,
        token: generateToken(updatedSeller._id, "seller"),
      });
    } else {
      res.status(404).json({ message: "Seller not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/**
 * @desc    Get all sellers (Admin only)
 * @route   GET /api/sellers
 * @access  Private/Admin
 */
export const getAllSellers = async (req, res) => {
  try {
    const sellers = await Seller.find({}).select("-password");
    res.json(sellers);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
