import mongoose from "mongoose";

const InventoryLogSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    action: { type: String, enum: ["IN", "OUT", "ADJUST"], default: "ADJUST" },
    amount: { type: Number, required: true },
    note: { type: String, default: "" },
  },
  { timestamps: true },
);

export default mongoose.model("InventoryLog", InventoryLogSchema);
