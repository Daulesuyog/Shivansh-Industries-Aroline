import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from "bcryptjs";
import connectDB from '../config/db.js';
import User from "../models/User.js";

const {ADMIN_EMAIL, ADMIN_PASSWORD} = process.env;
await connectDB();
const email = ADMIN_EMAIL.toLowerCase();
if(!(await User.exists({email}))){
    await User.create({
        name:'Admin',
        email,
        password: await bcrypt.hash(ADMIN_PASSWORD,12), role:'admin'
    });
    console.log("Admin Created");
}else{
    console.log("Admin already existed");
    await mongoose.disconnect();
}