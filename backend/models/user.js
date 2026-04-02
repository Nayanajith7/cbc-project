import mongoose from "mongoose";

 const userSchema = new mongoose.Schema({//user schema
    firstName : {
        type : String,
        required : true // aniwaren thibiya yuthui enter kala
    },
    lastName : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    phone : {
        type : String,
        default : "not given"
    },
    isBlock : {
        type : Boolean,
        default : false
    },
    role : {
        type : String,
        default : "user"
    }, //admin or customer

    isemailValid : {
        type : Boolean,
        default :false
    },
    image :{
        type : String,
        default : "https://tse4.mm.bing.net/th/id/OIP.9_MptOLxjJEGSGukPt9FWQHaHa?pid=Api&h=220&P=0"
    },
    salt : String
 });

 const user = mongoose.model("users",userSchema);
 export default user;