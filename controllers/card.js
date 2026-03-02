import Card from '../models/card.js'
import { StatusCodes } from 'http-status-codes'
import cloudinary from '../cloudinary/cloudinary.js'

export const create = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(StatusCodes.BAD_REQUEST).json({ success: false, message: '請上傳卡片圖片' })
    }

    const result = await Card.create({
      name: req.body.name,
      description: req.body.description,
      moods: req.body.moods,
      image: req.file.filename,
    })

    res.status(StatusCodes.CREATED).json({ success: true, result })
  } catch (error) {
    console.error('新增失敗詳細資訊:', error)
    if (error.name === 'ValidationError') {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: '資料格式錯誤，請檢查必填欄位' })
    }
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}

export const getRandom = async (req, res) => {
  try {
    const result = await Card.aggregate([{ $sample: { size: 4 } }])
    const cards = await Card.populate(result, { path: 'moods', select: 'name' })

    const realCards = cards.map((card) => {
      return {
        _id: card._id,
        name: card.name,
        description: card.description,
        imageUrl: cloudinary.url(card.image, { secure: true }),
        moods: card.moods,
      }
    })
    res.status(StatusCodes.OK).json({ success: true, result: realCards })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '抽卡失敗' })
  }
}

export const getAll = async (req, res) => {
  try {
    const result = await Card.find().populate('moods', 'name')
    res.status(StatusCodes.OK).json({ success: true, result })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}
export const update = async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      description: req.body.description,
      moods: req.body.moods,
    }

    if (req.file) {
      updateData.image = req.file.filename
    }

    const result = await Card.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    })

    if (!result) {
      return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: '找不到該卡片' })
    }

    res.status(StatusCodes.OK).json({ success: true, result })
  } catch (error) {
    console.error('修改失敗詳細資訊:', error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}

export const remove = async (req, res) => {
  try {
    const card = await Card.findById(req.params.id)
    if (!card)
      return res.status(StatusCodes.NOT_FOUND).json({ success: false, message: '找不到卡片' })
    await cloudinary.uploader.destroy(card.image)
    await card.deleteOne()

    res.status(StatusCodes.OK).json({ success: true, message: '刪除成功' })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ success: false, message: '伺服器錯誤' })
  }
}
