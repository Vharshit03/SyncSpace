const express = require('express')
const app = express();
require('dotenv').config()
const main = require('./configs/db')
const redisClient = require('./configs/redis');
const cookieParser = require('cookie-parser');
const UserRouter = require('./routes/user')

app.use(express.json())
app.use(cookieParser())

app.use('/user',UserRouter)


const InitializeConnection  = async()=>{

    try{

        await Promise.all([main(),redisClient.connect()])
        console.log('redis and mongodb connected')

        app.listen(process.env.PORT_NUMBER,()=>{
            console.log("Listening at Port Number:",process.env.PORT_NUMBER)
        })
    }
    catch(err){
        console.log("Error:"+err)
    }
}

InitializeConnection()

