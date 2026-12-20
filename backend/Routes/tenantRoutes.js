const express = require("express")
const route = express.Router()
const { registerTenant } = require("../Controllers/tenantController")

// Company registration
route.post("/register", registerTenant)

module.exports = route
