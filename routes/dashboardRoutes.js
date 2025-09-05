// routes/dashboardRoutes.js
import express from "express";
import { getSellerDashboard } from "../controllers/dashboardController.js";
import { protect, isSeller } from "../middlewares/authMiddleware.js";
import { getAdminDashboard } from "../controllers/dashboardController.js";
import { isAdmin } from "../middlewares/authMiddleware.js";


const router = express.Router();

router.get("/seller", protect, isSeller, getSellerDashboard);
router.get("/admin", protect, isAdmin, getAdminDashboard);
export default router;
