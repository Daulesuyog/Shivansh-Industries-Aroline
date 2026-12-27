import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as O from '../controllers/OrderContoller.js';
import { createOrGet  } from '../controllers/BillController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.post('/orders', rateLimit({ windowMs: 60 * 60 * 1000, limit: 10 }), O.create);
router.get('/admin/stats', protect, O.stats);
router.get('/admin/orders', protect, O.list);
router.get('/admin/orders/:id', protect, O.getOne);
router.patch('/admin/orders/:id/status', protect, O.updateStatus);
router.post('/admin/orders/:id/bill', protect, createOrGet);
export default router;