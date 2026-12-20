const express = require("express")
const route = express.Router()
const authMiddleware = require("../Middleware/authMiddleware")
const { getVendor, vendorDelete, createVendor , updatevendor} = require("../Controllers/vendorcontroller")

route.use(authMiddleware)

// Get all vendors
route.get("/", getVendor)

// Create new vendor
route.post("/", createVendor)

// Delete vendor
route.delete("/:id", vendorDelete)

// Update vendor
route.patch("/:id", updatevendor)

module.exports = route
