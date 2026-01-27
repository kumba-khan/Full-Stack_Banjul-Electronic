import express from "express";
import {
  listCategories,
  showCreateCategory,
  createCategory,
  showEditCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", listCategories);
router.get("/create", showCreateCategory);
router.post("/", createCategory);
router.get("/:id/edit", showEditCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
