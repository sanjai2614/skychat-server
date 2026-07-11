import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import { getUser, loginUser, signupUser } from '../controllers/userContoller.js'

const router=express.Router()

router.get('/users',authMiddleware,getUser)
router.post('/signup',signupUser)
router.post('/login',loginUser)

export default router
