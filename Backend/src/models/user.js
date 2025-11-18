const {Schema} = require('mongoose')
const mongoose = require('mongoose')

const UserSchema = new Schema({
    name:String,
    email:{
        type:String,
        unique:true
    },
    password:String,
    workspace:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"wrkspace"
        }
    ]
})

const User = mongoose.model("user",UserSchema)

module.exports = User