import { useState } from "react"
import { addCart, getCart} from "../../assets/utils/cart"
import { TbTrash } from "react-icons/tb";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

export default function CheckoutPage(){
   // localStorage.setItem("cart","[]");
   const location= useLocation();
   const navigate=useNavigate();
   const [cart,setCart]=useState(location.state.item || []);
   if(location.state.item == null){
    toast.console.error("Please select item to checkout");
    
        navigate("/products")
   }
   function getTotal(){
    
    let total=0;
    cart.forEach((item) => {
        total+=item.quantity*item.price;
    });
    return total;
}
async function placeOrder(){
    const token=localStorage.getItem("token");

    if(token==null){
        toast.error("please login page..")
        navigate("/login");
        return;
    }
    const order = {
        address: "df",
        phone: "df",
        item: []
    };

    cart.forEach((item) => {
        order.item.push({
            productId: item.productId,
            qty: item.quantity
        });
    });
    try{
        await axios.post(import.meta.env.VITE_BACKEND_URL+"/api/orders",order,{
            headers:{
                Authorization: `Bearer ${token}`,
            },
    });
    toast.success("order placed...")
    navigate("/products");
    }catch(err){
        console.error(err);
        toast.error("fail to place order..")
        return;
    }
}

    return(
    <div className="w-full h-screen flex flex-col items-center py-[40px] ">
        {
        cart.map(
            (item,index)=>{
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
                                    const newCart=[...cart]
                                    newCart[index].quantity-=1;
                                    if(newCart[index].quantity<=0){
                                        newCart.splice(index,1);
                                    }
                                    setCart(newCart);
                                }
                            }> - </button>
                            <span className="mx-[10px]">{item.quantity}</span>
                            <button className="flex justify-center items-center w-[30px] bg-blue-600 text-white cursor-pointer hover:bg-blue-50" onClick={
                                ()=>{
                                    const newCart=[...cart];
                                    //json copy 
                                    //const student={name:"john",age:20};
                                    //const studentCopy={...student};
                                    newCart[index].quantity += 1; 
                                    setCart(newCart);
                                }
                            }> + </button>
                        </div>
                        <div className="w-[190px] h-full flex justify-end items-center pr-[10px]">
                            <span className="font-semibold">{(item.quantity*item.price).toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}</span>
                        </div> 
                        <button className="w-[30px] h-[30px] absolute right-[-40px] bg-red-700 rounded-full flex justify-center items-center text-white border-[2px] border-red-700 hover:bg-white hover:text-red-700 cursor-pointer" onClick={
                            ()=>{
                                const newcart =[...cart];
                                newcart.splice(index,1);
                                setCart(newcart);
                            }
                        } >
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
            <button onClick={placeOrder} className="absolute left-[10px] w-[150px] h-[50px] cursor-pointer rounded-lg shadow-2xl bg-blue-700 border-[2px] border-blue-700 text-white hover:text-blue-700 hover:bg-white">
                PlaceOrder
            </button>
        </div>
        
    </div>
    )
}