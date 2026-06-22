const express = require("express");
const cors = require("cors");
require("dotenv").config();


const app = express();


app.use(express.json());

app.use(cors());



// Database

require("./config/db");



// Routes

app.use(
    "/api/auth",
    require("./routes/auth")
);


app.use(
    "/api/products",
    require("./routes/products")
);


app.use(
    "/api/orders",
    require("./routes/orders")
);



// Test

app.get("/",(req,res)=>{

    res.send("E-Commerce API Running");

});



// Server

const PORT = 5000;


app.listen(PORT,()=>{

    console.log(`Server running on port ${PORT}`);

});