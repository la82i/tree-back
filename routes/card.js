import { Router } from 'express'
import * as auth from '../middlewares/auth.js'
import upload from '../middlewares/upload.js'
import * as card from '../controllers/card.js'

const router = Router()

router.post('/', auth.token, auth.admin, upload, card.create)
router.get('/random', card.getRandom)
router.get('/all', card.getAll)
router.patch('/:id', auth.token, auth.admin, upload, card.update)
router.delete('/:id', auth.token, auth.admin, card.remove)

export default router
