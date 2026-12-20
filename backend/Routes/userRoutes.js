const express = require("express")
const route = express.Router()
const {getUser} = require("../Controllers/controllerUser")

//getuser
route.get("/:id" , getUser)



module.exports = route