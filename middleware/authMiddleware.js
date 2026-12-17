import jwt from "jsonwebtoken";
const authMiddleware=(req,res,next)=>{
    try{
        //get token from req header
        const authHeader=req.headers.authorization;
        //check the token exist
        if(!authHeader || !authHeader.startsWith('Bearer')){
            return res.status(401).json({
                message:"access denied...no token provided"
            })
        }

        //extract token
        const token=authHeader.split(' ')[1];
        //verify
        const decoded=jwt.verify(token,process.env.JWT_SECRET);

          // 5. Store decoded user information in request
        req.user = decoded;

        // 6. Move to next middleware or controller
        next();


    }catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token"
        });
}
}
export default authMiddleware;