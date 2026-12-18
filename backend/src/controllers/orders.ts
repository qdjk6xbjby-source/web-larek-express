import { randomUUID } from 'crypto';
import { RequestHandler } from 'express';
import Product from '../models/product';
import BadRequestError from '../errors/BadRequestError';

interface Order {
  items: string[];
  total: number;
}

const createOrder: RequestHandler<object, unknown, Order> = async (req, res, next) => {
  try {
    const { items, total } = req.body;
    const products = await Product.find({ _id: { $in: items } });
    if (products.length !== items.length) {
      next(new BadRequestError('Товар не найден'));
      return;
    }
    if (products.some(({ price }) => price === null || price === undefined)) {
      next(new BadRequestError('Товар не продаётся'));
      return;
    }
    const sum = products.reduce((value, product) => value + (product.price ?? 0), 0);
    if (Math.abs(sum - total) > Number.EPSILON * Math.max(1, Math.abs(sum)) * items.length) {
      next(new BadRequestError('Неверная сумма заказа'));
      return;
    }
    res.json({ id: randomUUID(), total: sum });
  } catch (error) {
    next(error);
  }
};

export default createOrder;
