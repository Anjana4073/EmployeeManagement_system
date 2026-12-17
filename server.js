import express, { urlencoded } from 'express';
import dotenv from 'dotenv';
 import cors from 'cors';
 import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js';
 import connectDB from './config/db.js';
  dotenv.config();
   
const app=express();
//middleware
app.use(cors());
app.use(express.json());
app.use(urlencoded({extended:true}));
 app.use('/api/auth',authRoutes)
app.use('/api/user', userRoutes);


//connect to mongodb
connectDB();
 //for sample test

 app.get('/',(req,res)=>{
    res.status(200).json({
        message:'Employee Management system api is running'
    })
 });

 //server
 const PORT= process.env.PORT;
 app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
 });