import { Link } from "react-router-dom";
import { BiCart } from "react-icons/bi";

export default function Headers() {
    return (
        <header className="h-[100px] bg-blue-400 flex justify-center items-center gap-4 relative">
            <Link to="/" className="text-2xl text-white">HOME</Link>
            <Link to="/products" className="text-2xl text-white">PRODUCTS</Link>
            <Link to="/reveive" className="text-2xl text-white">Reveive</Link>
            <Link to="/contact" className="text-2xl text-white">Contact</Link>
            <Link to="/about" className="text-2xl text-white">About</Link>
            <Link to="/cart" className="absolute right-4">
                <BiCart className="text-white text-3xl ml-4"/>
            </Link>
        </header>
    );
}