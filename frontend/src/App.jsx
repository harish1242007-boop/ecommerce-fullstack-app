import { Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";


import ProtectedRoute from "./components/ProtectedRoute";


import Register from "./pages/Register";

import Login from "./pages/Login";

import Products from "./pages/Products";

import Cart from "./pages/Cart";

import Orders from "./pages/Orders";

import Admin from "./pages/Admin";



function App(){


return (

<>


<Navbar />


<Routes>


<Route
path="/"
element={<Products />}
/>



<Route
path="/register"
element={<Register />}
/>



<Route
path="/login"
element={<Login />}
/>



<Route
path="/cart"
element={<Cart />}
/>



<Route
path="/orders"
element={<Orders />}
/>



<Route

path="/admin"

element={

<ProtectedRoute>

<Admin />

</ProtectedRoute>

}

/>



</Routes>


</>

);


}


export default App;