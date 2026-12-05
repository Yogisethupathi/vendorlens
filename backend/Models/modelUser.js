const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true,
        sparse: true
    },
    name: {
        type: String,
        required: "yes required",
        trim: true
    },
    email: {
        type: String,
        unique: true,
        required: "yes required",
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: "yes required",
        trim: true
    },
    role: {
        type: String,
        enum: ["admin", "manager", "employee"],
        default: "employee",
        required: true
    }


}
)

const User = mongoose.model("User", userSchema)
module.exports = User;