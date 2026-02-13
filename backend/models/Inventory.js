import mongoose from "mongoose";

const adjustmentSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
    unique: true,
  },

  changeType: {
    type: String,
    enum: ["addition", "removal", "adjustment"],
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  reason: {
    type: String,
    trim: true,
  },

  low_stock: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
    },
  ],
});

export default mongoose.model("Inventory", adjustmentSchema);
