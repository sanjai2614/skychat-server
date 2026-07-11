import express from 'express'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import messageRoutes from './routes/messageRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/', authRoutes)
app.use('/messages', messageRoutes)

export default app