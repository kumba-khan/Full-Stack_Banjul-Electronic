import express from "express";
import {
  showAdjustInventory,
  adjustInventory,
  showLowStock,
} from "../controllers/inventoryController.js";

const router = express.Router();

router.get("/adjust", showAdjustInventory);
router.post("/adjust", adjustInventory);
router.get("/low-stock", showLowStock);

export default router;
