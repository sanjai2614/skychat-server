import Messages from '../models/messageModel.js'

// get msg from two users
export const receiver = async (req, res) => {

    const receiver = req.params.username
    const sender = req.user?.username

    const messages = await Messages.find({
        $or: [
            { sender, receiver },
            { sender: receiver, receiver: sender }
        ]
    }).sort({ createdAt: 1 })
    res.json(messages)
}

// send msg to specific user
export const sender = async (req, res) => {
    
    const { text, receiver } = req.body || {}

    const message = await Messages.create({
        sender: req.user?.username,
        receiver,
        text
    })
    res.json(message)
}