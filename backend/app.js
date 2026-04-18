import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import cors from "cors";

import userRouter from "./routers/userRouter.js";
import productRouter from "./routers/productRouter.js";
import orderRouter from "./routers/orderRouter.js";


dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
const publicRoutes = [
    { path: "/api/users", method: "POST" },       // register
    { path: "/api/users/login", method: "POST" },  // login
];

app.use((req, res, next) => {
    const isPublic = publicRoutes.some(
        (r) => req.path === r.path && req.method === r.method
    );

    if (isPublic) return next();

    const value = req.header("Authorization")

    if (value != null) {
        const token = value.replace("Bearer ", "")

        jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
            if (error || decoded == null) {
                res.status(401).json({
                    message: "Unauthorized.. token incorrect"
                })
            } else {
                req.user = decoded
                next()
            }
        })

    } else {
        next()
    }
})

app.use("/api/products", productRouter);
app.use("/api/users", userRouter);
app.use("/api/orders", orderRouter);
const connectionString = process.env.MONGO_URL;

mongoose.connect(connectionString).then(() => {
    console.log("Database Connected....")
}).catch(() => {
    console.log("Fail to connect DB...")
})

app.listen(5000, () => {
    console.log("Server is starting.. port 5000")
});