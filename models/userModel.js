import mongoose from "mongoose";

const userScheme = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
},
    { timestamps: true }
)

export default mongoose.model('users', userScheme)