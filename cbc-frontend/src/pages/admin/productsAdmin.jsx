import { useNavigate } from "react-router-dom";
import { BiEdit, BiPlus, BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Loader from "../../component/loder";

export default function ProductsAdmin(){

const [products,setProducts] = useState([]);
const [isLoading,setIsLoading] = useState(true);

useEffect(()=>{

axios.get(import.meta.env.VITE_BACKEND_URL + "/api/products")
.then((res)=>{
console.log(res.data);
setProducts(res.data);
setIsLoading(false);   // loading complete
})
.catch((err)=>{
console.log(err);
setIsLoading(false);
});

},[]);

const navigate = useNavigate();

if(isLoading){
return(
<div className="w-full flex justify-center items-center h-[300px]">
<Loader/>
</div>
);
}

return(

<div className="w-full h-full border-2">

<h1>Total Products: {products.length}</h1>

<table className="border w-full">

<thead>
<tr>
<th>Image</th>
<th>Product ID</th>
<th>Name</th>
<th>Price</th>
<th>Stock</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{products.map((product,index)=>(
<tr key={index}>

<td>
<img
src={product.image?.[0]}
alt={product.name}
className="w-[50px] h-[50px] object-cover"
/>
</td>

<td className="p-[10px]">{product.productId}</td>
<td className="p-[10px]">{product.name}</td>
<td className="p-[10px]">{product.price}</td>
<td className="p-[10px]">{product.stock}</td>

<td className="p-[10px] flex justify-center items-center gap-3">

<BiTrash
className="text-2xl text-red-500 cursor-pointer"
onClick={()=>{
const token = localStorage.getItem("token");

axios.delete(
import.meta.env.VITE_BACKEND_URL+"/api/products/"+product._id,
{
headers:{
Authorization:`Bearer ${token}`
}
}
)
.then((res)=>{
alert(res.data.message);
setProducts(products.filter((p)=>p._id !== product._id));
})
.catch((err)=>{
console.log(err);
});
}}
/>

<BiEdit
className="text-2xl text-blue-500 cursor-pointer"
onClick={()=>{
navigate("/admin/updateProducts",{state:{product}});
}}
/>

</td>

</tr>
))}

</tbody>

</table>

<Link
to="/admin/products/new"
className="fixed right-[30px] bottom-[30px] bg-black text-white p-[15px] rounded-full"
>
<BiPlus className="text-3xl"/>
</Link>

</div>

);
}