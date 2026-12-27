import mongoose from "mongoose";

export default mongoose.model('Customer', 
    new mongoose.Schema({
        customerName:{type:String, required:true},
        contact:String,
        phone:{type:String,required:true, match:[/^[6-9]\d{9}$/, 'Invalid mobile number']},
          email: { type: String, required: true, match: [/^\S+@\S+\.\S+$/, 'Invalid email'] },
          address:String
    },
     {timestamps:true}
)
);