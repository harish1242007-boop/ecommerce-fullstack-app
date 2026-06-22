import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";


function Login(){


    const navigate = useNavigate();


    const [formData,setFormData] = useState({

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

                "http://localhost:5000/api/auth/login",

                formData

            );


            localStorage.setItem(

                "token",

                response.data.token

            );


            localStorage.setItem(

                "role",

                response.data.role

            );


            alert(response.data.message);


            navigate("/");


        }

        catch(error){


            alert(

                error.response?.data?.message ||

                "Login failed"

            );


        }


    };



    return (

        <div className="container">


            <h2>
                Login
            </h2>



            <form onSubmit={handleSubmit}>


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

                    Login

                </button>


            </form>


        </div>

    );


}


export default Login;