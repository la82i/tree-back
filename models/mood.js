import { Schema, model } from 'mongoose'

const schema = new Schema(
  {
    name: {
      type: String,
      required: [true, '情緒名稱必填'],
      unique: true,
      trim: true,
      minlength: [1, '情緒名稱最少 1 個字'],
    },
  },
  { versionKey: false },
)

export default model('moods', schema)
