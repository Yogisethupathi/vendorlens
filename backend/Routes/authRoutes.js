const express = require("express")
const route = express.Router()
const { loginUser } = require("../Controllers/authController")

// login
route.post("/login", loginUser)

module.exports = route
