import multer from 'multer'
import cloudinary from '../cloudinary/cloudinary.js'
import { CloudinaryStorage } from 'multer-storage-cloudinary'
import { StatusCodes } from 'http-status-codes'

const upload = multer({
  storage: new CloudinaryStorage({
    cloudinary,
  }),
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (['image/png', 'image/jpg', 'image/jpeg'].includes(file.mimetype)) {
      callback(null, true)
    } else {
      callback(null, false)
    }
  },
})

export default (req, res, next) => {
  upload.single('image')(req, res, (error) => {
    if (error) {
      console.log(error)
      res.status(StatusCodes.BAD_REQUEST).json({
        message: '上傳失敗',
      })
    } else {
      console.log(req.file)
      next()
    }
  })
}
