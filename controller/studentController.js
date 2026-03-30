


export function getStudents(req,res){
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


export function createStudent (req,res){ 
    if(req.user == null){
        res.status(403).json({
            message:"please login create a student"
        })
        return;
    }if(req.user.role != "admin"){
        res.status(403).json(
            {
                message:"please login an admin"
            }
        )
        return;
    }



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
};