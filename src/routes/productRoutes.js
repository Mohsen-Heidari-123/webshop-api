import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";
// NYTT: importera middleware
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Öppna för alla
router.get("/", getProducts);
router.get("/:id", getProductById);

// NYTT: requireAuth står före controllern, så den körs först
router.post("/", requireAuth, createProduct);
router.put("/:id", requireAuth, updateProduct);
router.delete("/:id", requireAuth, deleteProduct);

export default router;