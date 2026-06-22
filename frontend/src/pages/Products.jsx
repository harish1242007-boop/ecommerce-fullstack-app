import { useEffect, useState, useContext } from "react";

import axios from "axios";

import { CartContext } from "../context/CartContext";



function Products(){


    const [products,setProducts] = useState([]);


    const {addToCart} = useContext(CartContext);




    useEffect(()=>{


        axios.get(
            "http://localhost:5000/api/products"
        )

        .then((response)=>{

            setProducts(response.data);

        })

        .catch((error)=>{

            console.log(error);

        });



    },[]);




    return (

        <div>


            <h2 style={{
                textAlign:"center",
                margin:"30px"
            }}>

                Products

            </h2>



            <div style={{

                display:"flex",

                flexWrap:"wrap",

                justifyContent:"center",

                gap:"20px"

            }}>


            {

                products.map((product)=>(


                    <div

                    key={product.id}

                    style={{

                        width:"250px",

                        background:"white",

                        padding:"20px",

                        borderRadius:"10px",

                        boxShadow:"0 0 10px #ccc"

                    }}

                    >



                        <img

                        src={
                            product.image ||
                            "https://via.placeholder.com/250"
                        }

                        alt={product.name}

                        style={{

                            width:"100%",

                            height:"150px",

                            objectFit:"cover"

                        }}

                        />



                        <h3>

                            {product.name}

                        </h3>



                        <p>

                            {product.description}

                        </p>



                        <h3>

                            ₹ {product.price}

                        </h3>



                        <button

                        onClick={()=>addToCart(product)}

                        >

                            Add To Cart

                        </button>



                    </div>


                ))

            }


            </div>


        </div>

    );


}



export default Products;