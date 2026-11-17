import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        minLength:5
    },
    description:{
        type:String
    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"categories",
        required:true
    },
    image:{
        type:String
    }
},{timestamps})
const Post = mongoose.model("posts",postSchema)
export default Post