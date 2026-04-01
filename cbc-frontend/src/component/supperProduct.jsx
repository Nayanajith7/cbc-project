import ProductCart from "./productCart";

export default function SuperProduct() {
    return (
        <div>
            <h1>Feature this week</h1>  
            <ProductCart 
                name="Apple Laptop"
                price="$11000" 
                image="image.jpg"/>
        </div>
    )
}