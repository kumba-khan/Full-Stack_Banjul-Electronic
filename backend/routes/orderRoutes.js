import express from "express";

import {
  listOrders,
  showCreateOrder,
  createOrder,
  showOrder,
  showEditOrder,
  updateOrder,
  // updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

const router = express.Router();

router.get("/", listOrders);
router.get("/create", showCreateOrder);
router.post("/create", createOrder);
router.get("/:id", showOrder);
router.get("/:id/edit", showEditOrder);
router.put("/:id/edit", updateOrder);

router.delete("/:id", deleteOrder);

export default router;
