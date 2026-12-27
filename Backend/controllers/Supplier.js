import Supplier from '../models/Supplier.js';
import { found } from '../utils/helpers.js';

export const list = async (req, res) => res.json(await Supplier.find().sort('name'));
export const create = async (req, res) => res.status(201).json(await Supplier.create(req.body));
export const update = async (req, res) =>
  res.json(found(await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));