const crypto = require("crypto")
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const Tenant = require("../Models/modelTenent")
const User = require("../Models/modelUser")
//signup tenant controller 
const isNonEmptyString = (val) => typeof val === "string" && val.trim().length > 0

const registerTenant = async (req, res) => {
    const { companyName, companyEmail, name, email, password } = req.body || {}

    if (
        !isNonEmptyString(companyName) ||
        !isNonEmptyString(companyEmail) ||
        !isNonEmptyString(name) ||
        !isNonEmptyString(email) ||
        !isNonEmptyString(password)
    ) {
        return res.status(400).json({
            success: false,
            message: "All fields (companyName, companyEmail, name, email, password) are required and must be valid strings",
        })
    }

    const normalizedCompanyEmail = companyEmail.trim().toLowerCase()
    const normalizedEmail = email.trim().toLowerCase()

    const session = await mongoose.startSession()

    try {
        const existingUser = await User.findOne({ email: normalizedEmail })
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Admin email already exists",
            })
        }

        const registrationCode = crypto.randomBytes(16).toString("hex")
        const registrationCodeHash = crypto
            .createHash("sha256")
            .update(registrationCode)
            .digest("hex")

        const hashedPassword = await bcrypt.hash(password, 10)

        let createdTenant
        let createdAdmin

        await session.withTransaction(async () => {
            const tenantDocs = await Tenant.create(
                [
                    {
                        companyName: companyName.trim(),
                        companyEmail: normalizedCompanyEmail,
                        registrationCodeHash,
                        status: "active",
                    },
                ],
                { session }
            )
            createdTenant = tenantDocs[0]

            const userDocs = await User.create(
                [
                    {
                        name: name.trim(),
                        email: normalizedEmail,
                        password: hashedPassword,
                        role: "admin",
                        tenantId: createdTenant._id,
                    },
                ],
                { session }
            )
            createdAdmin = userDocs[0]
        })

        return res.status(201).json({
            success: true,
            message: "Company registered successfully",
            company: {
                id: createdTenant._id,
                name: createdTenant.companyName,
            },
            admin: {
                id: createdAdmin._id,
                name: createdAdmin.name,
                email: createdAdmin.email,
                role: createdAdmin.role,
            },
            registrationCode,
        })
    } catch (error) {
        console.error("Tenant registration error:", error.message) //error
        if (error && error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Company email or admin email already exists",
            })
        }

        if (
            error &&
            typeof error.message === "string" &&
            error.message.includes("replica set")
        ) {
            return res.status(500).json({
                success: false,
                message: "MongoDB transactions require a replica set configuration",
            })
        }

        return res.status(500).json({
            success: false,
            message: "Company registration failed",
        })
    } finally {
        await session.endSession()
    }
}

module.exports = {
    registerTenant,
}
//user ai 