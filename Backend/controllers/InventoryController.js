import Inventory from '../models/Inventory.js';
import Product from '../models/Product.js';
import { found, fail } from '../utils/helpers.js';

export const list = async (req, res) => res.json(await Inventory.find().populate('productId', 'productName size'));

export async function setStock(req, res) {
  const quantity = Number(req.body?.quantity);
  if (!Number.isInteger(quantity) || quantity < 0) throw fail(400, 'Quantity must be 0 or more');
  const product = found(await Product.findById(req.params.productId));
  res.json(await Inventory.findOneAndUpdate({ productId: product._id }, { quantity }, { new: true, upsert: true }));
}