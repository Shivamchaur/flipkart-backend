import { Schema, model } from "mongoose";

const orderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    products: [
      {
        productId: String,
        title: String,
        price: Number,
        qty: Number
      }
    ],
    totalAmount: Number,
    address: String,
    status: { type: String, default: "Processing" }
  },
  { timestamps: true }
);

export default model("Order", orderSchema);
