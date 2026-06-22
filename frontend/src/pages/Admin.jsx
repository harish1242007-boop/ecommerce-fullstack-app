import { useState } from "react";

import axios from "axios";



function Admin(){


    const [product,setProduct] = useState({

        name:"",
        description:"",
        price:"",
        image:"",
        category:""

    });




    const handleChange=(e)=>{


        setProduct({

            ...product,

            [e.target.name]:e.target.value

        });


    };





    const addProduct=async(e)=>{


        e.preventDefault();



        try{


            const response = await axios.post(

                "http://localhost:5000/api/products",

                product

            );


            alert(response.data.message);



        }


        catch(error){


            alert(

                error.response?.data?.message ||

                "Failed to add product"

            );


        }


    };





    return (

        <div className="container">


            <h2>
                Admin Dashboard
            </h2>



            <form onSubmit={addProduct}>


                <input

                name="name"

                placeholder="Product Name"

                onChange={handleChange}

                />



                <input

                name="description"

                placeholder="Description"

                onChange={handleChange}

                />



                <input

                name="price"

                placeholder="Price"

                onChange={handleChange}

                />



                <input

                name="image"

                placeholder="Image URL"

                onChange={handleChange}

                />



                <input

                name="category"

                placeholder="Category"

                onChange={handleChange}

                />



                <button>

                    Add Product

                </button>


            </form>


        </div>

    );


}


export default Admin;