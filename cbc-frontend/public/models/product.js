import mongoose  from "mongoose";

const productSchema = new mongoose.Schema({
    productId : {
        type : String,
        required : true,
        unique : true
    },
    name :{
        type : String,
        required : true
    },
    altName :{
        type : [String],
        default : []
    },
    lablledPrice :{
        type : Number,
        required : true
    },
    price :{
        type : Number,
        required : true
    },
    image :{
        type : [String],
        default : ["/default.png"]
    },
    description:{
        type : String,
        required : true
    },
    stock :{
        type : Number,
        required : true
    },
    isAvailable :{
        type : Boolean,
        default : true 
    },
    category :{
        type : String,
        required : true,
        default :"cosmatics"
    }
        


})

const product = mongoose.model("product",productSchema);
export default product;