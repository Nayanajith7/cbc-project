import { useState } from "react"
import { addCart, getCart, getTotal } from "../../assets/utils/cart"
import { TbTrash } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

export default function CartPage(){
   // localStorage.setItem("cart","[]");
   const navigate = useNavigate();
    const [cart,setCart]=useState(getCart());
    return(
    <div className="w-full h-screen flex flex-col items-center py-[40px] ">
        {
        cart.map(
            (item)=>{
                return(
                    <div key={item.productId} className="w-[800px] h-[100px] m-[10px] shadow-2xl flex flex-row items-center  relative">
                        <img src={item.image}className="w-[100px] h-[100px] object-cover"/>
                        <div className="w-[320px] h-full flex flex-col justify-center">
                            <span className=" font-bold ">{item.name}</span>
                            <span className="font-semibold">{item.price.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                        </div >
                        <div className="w-[190px] h-full flex flex-row justify-center items-center">
                            <button className="flex justify-center items-center w-[30px] bg-blue-600 text-white cursor-pointer hover:bg-blue-50"onClick={
                                ()=>{
                                    addCart(item,-1)
                                    setCart(getCart())
                                }
                            }> - </button>
                            <span className="mx-[10px]">{item.quantity}</span>
                            <button className="flex justify-center items-center w-[30px] bg-blue-600 text-white cursor-pointer hover:bg-blue-50" onClick={
                                ()=>{
                                    addCart(item,1)
                                    setCart(getCart())
                                }
                            }> + </button>
                        </div>
                        <div className="w-[190px] h-full flex justify-end items-center pr-[10px]">
                            <span className="font-semibold">{(item.quantity*item.price).toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                        </div> 
                        <button className="w-[30px] h-[30px] absolute right-[-40px] bg-red-700 rounded-full flex justify-center items-center text-white border-[2px] border-red-700 hover:bg-white hover:text-red-700 cursor-pointer" onClick={
                            ()=>{
                                addCart(item,-item.quantity);
                                setCart(getCart());
                            }
                        }>
                            <TbTrash className="text-xl"/>
                        </button>
                    </div>
                )
            }

            
        )

        }
        <div className="w-[800px] h-[100px] m-[10px] p-[10px] shadow-2xl flex flex-row items-center justify-end">
            <span className="font-bold text-2xl ">
                Total:{getTotal().toLocaleString("en-us",{minimumFractionDigits:2, maximumFractionDigits:2})}

            </span>
            <button className="absolute left-[10px] w-[150px] h-[50px] cursor-pointer rounded-lg shadow-2xl bg-blue-700 border-[2px] border-blue-700 text-white hover:text-blue-700 hover:bg-white" onClick={
                ()=>{
                    
                navigate("/checkout",{state: {item: cart}});
                }
            }>
                CheckOut
            </button>
        </div>
        
    </div>
    )
}