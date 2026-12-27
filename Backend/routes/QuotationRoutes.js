import { Router } from 'express';
import * as c from '../controllers/Quotation.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();
router.get('/admin/quotations', protect, c.list);
router.post('/admin/quotations', protect, adminOnly, c.create);
router.patch('/admin/quotations/:id', protect, adminOnly, c.updateStatus);
export default router;