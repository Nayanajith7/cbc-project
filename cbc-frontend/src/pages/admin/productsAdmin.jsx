import { BiPlus } from "react-icons/bi";
import { Link } from "react-router-dom";

export default function ProductsAdmin(){
    return(
        <div className="w-full h-full flex items-center justify-center border-[3px]">
            <h1 className="text-4xl font-bold">Products Admin Page</h1>
            <Link to="/admin/products/new" className="fixed right-[30px] bottom-[30px] text-white bg-black p-[15px] rounded-full cursor-pointer">
                <BiPlus className="text-3xl"/>
            </Link>
        </div>
    )
}