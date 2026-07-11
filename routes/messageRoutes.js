import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import { receiver, sender } from '../controllers/messageController.js'

const router=express.Router()

router.get('/:username',authMiddleware,receiver)
router.post('/',authMiddleware,sender)

export default router