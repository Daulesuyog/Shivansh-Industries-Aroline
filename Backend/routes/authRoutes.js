import express from "express";
import { rateLimit } from "express-rate-limit";
import login from "../controllers/authController.js";

const router = express.Router()


router.post('/auth/login', rateLimit({
    windowMs:15*60*1000, limit:10
}), login
);

export default router;