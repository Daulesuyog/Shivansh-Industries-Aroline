import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import {fail} from "../utils/helpers.js";

export default async function login(req,res) {
    const {email = '', password=''} = req.body || {};
    const user = await User.findOne({
        email:String(email).toLowerCase(),isActive:true
    });
    if(!user || !(await bcrypt.compare(String(password), user.password))) throw fail(401,"Wrong email or password");
    const token = jwt.sign({id:user._id},
        process.env.JWT_SECRET,
        {expiresIn:'8h'}
    );
    res.json({
        token,
        user:{name:user.name, role:user.role}
    });
}