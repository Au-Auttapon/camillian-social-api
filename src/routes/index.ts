import express from "express";
import authRoutes from "./auth";
// import { authMiddleware } from "../middlewares/authMiddleware";

const routes = express.Router();

// --- Public routes ---
// login / register ไม่ต้องตรวจ token
routes.use("/auth", authRoutes);

// --- Protected routes ---
// ตัวอย่าง: /product/account
// routes.use("/product/account", authMiddleware, accountProductRoute);

export default routes;
