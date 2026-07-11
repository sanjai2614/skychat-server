import { Server } from "socket.io"

const setupSocket = (io) => {

    const userSocketMap = {}

    io.on('connection', (socket) => {
        console.log('User connected', socket.id);

        // register user's socket
        socket.on("userOnline", (username) => {
            userSocketMap[username] = socket.id;
            io.emit("onlineUsers", Object.keys(userSocketMap));
        });

        // send msg to specific receiver
        socket.on('sendMessage', (data) => {
            const receiverSocketId = userSocketMap[data.receiver]
            if (receiverSocketId) {
                io.to(receiverSocketId).emit('receiveMessage', data)
            }
            socket.emit('receiveMessage', data)
        })

        // remove user from map on disconnect
        socket.on('disconnect', () => {
            for (const [username, id] of Object.entries(userSocketMap)) {
                if (id === socket.id) {
                    delete userSocketMap[username]
                    break
                }
            }
            io.emit('onlineUsers', Object.keys(userSocketMap))
        })
    })
}

export default setupSocket
