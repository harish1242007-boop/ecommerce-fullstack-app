const express = require("express");

const db = require("../config/db");

const router = express.Router();


// GET ALL PRODUCTS

router.get("/", (req,res)=>{


    db.query(
        "SELECT * FROM products",

        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }


            res.json(result);


        }
    );


});





// ADD PRODUCT

router.post("/",(req,res)=>{


    const {
        name,
        description,
        price,
        image,
        category
    } = req.body;



    db.query(

        "INSERT INTO products (name,description,price,image,category) VALUES (?,?,?,?,?)",

        [
            name,
            description,
            price,
            image,
            category
        ],

        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }


            res.status(201).json({

                message:"Product added successfully",

                productId:result.insertId

            });


        }

    );


});






// DELETE PRODUCT

router.delete("/:id",(req,res)=>{


    const id=req.params.id;



    db.query(

        "DELETE FROM products WHERE id=?",

        [id],

        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }


            res.json({

                message:"Product deleted successfully"

            });


        }

    );


});



module.exports = router;