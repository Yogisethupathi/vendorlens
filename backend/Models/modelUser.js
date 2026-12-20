const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    id: {
        type: Number,
        unique: true,
        sparse: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true,
        trim: true
    },
    companyName: {
        type: String,
        trim: true
    },
    companyEmail: {
        type: String,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    
    },
    role: {
        type: String,
        enum: ["admin", "manager", "employee"],
        default: "employee",
        required: true
    },
    tenantId :{
        type : mongoose.Schema.Types.ObjectId,
        ref:"Tenant",
        required:true,
        index:true
    }
}, {
    timestamps: true
})

const User = mongoose.model("User", userSchema)
module.exports = User;