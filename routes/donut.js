import express from 'express';


import { createDonut, deleteDonut, getDonutById, getDonuts, updateDonut, getTotalPages } from "../controllers/donut.js";
import { authManagerMiddleware, authMiddleware } from '../middlewares/auth.js';

const router = express.Router();

router.get('/pages', getTotalPages);//נכתוה ראשית את היותר ספציפיםmethodכאשר יש לי כמה כתובות באותו 
router.get('/:id', getDonutById);
router.get('/', getDonuts);
router.post('/', authManagerMiddleware, createDonut);
router.put('/:id', authManagerMiddleware, updateDonut);
router.delete('/:id', authManagerMiddleware, deleteDonut);
export default router;
