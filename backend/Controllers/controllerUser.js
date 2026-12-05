const User = require("../Models/modelUser.js")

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


module.exports = {
    getUser
}