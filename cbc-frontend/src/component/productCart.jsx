import { Link } from "react-router-dom"

export default function ProductCart(props){
    const product=props.product
    return(
    <Link to={"/overveiw/"+product.productId} className="w-[300px] h-[400px] shrink-0 shadow-2xl rounded-2xl overflow-hidden">
         <img src={product.image[0]} className="w-full h-[275px] object-cover"/>
         <div className="w-full h-[125px] flex flex-col p-[3px]">
            <span className="text-gray-400 text-[12px]">{product.productId}</span>
            <h1 className="text-xl font-bold">{product.name}{" "}
                <span className="text-gray-500 text-[14px]">
                    {product.category}
                </span>
            </h1>
            
            <span>
                {
                product.lablledPrice > product.price?(
                <p>
                    <span className="line-through mr-[10px]">Rs: {product.lablledPrice.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})} /=</span>
                    <span>Rs: {product.price.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})} /=</span>

                </p>):(<span>{product.price.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})} /=</span>)
                }
            </span>
         
         </div>

    </Link>
    )
}