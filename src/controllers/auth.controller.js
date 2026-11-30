import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from 'jsonwebtoken'
export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body
        const userExist = await User.findOne({ email })
        if (userExist) return res.status(400).json({ success: false, error: "User is ready exist!" })

        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = new User({
            username,
            email,
            password: hashPassword
        })
        await newUser.save()
        res.status(201).json({
            success: true,
            message: "User sign up successfully!",
            newUser
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

export const signin = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email: email })
        if (!user) return res.status(401).json({ success: false, error: "Invalid email or password" })
        const isMatchPassword = await bcrypt.compare(password, user.password)
        if (!isMatchPassword) return res.status(401).json({ success: false, error: "Invalid email or password" })

        user.password = undefined
        // generate token 
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, { expiresIn: process.env.JWT_EXPIRE })
        console.log(token)
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 1 * 24 * 60 * 60 * 1000
        })
        res.status(200).json({
            success: true,
            message: "Sign in successfully!",
            user
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}

export const singOut = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
        })
        res.status(200).json({
            success:true,
            message:"Sign out successfully!"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}