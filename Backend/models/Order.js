// import mongoose from "mongoose";
// import Product from "./Product.js";
// const {ObjectId} = mongoose.Schema.Types 

// export const STATUSES =  ['New', 'Under Review', 'Quotation Sent', 'Confirmed', 'Processing', 'Dispatched', 'Delivered', 'Cancelled'];

//     const schema = new mongoose.Schema({
//     orderNumber:{type:String, unique:true},
//     customerId:{type:ObjectId, ref:'Customer', required:true},
//     contact:{customerName:String, contact:String, phone:String,email:String},
//     products:[{
//         productId:{type:ObjectId, ref:'Product', required:true},
//         productCode:String,
//         quantity:{type:Number, required:true, min:1},
//         unit: { type: String, enum: ['bottle', 'box'], default: 'bottle' },
//        bottlesPerBox: Number,
//         unitPrice: Number
//     }],
//     deliveryCity:{type:String, required:true},
//     deliveryAddress:{type:String, required:true},
//     buyerMessage:{type:String, maxlength:1000},
//     status:{type:String, enum:STATUSES, default:'New',index:true},
//     history:{type:String, by:{type:ObjectId, ref: 'User'},at:{type:Date, default:Date.Now}}
//     },
//    {timestamps:true}
// );
// schema.index({createdAt:-1});

// export default mongoose.model('Order', schema);
import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;

export const STATUSES = [
  "New",
  "Under Review",
  "Quotation Sent",
  "Confirmed",
  "Processing",
  "Dispatched",
  "Delivered",
  "Cancelled"
];

const schema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true
    },

    customerId: {
      type: ObjectId,
      ref: "Customer",
      required: true
    },

    contact: {
      customerName: String,
      contact: String,
      phone: String,
      email: String
    },

    products: [
      {
        productId: {
          type: ObjectId,
          ref: "Product",
          required: true
        },

        productCode: String,

        quantity: {
          type: Number,
          required: true,
          min: 1
        },

        unit: {
          type: String,
          enum: ["bottle", "box"],
          default: "bottle"
        },

        bottlesPerBox: Number,
        unitPrice: Number
      }
    ],

    deliveryCity: {
      type: String,
      required: true
    },

    deliveryAddress: {
      type: String,
      required: true
    },

    buyerMessage: {
      type: String,
      maxlength: 1000
    },

    status: {
      type: String,
      enum: STATUSES,
      default: "New",
      index: true
    },

    history: [
      {
        status: {
          type: String,
          enum: STATUSES
        },

        by: {
          type: ObjectId,
          ref: "User"
        },

        at: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  { timestamps: true }
);

schema.index({ createdAt: -1 });

export default mongoose.model("Order", schema);