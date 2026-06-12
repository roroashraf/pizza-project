import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
    },

    customerName: String,

    phone: String,

    address: String,

    paymentMethod: String,

    items: [
      {
        id: Number,
        name: String,
        price: Number,
        quantity: Number,
      },
    ],

    total: Number,

    status: {
      type: String,
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Order ||
  mongoose.model("Order", OrderSchema);