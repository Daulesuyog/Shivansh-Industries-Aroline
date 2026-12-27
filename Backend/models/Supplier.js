import mongoose from "mongoose";

export default mongoose.model('Supplier',
    new mongoose.Schema({
        name:{type:String, required:true},
        phone:String,
        email:String,
        materialCategory:String,
        isActive:{type:Boolean, default:true}
    }, 
{timestamps:true}
)
);