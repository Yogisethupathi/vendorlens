const mongoose = require("mongoose")

const vendorSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            unique: true,
            sparse: true
        },
        name: {
            type: String,
            required: [true, "Vendor name is required"],
            trim: true
        },
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },
        phone: {
            type: String,
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true
        },
        catogery: {
            type: String,
            required: [true, "Category is required"],
            trim: true
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active"
        },
        payment: {
            type: String,
            enum: ["pending", "paid", "overdue"],
            default: "pending"
        },
        totalInvoices: {
            type: Number,
            default: 0
        },
        services: {
            type: String,
            trim: true
        },
        priority: {
            type: String,
            enum: ["top", "high", "medium"],
            default: "medium"
        },
        creditlimit: {
            type: Number,
            default: 0
        },
        tenantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tenant",
            required: true,
            index: true
        }
    },
    {
        timestamps: true
    }
)

const Vendor = mongoose.model("Vendor", vendorSchema)
module.exports = Vendor