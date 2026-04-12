import { Link, Route, Routes } from "react-router-dom";
import { FaBoxArchive } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import ProductsAdmin from "./admin/productsAdmin";
import AddProductsAdmin from "./admin/addProductsAdmin";
import UpdateProducts from "./admin/updateProducts";


export default function AdminPage(){
    return(
        <div className="w-full h-screen flex ">
            <div className="w-[300px] h-full flex flex-col items-center bg-amber-200">
              <span className="text-2xl font-bold my-4">Admin Dashboard</span>
                <Link className="flex flex-row h-[60px] w-full border p-[20px] items-center text-2xl  gap-[25px]" to="/admin/products"><FaBoxArchive className="text-blue-300" /> Products</Link>
                <Link className="flex flex-row h-[60px] w-full border p-[20px] items-center text-2xl gap-[25px]" to="/admin/orders"><FaShoppingCart className="text-blue-300" />Orders</Link>
                <Link className="flex flex-row h-[60px] w-full border p-[20px] items-center text-2xl gap-[25px]" to="/admin/users"><FaUserPlus className="text-blue-300" />Users</Link>
                <Link className="flex flex-row h-[60px] w-full border p-[20px] items-center text-2xl gap-[25px]" to="/admin/settings"><IoSettingsOutline className="text-blue-300" />Settings</Link>
            </div>
            <div className="w-[calc(100%-300px)] h-full">
                <Routes path="/*">
                    <Route path="/" element={<h1>Dashboard</h1>}/>
                    <Route path= "/test" element={<h1>Test</h1>}/>
                    <Route path="/products" element={<ProductsAdmin />}/>
                    <Route path="/orders" element={<h1>Orders</h1>}/>
                    <Route path="/products/new" element={<AddProductsAdmin/>}/>
                    <Route path="/updateProducts" element={<UpdateProducts/>}/>
                </Routes>
            </div>
        </div>
    )
}
