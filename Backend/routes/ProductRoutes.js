import express from "express";
import * as P from "../controllers/ProductContoller.js"
import {protect, adminOnly} from "../middleware/auth.js";

const router = express.Router();

router.get('/products',P.listActive);
router.get("/products/:id",P.getOne);
router.get("/admin/products", protect, P.listAll);
router.post("/admin/products", protect, adminOnly, P.create);
router.patch("/admin/products/:id", protect, adminOnly, P.update);
router.delete("/admin/products/:id", protect, adminOnly, P.deactivate);

export default router;
