import express from "express";
import Student from "../models/student.js";
import getStudents, { createStudent } from "../controller/studentController.js";
const studentRouter =express.Router();

studentRouter.get("/",getStudents);
studentRouter.post("/",createStudent)

// studentRouter.get("/",(req,res)=>{
//     Student.find().then(
        
//         (students)=>{
//             res.json(students)
//         }

//     ).catch(()=>
//     {
//         res.json({
//             message:"fail stech"
//         })
//     }
//     )
// }
// );

// studentRouter.post("/",(req,res)=>{
//     console.log(req.body)
//     const student = new Student(
//         {
//             name : req.body.name,
//             age : req.body.age,
//             email: req.body.email,
//             mark : req.body.mark
//         }
//     )
//     student.save().then(()=>
//     {
//         res.json(
//                     {
//                      message : "student saved success.."
//                     }
//                 )
//     }
//     ).catch(()=>
//     {
//         console.log("Faild...")

//     }
//     )
// });
export default studentRouter;