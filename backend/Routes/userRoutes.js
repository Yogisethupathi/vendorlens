const express = require("express")
const route = express.Router()
const {getUser, registerUser} = require("../Controllers/controllerUser")

//getuser
route.get("/:id" , getUser)
//registeruser
route.post("/", registerUser)




module.exports = route