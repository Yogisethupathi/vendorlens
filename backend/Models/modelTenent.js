const mongoose = require("mongoose")

const tenantSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true,
        },
        companyEmail: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        registrationCodeHash: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["active", "inactive", "pending"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
)

const Tenant = mongoose.model("Tenant", tenantSchema)
module.exports = Tenant
