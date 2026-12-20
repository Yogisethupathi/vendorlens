const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    try {
        // 1. Get auth header
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "No token provided",
            })
        }

        // 2. Extract token
        const token = authHeader.split(" ")[1]

        // 3. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!decoded || (!decoded.userId && !decoded.id) || !decoded.tenantId) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload",
            })
        }

        // 4. Attach user info
        req.user = {
            userId: decoded.userId || decoded.id,
            tenantId: decoded.tenantId,
            role: decoded.role,
        }

        // 5. Continue to controller
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        })
    }
}

module.exports = authMiddleware
