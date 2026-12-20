const express = require("express")
const logger = require("./utils/logger")
require("dotenv").config({ path: "./app/.env" });
const connectDB = require("./config/db")
const vendorRoutes = require("./Routes/vendorRoutes")
const userRoutes = require("./Routes/userRoutes")
const authRoutes = require("./Routes/authRoutes")
const tenantRoutes = require("./Routes/tenantRoutes")
const app = express()
const cors = require("cors")
const PORT = process.env.PORT || 5000


// Middleware

app.use(logger);
//cors
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
// Vendor routes

app.use("/api/vendors", vendorRoutes);
app.use("/api/users",userRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/tenants", tenantRoutes);
//logger files

app.get("/", async (req, res) => {
    await logger.info("homeappi acceed.")

    res.json({
        message: "welcome you hava accessed backend"
    })
});

//db connection
const startserver = async () => {
    try {
        await connectDB()
        console.log("connected to mongodb")
    }
    catch (error) {
        console.log("error while connecting to db", error)
    }
}


//listen functon

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})

startserver()