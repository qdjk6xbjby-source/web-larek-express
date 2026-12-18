import { ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';
import BadRequestError from '../errors/BadRequestError';
import NotFoundError from '../errors/NotFoundError';
import ConflictError from '../errors/ConflictError';
import ServerError from '../errors/ServerError';

function normalizeError(error: unknown) {
  if (error instanceof BadRequestError || error instanceof NotFoundError
    || error instanceof ConflictError || error instanceof ServerError) {
    return error;
  }
  if (error instanceof mongoose.Error.ValidationError
    || error instanceof mongoose.Error.CastError) {
    return new BadRequestError(error.message);
  }
  if (error instanceof mongoose.mongo.MongoServerError && error.code === 11000) {
    return new ConflictError('Товар с таким названием уже существует');
  }
  if (error instanceof SyntaxError && 'body' in error) {
    return new BadRequestError('Некорректный JSON');
  }
  return new ServerError('На сервере произошла ошибка');
}

const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  const { statusCode, message } = normalizeError(error);
  res.status(statusCode).json({ message });
};

export default errorHandler;
