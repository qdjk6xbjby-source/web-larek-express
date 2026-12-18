import { appendFile } from 'fs';
import { ErrorRequestHandler, RequestHandler } from 'express';

function log(file: string, data: object) {
  const line = JSON.stringify({ time: new Date().toISOString(), ...data });
  appendFile(file, `${line}\n`, (error) => {
    if (error) process.stderr.write(`${error.message}\n`);
  });
}

export const requestLogger: RequestHandler = (req, res, next) => {
  const { method, path } = req;
  res.on('finish', () => {
    log('request.log', { method, path, status: res.statusCode });
  });
  next();
};

export const errorLogger: ErrorRequestHandler = (error: unknown, req, res, next) => {
  const message = error instanceof Error ? error.message : 'Неизвестная ошибка';
  res.on('finish', () => {
    log('error.log', { method: req.method, path: req.path, status: res.statusCode, message });
  });
  next(error);
};
