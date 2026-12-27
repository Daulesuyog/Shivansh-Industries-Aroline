import mongoose from "mongoose";
const {ObjectId} = mongoose.Schema.Types;

export default mongoose.model('Inventory',
    new mongoose.Schema({
        productId:{type:ObjectId, ref:'Product', required:true, unique:true},
        quantity:{type:Number, min:0, default:0}
    },
  {timestamps:true}
)
);