import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    title:{
        type:string,
        required:true
    },
    description:{
        type:string,
        required:true
    },
    catagory:{
        type:string,
        required:true
    },
    author:{
        type:string,
        required:true
    },
    image:{
        type:string,
        required:true
    },
    authorimage:{
        type:string,
        required:true
    },
    date:{
        type:Date,
        default:Date.now()
    }
})

const BlogModel= mongoose.models.blog || mongoose.model('blog',Schema)

export default BlogModel;