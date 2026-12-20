const Vendor = require("../Models/vendorModel")

//get method
const getVendor = async (req, res) => {

    try {
        const vendors = await Vendor.find({ tenantId: req.user.tenantId })
        res.status(200).json({
            success: true,
            data: vendors
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//delete
const vendorDelete = async (req, res) => {
    try {
        const vendor = await Vendor.findOneAndDelete({
            _id: req.params.id,
            tenantId: req.user.tenantId
        })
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
        const { tenantId: _ignoredTenantId, ...vendorData } = req.body
        const vendor = await Vendor.create({
            ...vendorData,
            tenantId: req.user.tenantId
        })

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
        const { tenantId: _ignoredTenantId, ...updateData } = req.body
        const vendor = await Vendor.findOneAndUpdate(
            { _id: req.params.id, tenantId: req.user.tenantId },
            updateData,
            {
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
