import { model, Schema } from 'mongoose';

const imageSchema = new Schema({
  fileName: { type: String, trim: true, required: [true, 'Укажите путь к изображению'] },
  originalName: { type: String, trim: true, required: [true, 'Укажите имя файла'] },
}, { _id: false });

const productSchema = new Schema({
  title: {
    type: String,
    trim: true,
    unique: true,
    required: [true, 'Укажите название товара'],
    minlength: [2, 'Минимальная длина названия — 2 символа'],
    maxlength: [30, 'Максимальная длина названия — 30 символов'],
  },
  image: { type: imageSchema, required: [true, 'Укажите изображение'] },
  category: { type: String, trim: true, required: [true, 'Укажите категорию'] },
  description: String,
  price: { type: Number, default: null },
}, { versionKey: false });

export default model('Product', productSchema);
