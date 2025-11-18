const User = require('../models/user')

const AuthMiddleware = async(req,res,next)=>{

    try{
        const {token}=req.cookies
        if(!token)
            throw new Error("Token does'nt exist,Please Login Again")

        const payload = jwt.verify(token,process.env.JWT_KEY)

        const {_id} = payload
        if(!_id)
            throw new Error("Id is missing")

        const user = await User.findById(_id)
        if(!user)
            throw new Error("User does'nt exist")

        const isBlocked = await redisClient.exists(`token:${token}`)
        if(isBlocked)
            throw new Error("User Invalid token")

        req.user = user;

        next()
    }
    catch(err){
        console.log("Error - user middlware:"+err)
        res.send("Error :"+err)
    }
}