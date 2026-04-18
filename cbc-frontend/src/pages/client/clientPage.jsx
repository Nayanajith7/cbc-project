import { Route, Routes } from "react-router-dom";
import Headers from "../../component/header.jsx";
import HomePage from "../homePage.jsx";
import ProductPage from "./productPage.jsx";
import ProductOverview from "./productOverveiw.jsx";

import CartPage from "./cart.jsx";
import CheckoutPage from "./checkout.jsx";


export default function ClientPage() {
    return (
        <div className="w-full h-screen max-h-screen">
            <Headers />
            <div className="w-full h-[calc(100%-100px)] ">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductPage/>}/>
                    <Route path="/reveive" element={<h1>Reveive Page</h1>}/>
                    <Route path="/about" element={<h1>About Page</h1>}/>
                    <Route path="/contact" element={<h1>Contact page</h1>}/>
                    <Route path="/cart" element={<CartPage/>}/>
                    <Route path="/checkout" element={<CheckoutPage/>}/>
                    <Route path="/overveiw/:productId" element={<ProductOverview/>}/>
                    <Route path="/*" element={<h1>404 NOT FOUND!..</h1>}/>

                </Routes>
            </div>
        </div>
    );
}