import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { PORT, DB_ADDRESS, ORIGIN_ALLOW } from './config';
import router from './routes';
import { requestLogger, errorLogger } from './middlewares/logger';
import errorHandler from './middlewares/errorHandler';
import Product from './models/product';

const app = express();

app.use(requestLogger);
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', ORIGIN_ALLOW);
  res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});
app.use(express.json());
app.use(express.static(path.join(__dirname, '../src/public')));
app.use(router);
app.use(errorLogger);
app.use(errorHandler);

async function start() {
  await mongoose.connect(DB_ADDRESS);
  await Product.init();
  app.listen(PORT);
}

start().catch((error: Error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
  mongoose.disconnect();
});
