import { Router } from 'express'
import * as auth from '../middlewares/auth.js'
import * as mood from '../controllers/mood.js'

const router = Router()

router.get('/', mood.getAll)
router.post('/', auth.token, auth.admin, mood.create)
router.delete('/:id', auth.token, auth.admin, mood.remove)

export default router
