import User from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const getUser = async (req, res) => {
    try {
        const users = await User.find({ username: { $ne: req.user.username } }).select('username')
        res.json(users)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
}

export const signupUser = async (req, res) => {
    try {
        const { username, password } = req.body

        const existingUser = await User.findOne({ username })

        if (existingUser) return res.status(400).json({ success: false, error: 'username already exists' })

        const hashed = await bcrypt.hash(password, 10)
        const newUser = await User.create({ username, password: hashed })
        res.status(201).json({ success: true, msg: 'user created', newUser })
        
    } catch (err) {
        res.status(500).json({ success: false, error: err.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body
        if (!username || !password) return res.status(400).json({ success: false, error: 'username and password required' })

        const user = await User.findOne({ username })
        if (!user) return res.status(404).json({ success: false, error: 'user not found' })

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ success: false, error: 'wrong password' })

        const token = jwt.sign({ id: user._id, username: user.username },
            process.env.JWT,
            { expiresIn: '1d' })
        res.status(200).json({ sucess: true, token, username })

    } catch (err) {
        res.status(500).json({ sucess: false, error: err.message })
    }
}