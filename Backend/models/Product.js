import mongoose from "mongoose";

export default mongoose.model('Product',
    new mongoose.Schema({
        productName:{type:String, required:true},
        size:{type:String, required:true, unique:true},
        productCode:{type:String,required:true,unique:true},
        description:String,
        imageUrl:String,
        price:{type:Number, min:0, default:null},
        boxPrice: { type: Number, min: 0, default: null },
         minimumOrderQuantity: { type: Number, min: 1, default: null },
        isActive:{type:Boolean, default:true}
    },
     {timestamps:true}
)
);