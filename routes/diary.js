import { Router } from 'express'
import * as auth from '../middlewares/auth.js'
import * as diary from '../controllers/diary.js'

const router = Router()

router.post('/', auth.token, diary.create)
router.get('/me', auth.token, diary.getMyHistory)
router.delete('/:id', auth.token, diary.deleteById)

export default router
