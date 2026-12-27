import { Router } from 'express';
import * as I from '../controllers/InventoryController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();
router.get('/admin/inventory', protect, I.list);
router.put('/admin/inventory/:productId', protect, adminOnly, I.setStock);
export default router;