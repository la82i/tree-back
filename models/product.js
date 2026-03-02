import { Schema, model } from 'mongoose'
import cloudinary from '../cloudinary/cloudinary.js'

const schema = new Schema(
  {
    name: {
      type: String,
      required: [true, '商品名稱必填'],
      minlength: [1, '商品名稱最少 1 個字'],
      maxlength: [100, '商品名稱最多 100 個字'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, '商品價格必填'],
      min: [0, '商品價格最少 0 元'],
    },
    author: {
      type: String,
      trim: true,
      required: [true, '作者必填'],
    },
    publisher: {
      type: String,
      trim: true,
      required: [true, '出版社必填'],
    },
    description: {
      type: String,
      maxlength: [2000, '商品描述最多 2000 個字'],
      trim: true,
      required: [true, '敘述必填'],
    },
    quote: {
      type: String,
      trim: true,
    },
    moods: {
      type: [{ type: Schema.Types.ObjectId, ref: 'moods' }],
      required: [true, '商品情緒標籤必填'],
    },
    sell: {
      type: Boolean,
      default: true,
      required: [true, '商品狀態必填'],
    },
    image: {
      type: String,
      required: [true, '商品圖片必填'],
    },
  },
  {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
)

schema.virtual('imageUrl').get(function () {
  const product = this
  return cloudinary.url(product.image, { secure: true })
})

export default model('products', schema)
