import Mood from '../models/mood.js'
import { StatusCodes } from 'http-status-codes'

export const create = async (req, res) => {
  try {
    const result = await Mood.create(req.body)
    res.status(StatusCodes.OK).json({
      success: true,
      result,
    })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}

export const remove = async (req, res) => {
  try {
    await Mood.findByIdAndDelete(req.params.id)
    res.status(StatusCodes.OK).json({ success: true, message: '刪除成功' })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}

export const getAll = async (req, res) => {
  try {
    const result = await Mood.find()
    res.status(StatusCodes.OK).json({ success: true, result })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}
