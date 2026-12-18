import { RequestHandler } from 'express';
import Product from '../models/product';

export const getProducts: RequestHandler = async (_req, res, next) => {
  try {
    const items = await Product.find({});
    res.json({ items, total: items.length });
  } catch (error) {
    next(error);
  }
};

export const createProduct: RequestHandler = async (req, res, next) => {
  try {
    const { title, image, category, description, price } = req.body;
    const product = await Product.create({ title, image, category, description, price });
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};
