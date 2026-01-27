import express from "express";
import {
  listProducts,
  showCreateProduct,
  createProduct,
  showEditProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/create", showCreateProduct);
router.post("/", createProduct);
router.get("/:id/edit", showEditProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
