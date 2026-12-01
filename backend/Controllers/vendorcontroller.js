const Vendor = require("../Models/vendorModel")

//get method
const getVendor = async (req, res) => {

    try {
        const vendors = await Vendor.find()
        res.status(200).json({
            success: true,
            data: vendors
        })
    }
    catch (error) {
        res.stauts(500).json({
            success: false,
            message: error.message
        })
    }
}


//delete
const vendorDelete = async (req, res) => {
    try {
        const vendor = await Vendor.findByIdAndDelete(req.params.id)
        if (!vendor) {
            return res.status(404).json({
                succcess: false,
                message: "vendor not found"
            })
        }
        res.status(200).json({
            sucess: true,
            message: "vendor deleted successfully"
        })

    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}


//create--post
const createVendor = async (req, res) => {
    try {
        const vendor = await Vendor.create(req.body)

        res.status(201).json({
            sucess: true,
            data: vendor
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//update
const updatevendor = async (req, res) => {
    try {
        const vendor = await Vendor.findByIdAndUpdate(req.params.id,
            req.body, {
            new: true,
            runValidators: true
        }
        )
        if (!vendor) {
            return res.status(404).json({
                succcess: false,
                message: "vendor not found"
            })
        }
        res.status(200).json({
            succcess: true,
            data : vendor
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

module.exports = {
    getVendor,
    vendorDelete,
    createVendor,
    updatevendor
}
