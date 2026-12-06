const User = require("../Models/modelUser.js")
const bcrypt = require("bcrypt")
///getuser

const getUser = async(req,res) =>{

    
 const user = await User.findById(req.params.id)
 if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
}
try{
    res.status(200).json({
        success: true,
        data : user
    })
    }
    catch(error){
        res.status(500).json({
            message: error.message,
            success:false
        })
    }
}   
//post
const registerUser = async(req,res) =>{
    try{
 const {name,email,password} = req.body;

 const hasedPassword = await 
 bcrypt.hash (password, 10)

 const user = await User.create({
    name,
    email,
    password : hasedPassword
 });
 res.status(201).json({
    message :"user resgistered"
 })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
    
}

module.exports = {
    getUser,
    registerUser
}