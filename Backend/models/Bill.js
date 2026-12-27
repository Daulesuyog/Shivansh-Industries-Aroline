import mongoose from "mongoose";

export default mongoose.model('Bill', new mongoose.Schema({
  billNumber: { type: String, unique: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, unique: true },
  orderNumber: String,
  contact: { customerName: String, phone: String },
  address: String,
  items: [{ name: String, unit: String, bottlesPerBox: Number, quantity: Number, rate: Number, amount: Number }],
  subtotal: Number, taxes: Number, freight: Number, total: Number
}, { timestamps: true }));