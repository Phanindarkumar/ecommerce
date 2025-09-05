import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import sellerRoutes from "./routes/sellerRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import path from "path";
dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// DB Connection
connectDB();
/*console.log("authRoutes:", authRoutes);
console.log("sellerRoutes:", sellerRoutes);
console.log("productRoutes:", productRoutes);
console.log("orderRoutes:", orderRoutes);
console.log("cartRoutes:", cartRoutes);
console.log("categoryRoutes:", categoryRoutes);*/


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/sellers", sellerRoutes);
app.use("/api/products", productRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));
app.use("/api/categories", categoryRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Error Handling (simple)
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
