import Order from '../models/order.js'
import Product from '../models/product.js'
import { StatusCodes } from 'http-status-codes'

export const create = async (req, res) => {
  try {
    if (req.user.cart.length === 0) {
      throw new Error('EMPTY')
    }
    const products = await Product.find({
      _id: { $in: req.user.cart.map((item) => item.product) },
      sell: false,
    })
    if (products.length > 0) {
      throw new Error('SELL')
    }
    const result = await Order.create({
      user: req.user._id,
      cart: req.user.cart,
    })
    req.user.cart = []
    await req.user.save()

    res.status(StatusCodes.CREATED).json({
      result: {
        _id: result._id,
        cart: result.cart,
        createdAt: result.createdAt,
      },
    })
  } catch (error) {
    if (error.message === 'EMPTY') {
      res.status(StatusCodes.NOT_FOUND).json({
        message: '購物車為空',
      })
    } else if (error.message === 'SELL') {
      res.status(StatusCodes.NOT_FOUND).json({
        message: '商品已下架',
      })
    } else {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        message: '伺服器錯誤',
      })
    }
  }
}

export const get = async (req, res) => {
  try {
    const result = await Order.find({ user: req.user._id })
      .populate('cart.product')
      .sort({ createdAt: -1 })
    res.status(StatusCodes.OK).json({
      result,
    })
  } catch {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: '伺服器錯誤',
    })
  }
}

export const getAll = async (req, res) => {
  try {
    const result = await Order.find()
      .populate('cart.product')
      .populate('user', 'account')
      .sort({ createdAt: -1 })
    res.status(StatusCodes.OK).json({ result })
  } catch {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: '伺服器錯誤',
    })
  }
}

export const remove = async (req, res) => {
  try {
    const result = await Order.findByIdAndDelete(req.params.id)

    if (!result) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: '找不到該訂單',
      })
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: '刪除成功',
    })
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: '伺服器錯誤',
    })
  }
}
