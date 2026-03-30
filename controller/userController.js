import user from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export function createUser(req,res){

    const salt = bcrypt.genSaltSync(10);
    const passwordhash = bcrypt.hashSync(req.body.password,salt);

    const userData = {
        firstName : req.body.firstName,
        lastName : req.body.lastName,
        email : req.body.email,
        password : passwordhash,
        salt:salt

    }




    const newUser =new user(userData)

    newUser.save().then(()=>{
        res.json({
            Message : "user created!.."
        })
    }).catch(()=>{
        res.json({
            Message : "use not created!..."
        })
    })
}

export function loginUser(req,res){
    const email=req.body.email
    const password=req.body.password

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

                        },"cbc 6501"
                    )

                    res.json({
                        token :token,
                        message : "login successful..."
                    })
                }else{
                    res.status(404).json({
                        message:"incorrect password..."
                
                    })
                }
            }
        }
        ).catch((user)=>
        {
            console.log("not user..")
        })

}
