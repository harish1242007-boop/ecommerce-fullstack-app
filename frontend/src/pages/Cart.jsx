import { useContext } from "react";

import axios from "axios";

import { CartContext } from "../context/CartContext";



function Cart(){


    const {
        cart,
        removeFromCart
    } = useContext(CartContext);



    const total = cart.reduce(

        (sum,item)=>sum + Number(item.price),

        0

    );




    const checkout = async()=>{


        if(cart.length === 0){

            alert("Cart is empty");

            return;

        }



        const userId = 1;



        const orderData = {


            user_id:userId,


            products:cart.map(item=>(

                {

                    product_id:item.id,

                    quantity:1,

                    price:item.price

                }

            )),


            total_amount:total


        };



        try{


            const response = await axios.post(

                "http://localhost:5000/api/orders",

                orderData

            );



            alert(

                response.data.message +

                " ID: " +

                response.data.orderId

            );


        }


        catch(error){


            alert(

                error.response?.data?.message ||

                "Checkout failed"

            );


        }


    };





    return (

        <div className="container">


            <h2>
                Shopping Cart
            </h2>



            {

                cart.length === 0 ?


                (

                    <p>
                        No items in cart
                    </p>

                )


                :


                cart.map(item=>(


                    <div

                    key={item.id}

                    style={{

                        background:"white",

                        padding:"15px",

                        margin:"10px",

                        borderRadius:"8px"

                    }}

                    >


                        <h3>

                            {item.name}

                        </h3>



                        <p>

                            ₹ {item.price}

                        </p>



                        <button

                        onClick={()=>removeFromCart(item.id)}

                        >

                            Remove

                        </button>


                    </div>


                ))

            }



            <h3>

                Total: ₹ {total}

            </h3>



            <button

            onClick={checkout}

            >

                Checkout

            </button>


        </div>

    );


}


export default Cart;