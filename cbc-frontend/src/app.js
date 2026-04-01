//console.log("Hello World!");
import express, { json } from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import userRouter from "./cbc-frontend/src/routers/userRouter.js";
import jwt from "jsonwebtoken";
import productrouter from "./cbc-frontend/src/routers/productRouter.js";
import dotenv from "dotenv"

dotenv.config()



const app=express();

app.use(bodyParser.json());

app.use(
    (req,res,next)=>{
        const value = req.header("Authorization")
        if(value!=null){
            const token = value.replace("Bearer ","")
            jwt.verify(token,"cbc 6501",
                (error,decoded)=>{
                    if(decoded==null){
                        res.status(404).json({
                            message:"unotherized..token incorrect"
                        })
                    }else{
                        req.user=decoded
                        next()
                    }
            }
            )
        }else{
            next()
        }

        
        //console.log(value)
        
    }
)


app.use("/api/products",productrouter);

app.use("/api/users",userRouter);

const connectionString =process.env.MONGO_URL
mongoose.connect(connectionString).then(
    ()=>{
        console.log("DataBase Connected....")
    }
).catch(
    ()=>{
        console.log("Fail to log DB...")
    }
)






app.delete("/",()=>{
    console.log("this is a delete request")
})

 

function start(){
    console.log("server start");
}

app.listen(5000,()=>{    //arrow function
    console.log("Server is starting.. port5000")
});

//app.listen(5000,start)

function orderplace(){
    console.log("order get bba");
}
