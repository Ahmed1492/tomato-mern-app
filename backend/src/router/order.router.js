import { Router } from 'express';
import adminOnly from '../middleware/adminOnly.js';
import authMiddleware from '../middleware/auth.js';
import { placeOrder, verifyOder, getUserOrders, getOrders, OrderupdateStatus, getOrderHistory } from '../controller/order.controller.js';

const router = Router();

router.post('/place', authMiddleware, placeOrder);
router.post('/verify', authMiddleware, verifyOder);
router.get('/orders', adminOnly, getOrders);
router.get('/user-orders', authMiddleware, getUserOrders);
router.get('/history', authMiddleware, getOrderHistory);
router.put('/update-status', adminOnly, OrderupdateStatus);

export default router;
