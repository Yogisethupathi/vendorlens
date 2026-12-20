const express = require("express")
const route = express.Router()
const {getUser, registerUser,loginUser} = require("../Controllers/controllerUser")

//getuser
route.get("/:id" , getUser)
//registeruser
route.post("/register", registerUser)
//loginUser
route.post("/login", loginUser)



module.exports = route