import Diary from '../models/diary.js'
import Card from '../models/card.js'
import Product from '../models/product.js'
import { StatusCodes } from 'http-status-codes'
import validator from 'validator'

export const create = async (req, res) => {
  try {
    const { content, cardId } = req.body

    if (!content || content.trim().length === 0) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: '日記內容不能為空' })
    }

    if (!cardId || !validator.isMongoId(cardId)) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: '卡片 ID 格式錯誤' })
    }

    const card = await Card.findById(cardId)
    if (!card) {
      return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: '找不到該卡片' })
    }

    if (!card.moods || card.moods.length === 0) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: '此卡片未設定情緒標籤' })
    }

    const products = await Product.find({
      sell: true,
      moods: { $in: card.moods },
    }).limit(1)

    const productIds = products.map((p) => p._id)
    const combinedMoodSet = new Set()

    card.moods.forEach((mId) => combinedMoodSet.add(mId.toString()))

    products.forEach((product) => {
      product.moods.forEach((mId) => combinedMoodSet.add(mId.toString()))
    })
    const result = await Diary.create({
      user: req.user._id,
      content,
      card: cardId,
      moods: Array.from(combinedMoodSet),
      recommendedProducts: productIds,
    })

    const finalResult = await Diary.findById(result._id)
      .populate('card', 'name image imageUrl description')
      .populate('moods', 'name')
      .populate('recommendedProducts', 'name image imageUrl price')

    res.status(StatusCodes.CREATED).json({ success: true, result: finalResult })
  } catch (error) {
    console.error('Diary Create Error:', error)
    if (error.name === 'ValidationError') {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: '資料格式驗證失敗' })
    }
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: '伺服器錯誤，請稍後再試',
    })
  }
}

export const getMyHistory = async (req, res) => {
  try {
    const result = await Diary.find({ user: req.user._id })
      .populate('card', 'name image description imageUrl')
      .populate('moods', 'name')
      .populate('recommendedProducts', 'name image price imageUrl')
      .sort({ createdAt: -1 })

    res.status(StatusCodes.OK).json({ success: true, result })
  } catch (error) {
    console.log(error)
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, message: '獲取歷史紀錄失敗' })
  }
}

export const deleteById = async (req, res) => {
  try {
    const result = await Diary.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    })

    if (!result) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: '找不到該日記，或您無權刪除此紀錄',
      })
    }

    res.status(StatusCodes.OK).json({ success: true, message: '' })
  } catch (error) {
    console.error('Diary Delete Error:', error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: '伺服器錯誤，無法刪除紀錄',
    })
  }
}
