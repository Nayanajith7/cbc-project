export function getCart(){
    let cartString = localStorage.getItem("cart");

    if(cartString == null){
        cartString = "[]";
        localStorage.setItem("cart", cartString);
    }

    const cart = JSON.parse(cartString);
    return cart;
}

export function addCart(product, qty){
    const cart = getCart();

    const existingProductIndex = cart.findIndex((item)=>{
        return item.productId === product.productId;
    });

    if(existingProductIndex == -1){
        cart.push({
            productId: product.productId,
            quantity: qty,
            price: product.price,
            name: product.name,
            altName: product.altName,
            image: product.image[0]
        });

        localStorage.setItem("cart", JSON.stringify(cart));

    }else{
        const newQuantity = cart[existingProductIndex].quantity + qty;

        if(newQuantity <= 0){
            const newCart = cart.filter((item,index)=>{
                return index !== existingProductIndex;
            });

            localStorage.setItem("cart", JSON.stringify(newCart));

        }else{
            cart[existingProductIndex].quantity = newQuantity;
            localStorage.setItem("cart", JSON.stringify(cart));
        }
    }
}
export function getTotal(){
    const cart=getCart();
    let total=0;
    cart.forEach((item) => {
        total+=item.quantity*item.price;
    });
    return total;
}