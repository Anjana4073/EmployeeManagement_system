import User from "../models/User.js";
import bcrypt from 'bcrypt';
import Jwt from 'jsonwebtoken';


//user registration
export const registerUser = async (req, res) => {
    try {
        //get user details from body
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }
        //check the email is already exist
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            })
        }
        //hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //create a new user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            phone
        });
        //save new user into the mongodb
        await newUser.save();
        //send reg complete message
res.status(201).json({
    message:"user registration successfully"
})
    } catch (error) {
        res.status(500).json({
   message:"registration failed",
   error:error.message
        })
       
    }
}
//user Login
export const loginUser=async(req,res)=>{
    try{
       //take user name and passwordfrom body
       const{email,password}=req.body;
       if(!email || !password){
        return res.status(400).json({
            message:"please enter your email and password"
        })
       }
       //check for the email
       const user=await User.findOne({email});
       if(!user){
        return res.status(401).json({
            message:"Please entered the registered email"
        })
       }
       //password compare
       const ispasswordMatch= await bcrypt.compare(password,user.password);
  if(!ispasswordMatch){
    return res.status(401).json({
        message:"Please enter your correct password"
    })
  }
  //generate jwt token
  const token=Jwt.sign(
    {id:user._id},
    process.env.JWT_SECRET,
    {expiresIn:process.env.JWT_EXPIRES_IN}
  );
  //send response
  res.status(200).json({
    message:"Login successfully",
    token
  });



    }catch(error){
        res.status(500).json({
            message:"Failed to login",
            error:error.message
        })
    }
}