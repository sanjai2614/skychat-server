import dotenv from 'dotenv'
dotenv.config()
import http from 'http'
import { Server } from 'socket.io'
import connectDb from './config/db.js'
import app from './app.js'
import setupSocket from './socket/socket.js'

const httpServer = http.createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: process.env.FRONTEND_URL,
        methods: ['GET', 'POST'],
        credentials: true
    }
})

connectDb()

setupSocket(io)

const port = 3000

httpServer.listen(port, () => console.log('server running', port))