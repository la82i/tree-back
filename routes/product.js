import { Router } from 'express'
import * as auth from '../middlewares/auth.js'
import * as product from '../controllers/product.js'
import upload from '../middlewares/upload.js'

const router = Router()

router.post('/', auth.token, auth.admin, upload, product.create)
router.get('/', product.get)
router.get('/all', auth.token, auth.admin, product.getAll)
router.get('/:id', product.getId)
router.patch('/:id', auth.token, auth.admin, upload, product.update)
router.get('/recommend/:moodId', product.getRecommend)
router.delete('/:id', auth.token, auth.admin, product.remove)

export default router
