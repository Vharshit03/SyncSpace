const User = require('../models/user')
const Validate = require('../utils/validators')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const Register = async(req,res)=>{

    try{
        Validate(req.body)
        const {name,email,password} = req.body

        req.body.password = await bcrypt.hash(password,15)
        const user = await User.create(req.body)

        const token = jwt.sign({_id:user._id,email:user.email},process.env.JWT_KEY,{expiresIn:60*60})

        const reply = {
            Name:user.name,
            email:user.email,
            _id:user._id
        }
        res.cookie('token',token,{maxAge:60*60*1000})
        res.status(201).json({
            user:reply,
            message:"Registered Successfully"
        })
    }
    catch(err){
        res.status(400).send("Error:"+err)
    }
}

const Login = async(req,res)=>{
    try{
        const {email,password} = req.body
        if(!email)
            throw new Error("Invalid Credentials")
        if(!password)
            throw new Error("Invalid Credentials")

        const user = await User.findOne({email})
        if(!user)
            throw new Error("User does'nt exist")

        const isMatch =  bcrypt.compare(password,user.password)

        if(!isMatch)
            throw new Error("Invalid Credentials")

        const token = jwt.sign({_id:user._id,email:user.email},process.env.JWT_KEY,{expiresIn:60*60})

        const reply = {
            Name:user.name,
            email:user.email,
            _id:user._id
        }

        res.cookie('token',token,{maxAge:60*60*1000})
        res.status(201).json({
            user:reply,
            message:"logged in Successfully"
        })

    }
    catch(err){
        res.status(401).send("Error:"+err)
    }
}

const Logout = async(req,res)=>{

    try{
        const {token} = req.cookies;
        const payload = jwt.decode(token)

        await redisClient.set(`token:${token}`,'Blocked')
        await redisClient.expireAt(`token:${token}`,payload.exp)

        res.cookie('token',null,{expires:new Date(Date.now())})
        res.status(200).send("logout Successfully")
    }
    catch(err){
        res.status(401).send("Error:"+err)
    }
}

module.exports = {Register,Login,Logout}