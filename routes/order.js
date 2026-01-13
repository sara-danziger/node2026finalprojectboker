import express from 'express';
import * as x from "../controllers/order.js";
import { authManagerMiddleware, authMiddleware } from '../middlewares/auth.js';

const router = express.Router();
router.get('/', authManagerMiddleware, x.getOrders);
router.post('/',authMiddleware, x.addOrder);
router.delete('/:id',authMiddleware, x.cancelOrder);
router.put('/:id/status',authManagerMiddleware ,x.updateOrderStatus); //http://localhost:3000/api/order/123456fsdgh/status -הסטטוס כאן הוא מילה קבוע הלעומת האי די שהוא פרמטר
//bodyאת הסטטוס שאליו רוצים לעדכן נשלח ב
//router.put('/:id', x.updateOrderStatus); //http://localhost:3000/api/order/123456fsdgh
router.get("/:id",authMiddleware, x.getOrderById);
router.get("/user",authMiddleware, x.getOrdersByUser);
export default router;
