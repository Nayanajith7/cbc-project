import axios from "axios";
import { useEffect, useState } from "react"
import Loader from "../../component/loder";
import ProductCart from "../../component/productCart";

export default function ProductPage(){
    const [product,setProduct] =useState([]);
    const [loading,setLoading]=useState(true);

    useEffect(
        ()=>{
            if(loading){
                axios.get(import.meta.env.VITE_BACKEND_URL+"/api/products").then(
                    (res)=>{
                        setProduct(res.data);
                        setLoading(false);
                    }

                )
            }
        },
        [loading]
    )


    return(
        <div className="w-full h-full">
            {
                loading? <Loader/>:
                <div className="w-full flex flex-wrap gap-[40px] justify-center items-center">
                {
                    product.map(
                        (product)=>{
                            return(

                                    <ProductCart key={product.productId} product={product}/>
                                    
                                    
                                
                            )
                            
                            
                        }
                    )


                }

                </div>
            }
        </div>
    )
}