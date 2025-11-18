const validator = require('validator')

const validate = (data)=>{

    const MandatoryFields = ["name","email","password"]
    const isAllowed = MandatoryFields.every((v)=> Object.keys(data).includes(v))

    if(!isAllowed)
    throw new Error("fields are Missing")

    if(!validator.isEmail(data.email))
    throw new Error("Please fill Valid Email Address")
    
    if(!validator.isStrongPassword(data.password))
        throw new Error("weak Password")

}

module.exports = validate