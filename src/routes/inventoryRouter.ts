import { Router } from 'express';
import { getAllItems, createItem, updateStock, removeItem } from '../controllers/inventoryControllers.js';
import { validateSchema } from '../middlewares/validateMiddlewares.js';
import { createItemSchema } from '../schemas/inventorySchema.js';

const router = Router();

router.get('/', getAllItems);
router.post('/', validateSchema(createItemSchema), createItem);
router.patch('/:id/stock', updateStock);
router.delete('/:id', removeItem);

export default router;