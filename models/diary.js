import { Schema, model } from 'mongoose'

const schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'users',
      required: [true, '使用者必填'],
    },
    content: {
      type: String,
      required: [true, '內容必填'],
      maxlength: [1000, '內容最多 1000 字'],
    },
    card: {
      type: Schema.Types.ObjectId,
      ref: 'cards',
      required: [true, '關聯卡片必填'],
    },
    moods: [
      {
        type: Schema.Types.ObjectId,
        ref: 'moods',
      },
    ],

    recommendedProducts: [
      {
        type: Schema.Types.ObjectId,
        ref: 'products',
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
export default model('diaries', schema)
