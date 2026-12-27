import mongoose, { mongo }  from "mongoose";
const {ObjectId} = mongoose.Schema.Types;

export default mongoose.model('Dispatch',
    new mongoose.Schema({
       orderId:{type:ObjectId, ref: 'Order', required: true},
        transporter: String, 
        trackingRef: String, 
        dispatchedAt: Date,
         deliveredAt: Date
    },
   {timestamps:true}
)
)