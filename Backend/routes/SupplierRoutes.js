import { Router } from 'express';
import * as S from '../controllers/Supplier.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();
router.get('/admin/suppliers', protect, S.list);
router.post('/admin/suppliers', protect, adminOnly, S.create);
router.patch('/admin/suppliers/:id', protect, adminOnly, S.update);
export default router;