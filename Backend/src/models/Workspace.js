const {Schema} = require('mongoose')
const mongoose = require('mongoose')

const WorkspaceSchema = new Schema({
    name:{
        type:String,
        required:true
    },
    discription:String,
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    members:[
        {
            User:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"user"
            },
            role:{
                type:String,
                Enum:["Admin","Member"],
                default:"Member"
            }
        },
    ],
    invitation:[{
        email:String,
        status:{
            type:String,
            Enum:["Pending","Accepted","Declined"],
            default:"Pending"
        },
    },]
})

const Workspace = mongoose.model("workspace",WorkspaceSchema)

module.exports = Workspace