import express from "express";
import { createProduct, deleteProduct, getProductById, updateProduct } from "../controller/productController.js";
import { getProducts } from "../controller/productController.js";
const productrouter = express.Router();

productrouter.post("/", createProduct);
productrouter.get("/", getProducts);
productrouter.delete("/:productId", deleteProduct);
productrouter.put("/:productId", updateProduct);
productrouter.get("/:productId",getProductById);


export default productrouter;