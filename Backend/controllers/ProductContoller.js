import Product from "../models/Product.js";
import { found } from "../utils/helpers.js";

const option = {new:true, runValidators:true};

export const listActive = async (req, res) =>
  res.json(await Product.find({ isActive: true }).sort('size'));

export const listAll = async (req, res) =>
  res.json(await Product.find().sort('size'));

export const getOne = async (req,res) =>{
    res.json(found(await Product.findOne({
        _id:req.params.id,
        isActive:true
    })));
};
export const create = async (req,res)=>{
res.status(201).json(await Product.create(req.body));
}
export const update = async(req,res)=>{
    res.json(found(await Product.findByIdAndUpdate(req.params.id, req.body, option)));
}
export const deactivate = async(req,res) =>{
    res.json(found(await Product.findByIdAndDelete(
        req.params.id,{isActive:false},option
    )));
}
