import { Route, Routes } from "react-router-dom";
import Headers from "../../component/header.jsx";
import HomePage from "../homePage.jsx";

export default function ClientPage() {
    return (
        <div className="w-full min-h-screen flex flex-col">
            <Headers />
            <div className="flex-1">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<h1>Product Page</h1>}/>
                    <Route path="/reveive" element={<h1>Reveive Page</h1>}/>
                    <Route path="/about" element={<h1>About Page</h1>}/>
                    <Route path="/contact" element={<h1>Contact page</h1>}/>
                    <Route path="/*" element={<h1>404 NOT FOUND!..</h1>}/>

                </Routes>
            </div>
        </div>
    );
}