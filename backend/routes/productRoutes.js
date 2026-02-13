import express from "express";
import {
  listProducts,
  showCreateProduct,
  createProduct,
  showEditProduct,
  showProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, listProducts);
router.get("/create", protect, showCreateProduct);
router.post("/", protect, createProduct);
router.get("/:id/edit", protect, showEditProduct);
router.get("/:id", protect, showProduct);
router.put("/:id", protect, updateProduct);
router.delete("/:id", protect, deleteProduct);

export default router;
