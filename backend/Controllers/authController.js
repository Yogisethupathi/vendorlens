const User = require("../Models/modelUser")
const Tenant = require("../Models/modelTenent")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tenent = require("../Models/modelTenent")


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "email and password required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const user = await User.findOne({ email: normalizedEmail })
        if (!user) {
            console.log("Login failed: user not found for", normalizedEmail)
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        // compare password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            console.log("Login failed: password mismatch for", normalizedEmail)
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        // verify tenant
        const tenant = await Tenant.findById(user.tenantId)
        if (!tenant || tenant.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Tenant not found or inactive"
            })
        }

        // generate jwt
        const token = jwt.sign(
            {
                id: user._id,
                userId: user._id,
                role: user.role,
                tenantId: tenant._id,
                companyName: user.companyName,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                companyName: user.companyName,
                companyEmail: user.companyEmail
            }
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getMe = async (req, res) => {
    try {
        const user = await User.findOne({
            _id: req.user.userId,
            tenantId: req.user.tenantId,
        }).select("-password")

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            })
        }

        return res.status(200).json({
            success: true,
            data: user,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

module.exports = {
    loginUser,
    getMe,
}
