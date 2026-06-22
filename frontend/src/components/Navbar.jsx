import { Link, useNavigate } from "react-router-dom";


function Navbar(){


    const navigate = useNavigate();


    const role = localStorage.getItem("role");



    const logout = ()=>{


        localStorage.removeItem("token");

        localStorage.removeItem("role");


        navigate("/login");


        window.location.reload();


    };



    return (

        <nav style={{
            padding:"15px",
            background:"#2563eb"
        }}>


            <Link

            to="/"

            style={{
                color:"white",
                marginRight:"20px"
            }}

            >
                Products

            </Link>



            <Link

            to="/cart"

            style={{
                color:"white",
                marginRight:"20px"
            }}

            >
                Cart

            </Link>



            <Link

            to="/orders"

            style={{
                color:"white",
                marginRight:"20px"
            }}

            >
                Orders

            </Link>



            {
                role === "admin" &&

                <Link

                to="/admin"

                style={{
                    color:"white",
                    marginRight:"20px"
                }}

                >

                    Admin

                </Link>

            }



            <Link

            to="/login"

            style={{
                color:"white",
                marginRight:"20px"
            }}

            >

                Login

            </Link>



            <Link

            to="/register"

            style={{
                color:"white",
                marginRight:"20px"
            }}

            >

                Register

            </Link>




            {
                localStorage.getItem("token") &&


                <button

                onClick={logout}

                style={{
                    width:"auto",
                    padding:"8px 15px",
                    background:"white",
                    color:"#2563eb"
                }}

                >

                    Logout

                </button>

            }



        </nav>

    );


}


export default Navbar;