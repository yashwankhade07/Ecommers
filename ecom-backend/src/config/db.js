import mongoose from "mongoose";

async function connectDB() {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}${process.env.DB_NAME}`);
        console.log("DB connected successfully!");
        
    } catch (error) {
        console.log("DB CONNECTION FAILED!");
        console.log(error);
        
    }
}

export default connectDB