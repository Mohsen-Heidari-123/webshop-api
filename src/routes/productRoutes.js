import { Router } from "express";
import { getProducts, getProductById, createProduct, deleteProduct, updateProduct } from "../controllers/productController.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", createProduct); // POST /products
router.delete("/:id", deleteProduct);  // DELETE /products/7
router.put("/:id", updateProduct); // PUT /products/3

export default router;