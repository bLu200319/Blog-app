import mongoose from "mongoose";

export const connectDB = async() =>{
    await mongoose.connect('mongodb+srv://blu_db_user:20675360@clusterb.wyio67h.mongodb.net/blog-app')
    console.log("DB connected");
}