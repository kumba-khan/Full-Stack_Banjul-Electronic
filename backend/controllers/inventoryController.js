import mongoose from "mongoose";

import Product from "../models/Product.js";
import Inventory from "../models/Inventory.js";

// Show Adjust Stock Form
export const showAdjustInventory = async (req, res) => {
  try {
    const products = await Product.find().lean();
    res.render("inventory/adjust", { products });
  } catch (error) {
    console.error(error);
    res.send("Error loading products.");
  }
};

// Adjust Inventory Controller
export const adjustInventory = async (req, res) => {
  try {
    const { productId, quantity, changeType, reason } = req.body;

    // Validate required fields
    if (!productId || !quantity || !changeType) {
      req.flash(
        "error",
        "Product, quantity, and adjustment type are required.",
      );
      return res.redirect("/inventory/adjust");
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect("/inventory/adjust");
    }

    // Find existing inventory or create a new one
    let inventory = await Inventory.findOne({ product: productId });

    if (!inventory) {
      inventory = new Inventory({
        product: productId,
        quantity: 0,
        adjustments: [],
        changeType,
      });
    }

    // Ensure adjustments array exists
    if (!inventory.adjustments) inventory.adjustments = [];

    // Push new adjustment
    inventory.adjustments.push({
      changeType,
      quantity: Number(quantity),
      reason: reason || "No reason provided",
      date: new Date(),
    });

    // Update inventory quantity safely
    switch (changeType) {
      case "addition":
        inventory.quantity += Number(quantity);
        break;
      case "removal":
        inventory.quantity -= Number(quantity);
        if (inventory.quantity < 0) inventory.quantity = 0;
        break;
      case "adjustment":
        inventory.quantity = Number(quantity);
        break;
      default:
        req.flash("error", "Invalid adjustment type.");
        return res.redirect("/inventory/adjust");
    }

    // Always set changeType at top level for new or updated inventory
    inventory.changeType = changeType;

    // Save
    await inventory.save();

    req.flash(
      "success",
      `Inventory successfully ${changeType}ed by ${quantity} for product "${product.name}".`,
    );
    res.redirect("/inventory/adjust");
  } catch (err) {
    console.error(err);
    req.flash("error", "Something went wrong. Please try again.");
    res.redirect("/inventory/adjust");
  }
};

export const showLowStock = async (req, res) => {
  try {
    const lowStockItems = await Product.find({
      $expr: { $lt: ["$stockQuantity", "$lowStockThreshold"] },
    })
      .populate("category", "name")
      .lean();

    res.render("inventory/low-stock", {
      lowStockItems,
      count: lowStockItems.length,
    });
  } catch (error) {
    console.error(error);
    res.send("Error loading low stock products.");
  }
};
