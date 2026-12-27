import mongoose, { mongo } from "mongoose";
const {ObjectId} = mongoose.Schema.Types;
export default mongoose.model('PurchaseOrder',
    new mongoose.Schema({
     supplierId:{type:ObjectId, ref:'Supplier', required:true},
     items:[{material: String, quantity: { type: Number, min: 1 }}],
     status:{type: String, enum: ['Draft', 'Sent', 'Received', 'Cancelled'], default: 'Draft'}
    },
    {timestamps:true}
)
);