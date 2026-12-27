import mongoose from "mongoose";
const {ObjectId} = mongoose.Schema.Types;


export default mongoose.model('Quotation',
    new mongoose.Schema({
        quotationNumber:{type:String, required:true},
        orderId:{type:ObjectId, ref:'Order', required:true},
        items:[{
            productId:{type:ObjectId, ref:'Product'},
            quantity:{type:Number, min:1},
            unitPrice:{type:Number, min:0, required:true}
        }],
        subtotal:Number,
        taxes:{type:Number, min:0, default:0},
        freight:{type:Number, min:0, default:0},
        total:Number,
        validUntil:{type:Date,required:true},
        terms:String,
        status:{ type: String, enum: ['Draft', 'Sent', 'Accepted', 'Rejected'], default: 'Draft' },
        createdBy:{type:ObjectId, ref:'User'}
    },
  {timestamps:true}
));