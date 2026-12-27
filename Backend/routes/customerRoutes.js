import { Router } from 'express';
import * as c from '../controllers/CustomerController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/admin/customers', protect, c.list);
router.get('/admin/customers/:id', protect, c.getOne);
export default router;