const User = require("../Models/modelUser.js")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const getUser = async(req,res) =>{
try{ 
 const user = await User.findOne({
     _id: req.params.id,
     tenantId: req.user?.tenantId || req.query.tenantId
 }).select("-password")
 if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
}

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
//post registration sign in 
const registerUser = async(req,res) =>{
    try{
 const {name,email,password,companyName,companyEmail} = req.body;

 const hasedPassword = await 
 bcrypt.hash (password, 10)

 const user = await User.create({
    name,
    email,
    password : hasedPassword,
    companyName,
    companyEmail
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
//loginuser
const loginUser = async(req,res) =>{
    try{
 const {email,password} = req.body

 const user = await User.findOne({email})

 if(!user){
    return res.status(401).json({
       success : false,  
        message:"not fond",

    })
 }

 //compare the password 
  const isMatch = await bcrypt.compare(password, user.password)
   if(!isMatch){
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }
//generate token
    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.status(200).json({
        success: true,
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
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
    registerUser,
    loginUser
}