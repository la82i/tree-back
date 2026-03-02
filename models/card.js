import { Schema, model } from 'mongoose'
import cloudinary from '../cloudinary/cloudinary.js'

const schema = new Schema(
  {
    name: {
      type: String,
      required: [true, '名稱必填'],
    },
    image: {
      type: String,
      required: [true, '圖片必填'],
    },
    description: {
      type: String,
      required: [true, '描述必填'],
      trim: true,
    },
    moods: [
      {
        type: Schema.Types.ObjectId,
        ref: 'moods',
        required: [true, '情緒標籤必填'],
      },
    ],
  },
  {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
)

schema.virtual('imageUrl').get(function () {
  const card = this
  return cloudinary.url(card.image, { secure: true })
})
export default model('cards', schema)
