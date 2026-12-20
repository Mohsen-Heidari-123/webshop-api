import express from "express";
import { createOrder, getMyOrders } from "../controllers/orderController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Båda kräver att man är inloggad (alla roller).
router.post("/", requireAuth, createOrder);
router.get("/my", requireAuth, getMyOrders);

export default router;