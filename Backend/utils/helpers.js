import mongoose, { mongo } from "mongoose";

const Counter = mongoose.model('Counter',
    new mongoose.Schema({
        _id:String,
        seq:Number
    })
);

export  async function nextNumber(prefix){
    const c = await Counter.findByIdAndUpdate(prefix,
        { $inc: { seq: 1 } }, { new: true, upsert: true });
  return `${prefix}-${1000 + c.seq}`;
}

export const fail= (status,message)=> Object.assign(new Error(message), {status});
export const found=(doc) =>{ if (!doc) throw fail(404, 'Not found'); return doc; };