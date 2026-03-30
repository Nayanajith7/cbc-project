import mongoose  from "mongoose";

const studentSchema = new mongoose.Schema({
    name : String,
    age : Number,
    email: String,
    mark :Number
});

const Student =mongoose.model("student",studentSchema);

export default Student;