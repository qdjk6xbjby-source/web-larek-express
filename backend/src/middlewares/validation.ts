import { RequestHandler } from 'express';
import validator from 'validator';
import BadRequestError from '../errors/BadRequestError';

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validProduct(body: unknown) {
  if (!isObject(body)) return false;
  const { title, image, category, description, price } = body;
  return isText(title) && validator.isLength(title.trim(), { min: 2, max: 30 })
    && isObject(image) && isText(image.fileName) && isText(image.originalName)
    && isText(category)
    && (description === undefined || typeof description === 'string')
    && (price === undefined || price === null || Number.isFinite(price));
}

function validOrder(body: unknown) {
  if (!isObject(body)) return false;
  const { payment, email, phone, address, total, items } = body;
  return (payment === 'card' || payment === 'online')
    && isText(email) && validator.isEmail(email)
    && isText(phone) && isText(address) && Number.isFinite(total)
    && Array.isArray(items) && items.length > 0
    && items.every((id: unknown) => isText(id) && validator.isMongoId(id))
    && new Set(items.map((id: string) => id.toLowerCase())).size === items.length;
}

function validate(check: (body: unknown) => boolean, message: string): RequestHandler {
  return (req, _res, next) => {
    if (!check(req.body)) {
      next(new BadRequestError(message));
      return;
    }
    next();
  };
}

export const validateProduct = validate(validProduct, 'Некорректные данные товара');
export const validateOrder = validate(validOrder, 'Некорректные данные заказа');
