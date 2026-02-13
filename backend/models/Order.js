import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    order_number: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["pending", "processing", "delivered", "cancelled"],
      default: "pending",
    },

    date: {
      type: Date,
      default: Date.now,
    },

    customer_name: {
      type: String,
      required: true,
      trim: true,
    },

    customer_phone: {
      type: String,
      required: true,
    },

    customer_email: {
      type: String,
      lowercase: true,
      trim: true,
    },

    order_items: [
      {
        product_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
        },

        unit_price: {
          type: Number,
          required: true,
        },

        sub_total: {
          type: Number,
          required: true,
        },
      },
    ],

    order_notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
