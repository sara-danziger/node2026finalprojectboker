import express from 'express';


import {createDonut,deleteDonut,getDonutById,getDonuts,updateDonut,getTotalPages}from "../controllers/donut.js";

const router = express.Router();

router.get('/pages', getTotalPages);//נכתוה ראשית את היותר ספציפיםmethodכאשר יש לי כמה כתובות באותו 
router.get('/:id', getDonutById);
router.get('/', getDonuts);
router.post('/', createDonut);
router.put('/:id', updateDonut);
router.delete('/:id', deleteDonut);

export default router;
