import jwt from 'jsonwebtoken'

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]
    if (!token) return res.status(401).json({ sucess: false, error: 'token not found' })

    try {
        const decoded = jwt.verify(token, process.env.JWT)
        req.user = decoded
        next()
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message })
    }
}

export default authMiddleware