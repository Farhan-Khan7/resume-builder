import mongoose from "mongoose"

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI!);
        console.log("MongoDB connected successfully!");
        
    } catch (error) {
        console.log("Error from Database Connection " , error)
    }
}