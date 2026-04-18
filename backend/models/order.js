import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    orderID:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    status:{
        type:String,
        default:"pending"
    },
    date:{
        type:Date,
        default:Date.now
    },
    item:[
        {
            productId:{
                type:String,
                required:true
            },
            name:{
                type:String,
                required:true
            },
            image:{
                type:String,
                required:true
            },
            qty:{
                type:Number,
                required:true
            },
            price:{
                type:Number,
                required:true
            }
        }
    ],
    notes:{
        type:String,
        required:false
    },
    total:{
        type:Number,
        required:true
    }
})

const Order = mongoose.model("Order",orderSchema);

export default Order;