import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";


function Register(){


    const navigate = useNavigate();


    const [formData,setFormData] = useState({

        name:"",

        email:"",

        password:""

    });



    const handleChange = (e)=>{


        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });


    };



    const handleSubmit = async(e)=>{


        e.preventDefault();


        try{


            const response = await axios.post(

                "http://localhost:5000/api/auth/register",

                formData

            );


            alert(response.data.message);


            navigate("/login");


        }

        catch(error){


            alert(

                error.response?.data?.message ||

                "Registration failed"

            );


        }


    };




    return (

        <div className="container">


            <h2>
                Register
            </h2>



            <form onSubmit={handleSubmit}>


                <input

                    type="text"

                    name="name"

                    placeholder="Name"

                    onChange={handleChange}

                />



                <input

                    type="email"

                    name="email"

                    placeholder="Email"

                    onChange={handleChange}

                />



                <input

                    type="password"

                    name="password"

                    placeholder="Password"

                    onChange={handleChange}

                />



                <button type="submit">

                    Register

                </button>


            </form>


        </div>

    );


}


export default Register;