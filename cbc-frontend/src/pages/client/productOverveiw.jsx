import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../component/loder";
import ImageSlider from "../../component/imageSlider";
import { addCart, getCart } from "../../assets/utils/cart";

export default function ProductOverview(){
    const params =useParams();
    const [product,setProduct] =useState(null);
    const [status,setState]=useState("loading");
    const navigate=useNavigate();
    useEffect(
        ()=>{
            if(status==="loading"){
                axios.get(import.meta.env.VITE_BACKEND_URL+`/api/products/${params.productId}`).then(
                (res)=>{
                    setProduct(res.data);
                    setState("success")
                }
            ).catch(
                (e)=>{
                    setState("error");
                }
            )
            }
        
        },[status]
    )
    return(
        <div className="w-full h-full">
            {
                status==="loading"&& <Loader/>
            }{
                status==="success"&& <div className="w-full h-full flex flex-row">
                    <div className="w-[49%] h-full flex flex-col items-center justify-center">
                        <ImageSlider images={product.image}/>
                    </div>
                    <div className="w-[49%] h-full flex flex-col  items-center pt-[50px]">
                        <h1 className="text-2xl font-bold">{product.name}
                            <span className="font-light">
                                {product.altName.join(" | ")}
                            </span>
                        </h1>
                        <p className="text-lg mt-[20px]">{product.description}</p>
                        <div className="w-full flex flex-col items-center mt-[20px]">
                            {
                                product.lablledPrice > product.price?
                                <div>
                                    <span className="text-2xl font-semibold line-through mr-[20px]">{product.lablledPrice.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                                    <span className="text-2xl font-bold">{product.price.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                                </div>:
                                <div>
                                    <span className="text-2xl font-bold text-green-500">{product.price.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                                </div>

                            }
                        </div>
                        <div className="w-full flex flex-row justify-center items-center mt-[20px] gap-[50px]">
                            <button className="w-[200px] h-[50px] cursor-pointer rounded-xl text-white shadow bg-green-600 hover:bg-green-400 hover:w-[250px]"onClick={
                                ()=>{
                                    navigate("/checkout",{state: {item:
                                        [{
                                            productId : product.productId,
                                            quantity:1,
                                            name:product.name,
                                            image:product.image[0],
                                            price:product.price
                                        }]
                                    }}

                                    )
                                }
                            }
                            onc
                            >Buy Now</button>
                            <button className="w-[200px] h-[50px] cursor-pointer rounded-xl text-white shadow bg-amber-700 hover:bg-green-400 hover:w-[250px]" onClick={

                                ()=>{
                                    addCart(product,1)
                                    toast.success("Product added...")
                                    console.log(getCart());
                                }
                            }>Add To Cart</button>
                        </div>
                    </div>
                </div>

                }
            
        </div>
    );
};