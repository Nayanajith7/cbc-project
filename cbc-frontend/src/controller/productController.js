import product from "../models/product.js";
import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function createProduct(req,res) {


    if(!isAdmin(req)){
        return res.status(403).json({
            message : "only admin can create product"
        })
    }


    const newProduct = new Product(req.body);
    
    try {

        const response = await newProduct.save();

        res.json({
            message : "product created!..",
            product : response
        })

    } catch (error) {

        res.json({
            message : "product not created!.."
        })

    }
}

export async function getProducts(req,res) {
    try {
        if(isAdmin(req)){
            const products = await Product.find();
            return res.json(products);
        }else{
            const products = await Product.find({isAvailable : true});
            return res.json(products);
        }
    } catch (error) {
        res.json({
            message : "product not created!.."
        })
    }
}

export async function deleteProduct(req,res) {

    if(!isAdmin(req)){
        return res.status(403).json({
            message : "only admin can delete product"
        })
        return;
    }
    try {
        const productId = req.params.productId;
        const response = await Product.deleteOne({productId : productId});
        res.json({
            message : "product deleted!.."
        })
    } catch (error) {
        res.json({
            message : "product not deleted!.."
        })
        return;
    }

}

export async function updateProduct(req,res){

    if(!isAdmin(req)){
        return res.status(403).json({
            message : "only admin can update product"
        })
        return;
    }
    const data = req.body;
    const productId = req.body.productId;
    data.productId = productId;//product id is not allowed to update but we need it to find the product
    
    try {
        const response = await Product.updateOne({productId : productId},data);
        res.json({
            message : "product updated!.."
        })
    } catch (error) {
        res.json({
            message : "product not updated!.."
        })
        return;
    }   
}

export async function getProductById(req,res){
    try{
        const productId = req.params.productId;
        const product = await Product.findOne({productId : productId});
        if(product==null){
            res.status(404).json({
                message : "product not found!.."
            })
            return;
        }
        if(isAdmin(req)){
            res.json(product);
            return;
        }else{
            if(product.isAvailable==true){
                res.json(product);
                return;
            }else{
                res.status(404).json({
                    message : "product not available!.."
                })
                return;
            }
        }
    } catch (error) {
        res.json({
            message : "product not found!.."
        })
        return;
    }
}