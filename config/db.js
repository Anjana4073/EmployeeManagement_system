import mongoose from 'mongoose';
import dotenv from 'dotenv';
//it help environment variables that stored in the mongodb
dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
     console.log("MonogoDB connect successfully");
    } catch (error) {
        console.log("Failed to connect MongoDB:", error.message);
    }
}

export default connectDB;