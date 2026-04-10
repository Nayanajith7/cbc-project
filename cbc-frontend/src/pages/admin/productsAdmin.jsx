import axios from "axios";
import { BiPlus, BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function ProductsAdmin(){

const [products,setProducts] = useState([]);

useEffect(()=>{// fetch products from backend
axios.get(import.meta.env.VITE_BACKEND_URL + "/api/products")
.then((res)=>{
console.log(res.data);
setProducts(res.data);
})
.catch((err)=>{
console.log(err);
});
},[]);

const navigate = useNavigate();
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
src={`${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/${product.image?.[0]}`}
alt={product.name}
className="w-[50px] h-[50px]"
/>
</td>

<td>{product.productId}</td>
<td>{product.name}</td>
<td>{product.price}</td>
<td>{product.stock}</td>
<td>
    <BiTrash className="text-2xl text-red-500 cursor-pointer"
    onClick={()=>{
        const token = localStorage.getItem("token");
        if(!token){
            alert("Please login first");
            return;
        }
        axios.delete(import.meta.env.VITE_BACKEND_URL+"/api/products/"+product._id,{
            headers:{
                "Authorization": `Bearer ${token}`
            }
        })
        .then((res)=>{
            alert(res.data.message);
            setProducts(products.filter((p)=>p._id !== product._id));
        })
        .catch((err)=>{
            console.log(err);
            alert(
                err.response?.data?.message ||
                "Failed to delete product"
            );
        });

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