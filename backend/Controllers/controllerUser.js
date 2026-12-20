const User = require("../Models/modelUser.js")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const getUser = async(req,res) =>{
try{ 
 const user = await User.findOne({
     _id: req.params.id,
     tenantId:  req.query.tenantId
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
module.exports = {
    getUser,
}