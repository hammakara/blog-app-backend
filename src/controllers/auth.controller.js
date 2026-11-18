import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const signup= async(req,res)=>{
    try {
        const {username ,email,password} = req.body 
        const userExist  = await User.findOne({email})
        if(userExist) return res.status(400).json({success:false,error:"User is ready exist!"})
        
        const hashPassword = await bcrypt.hash(password,10)
        const newUser = new User({
            username,
            email,
            password:hashPassword
        })
        await newUser.save()
        res.status(201).json({
            success:true,
            message:"User sign up successfully!",
            newUser
        })    
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            error:error.message
        })
    }
}