import { Router } from 'express';
import { getProducts, createProduct } from '../controllers/products';
import createOrder from '../controllers/orders';
import { validateOrder, validateProduct } from '../middlewares/validation';
import NotFoundError from '../errors/NotFoundError';

const router = Router();

router.get('/product', getProducts);
router.post('/product', validateProduct, createProduct);
router.post('/order', validateOrder, createOrder);
router.use((_req, _res, next) => next(new NotFoundError('Маршрут не найден')));

export default router;
