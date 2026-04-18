import Order from "../models/order.js";
import Product from "../models/product.js";

export async function createOrder(req, res) {

    try {

        if (req.user == null) {
            return res.status(401).json({
                message: "please login to place order"
            });
        }

        const latestOrder = await Order.find().sort({ date: -1 }).limit(1);

        let orderId = "cbc00001";

        if (latestOrder.length > 0) {
            const lastOrderString = latestOrder[0].orderID;
            const lastorderidprifix = lastOrderString.replace("cbc", "");
            const lastorderIdinInt = parseInt(lastorderidprifix);
            const newOrderIdInt = lastorderIdinInt + 1;

            orderId = "cbc" + newOrderIdInt.toString().padStart(5, '0');
        }

        let total = 0;
        let items = [];

        if (req.body.item && Array.isArray(req.body.item)) {

            for (let i = 0; i < req.body.item.length; i++) {

                const orderItem = req.body.item[i];

                const product = await Product.findOne({
                    productId: orderItem.productId
                });

                if (!product) {
                    return res.status(400).json({
                        message: "Invalid product"
                    });
                }

                items[i] = {
                    productId: product.productId,
                    name: product.name,
                    image: product.image[0],
                    price: product.price,
                    qty: orderItem.qty
                };

                total += product.price * orderItem.qty;
            }

        } else {
            return res.status(400).json({
                message: "Invalid item format"
            });
        }

        const newOrder = new Order({
            orderID: orderId,
            email: req.user.email,
            name: req.user.firstName + " " + req.user.lastName,
            address: req.body.address,
            phone: req.body.phone,
            notes: req.body.notes || "",
            item: items,
            total: total
        });

        const result = await newOrder.save();

        res.json({
            message: "Order created success...",
            result
        });

    } catch (error) {
        console.error("Error creating order", error);
        res.status(500).json({
            message: "Server error"
        });
    }
}
export async function getOrder(req,res){

    if(req.user == null){
        return res.status(401).json({
            message:"Please login.."
        });
    }

    try{

        if(req.user.role === "admin"){

            const orders = await Order.find().sort({date:-1});
            return res.json(orders);

        } else {

            const orders = await Order.find({
                email:req.user.email
            }).sort({date:-1});

            return res.json(orders);
        }

    } catch(error){

        console.error(error);

        return res.status(500).json({
            message:"fail to fetch order.."
        });
    }
}