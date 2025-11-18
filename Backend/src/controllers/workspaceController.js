const Workspace = require('../models/Workspace')


const CreateWorkspace = async(req,res)=>{

    try{

        const {name,discription} = req.body
        if(!name)
            throw new Error("Please fill name")

        const workspace = await Workspace.create({...req.body,owner:req.user._id})

        const reply = {
            name:workspace.name,
            discription:workspace.discription,
            owner:workspace.owner
        }
        res.status(201).json({
            workspace:reply,
            message:"Workspace created"
        })

    }
    catch(err){
        res.status(400).send("Error:"+err)
    }
}

const inviteMember = async(req,res)=>{
    try{
        const {email} = req.body
        const workspace = await Workspace.findOneAndUpdate(
            {owner:req.user_id}
            {$addToSet:{invitation:{email:email}}}
            {new:true}
        )
        
    }
    catch(err){
        res.send("Error:"+err)
    }
}

const EditWorkspace = async(req,res)=>{

    try{


    }
    catch(err){
        res.status().send("Error:"+err)
    }
}

const getallWorkspace = async(req,res)=>{

    try{

    }
    catch(err){
        res.status().send("Error:"+err)
    }
}

const removeWorkspace = async(req,res)=>{

    try{

    }
    catch(err){
        res.status().send("Error:"+err)
    }
}



