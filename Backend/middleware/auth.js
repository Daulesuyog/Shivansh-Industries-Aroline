import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    try {
        const { id } = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findOne({_id:id, isActive:true});
       if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }
   
    } catch(error) {
        {req.user = null};
    }
        if (!req.user) return res.status(401).json({ message: 'Please log in'});
  next();
}

export const adminOnly = (req,res,next) =>
    req.user.role === 'admin' ? next(): res.status(403).json({message:"Admin Only"});
