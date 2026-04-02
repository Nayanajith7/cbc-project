import user from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config()
export function createUser(req,res){

    const salt = bcrypt.genSaltSync(10);
    const passwordhash = bcrypt.hashSync(req.body.password,salt);

    // if(req.body.role == "admin"){
    //     if(user.req.body.role != "admin"){
    //         return res.status(403).json({
    //             message : "only admin can create admin user"
    //         })
    //     }
    // }
    const userData = {
        firstName : req.body.firstName,
        lastName : req.body.lastName,
        email : req.body.email,
        role : req.body.role,
        password : passwordhash,
        salt:salt

    }




    const newUser =new user(userData
    )

    newUser.save().then(()=>{
        res.json({
            Message : "user created!.."
        })
    }).catch((err)=>{
        console.log("User creation error:", err)
        res.status(500).json({
            Message : "User not created!",
            error: err.message
        })
    })
}

export function loginUser(req,res){
    const email=req.body.email
    const password=req.body.password

    console.log("Login attempt for email:", email)
    console.log("DB Name:", user.db.name)
    console.log("Collection:", user.collection.name)

    // Debug: list all users in DB
    user.find({}).then((allUsers) => {
        console.log("All users in DB:", allUsers.map(u => u.email))
    })

    user.findOne({
        email : email
    }).then(
        (user)=>{
            if(user == null){
                res.status(404).json({
                    message : "user not found.."
                })
            
            }else{
                const isPasswordCorrect = bcrypt.compareSync(password,user.password);
                if(isPasswordCorrect==true){

                    const token =jwt.sign(
                        {
                            firstName:user.firstName,
                            lastName:user.lastName,
                            email :user.email,
                            role:user.role,
                            isBlock:user.isBlock,
                            isemailVarify:user.isemailValid,
                            image:user.image

                        },
                        process.env.JWT_SECRET,
                        { expiresIn: "1d" }
                    )

                    res.json({
                        token :token,
                        message : "login successful...",
                        role : user.role,

                    })
                }else{
                    res.status(404).json({
                        message:"incorrect password..."
                
                    })
                }
            }
        }
        ).catch((err)=>
        {
            console.log("DB error during login:", err)
            res.status(500).json({
                message: "Internal server error",
                error: err.message
            })
        })

}

export function isAdmin(req){
    if(req.user == null ){
       return false;
          
    }
    if(req.user.role === "admin"){
        return true;
    }else{
        return false;
    }
}
