import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";
// NYTT: importera båda middleware-funktionerna.
import { requireAuth, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Öppna för alla
router.get("/", getProducts);
router.get("/:id", getProductById);

// Bara för inloggade ADMIN. Funktionerna körs från vänster till höger:
// 1. requireAuth  = är token giltig?
// 2. requireAdmin = är rollen "admin"?
// 3. controllern  = gör själva jobbet
router.post("/", requireAuth, requireAdmin, createProduct);
router.put("/:id", requireAuth, requireAdmin, updateProduct);
router.delete("/:id", requireAuth, requireAdmin, deleteProduct);

export default router;