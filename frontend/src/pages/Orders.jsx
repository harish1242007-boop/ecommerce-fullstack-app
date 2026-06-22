import { useEffect, useState } from "react";

import axios from "axios";



function Orders(){


    const [orders,setOrders] = useState([]);



    useEffect(()=>{


        const userId = 1;


        axios.get(

            `http://localhost:5000/api/orders/${userId}`

        )

        .then((response)=>{


            setOrders(response.data);


        })


        .catch((error)=>{


            console.log(error);


        });



    },[]);




    return (

        <div className="container">


            <h2>
                My Orders
            </h2>



            {
                orders.length === 0 ? (

                    <p>
                        No orders found
                    </p>

                )

                :

                orders.map((order)=>(


                    <div

                    key={order.id}

                    style={{
                        border:"1px solid #ddd",
                        padding:"15px",
                        margin:"10px"
                    }}

                    >


                        <h3>
                            Order ID: {order.id}
                        </h3>


                        <p>
                            Amount: ₹ {order.total_amount}
                        </p>


                        <p>
                            Status: {order.status}
                        </p>


                        <p>
                            Date: {order.created_at}
                        </p>


                    </div>


                ))

            }


        </div>

    );


}


export default Orders;