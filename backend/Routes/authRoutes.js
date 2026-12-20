const express = require("express")
const route = express.Router()
const authMiddleware = require("../Middleware/authMiddleware")
const { loginUser, getMe } = require("../Controllers/authController")

// login
route.post("/login", loginUser)

// current user
route.get("/me", authMiddleware, getMe)

module.exports = route
