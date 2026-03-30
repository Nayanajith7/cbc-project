//console.log("Hello World!");
import express, { json } from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import Student from "./models/student.js";
import studentRouter from "./routers/studentRouter.js";
import userRouter from "./routers/userRouter.js";
import jwt from "jsonwebtoken";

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




app.use("/users",userRouter);

const connectionString = "mongodb://localhost:27017";
mongoose.connect(connectionString).then(
    ()=>{
        console.log("DataBase Connected....")
    }
).catch(
    ()=>{
        console.log("Fail to log DB...")
    }
)

app.use("/students",studentRouter);

// // const studentSchema = new mongoose.Schema({ 
// //     name : String,
// //     age : Number,
// //     email: String,
// //     mark :Number
// // })

// // const Student =mongoose.model("student",studentSchema);


app.get("/",(req,res)=>{
    Student.find().then(
        
        (students)=>{
            res.json(students)
        }

    ).catch(()=>
    {
        res.json({
            message:"fail stech"
        })
    }
    )
}
)
   



app.post("/",(req,res)=>{
    console.log(req.body)
    const student = new Student(
        {
            name : req.body.name,
            age : req.body.age,
            email: req.body.email,
            mark : req.body.mark
        }
    )
    student.save().then(()=>
    {
        res.json(
                    {
                     message : "student saved success.."
                    }
                )
    }
    ).catch(()=>
    {
        console.log("Faild...")

    }
    )
})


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
