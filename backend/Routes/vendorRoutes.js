const express = require("express")
const route = express.Router()
const { getVendor, vendorDelete, createVendor , updatevendor} = require("../Controllers/vendorcontroller")

// Get all vendors
route.get("/", getVendor)

// Create new vendor
route.post("/", createVendor)

// Delete vendor
route.delete("/:id", vendorDelete)

// Update vendor
route.patch("/:id", updatevendor)

module.exports = route
