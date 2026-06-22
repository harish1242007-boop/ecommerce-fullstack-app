const express = require("express");

const db = require("../config/db");

const router = express.Router();


// CREATE ORDER (CHECKOUT)

router.post("/", (req, res) => {


    const {
        user_id,
        products,
        total_amount
    } = req.body;



    // Create order

    db.query(

        "INSERT INTO orders (user_id,total_amount) VALUES (?,?)",

        [
            user_id,
            total_amount
        ],

        (err, result) => {


            if (err) {

                return res.status(500).json({
                    message: err.message
                });

            }


            const orderId = result.insertId;



            // Insert order items

            const orderItems = products.map(product => [

                orderId,

                product.product_id,

                product.quantity,

                product.price

            ]);



            db.query(

                "INSERT INTO order_items (order_id,product_id,quantity,price) VALUES ?",

                [orderItems],


                (err) => {


                    if (err) {

                        return res.status(500).json({
                            message: err.message
                        });

                    }



                    res.status(201).json({

                        message: "Order created successfully",

                        orderId: orderId

                    });



                }

            );


        }

    );


});





// GET USER ORDERS


router.get("/:user_id", (req, res) => {


    const userId = req.params.user_id;



    db.query(

        `SELECT 
        orders.id,
        orders.total_amount,
        orders.status,
        orders.created_at
        FROM orders
        WHERE user_id=?`,

        [userId],


        (err, result) => {


            if (err) {

                return res.status(500).json({
                    message: err.message
                });

            }


            res.json(result);


        }

    );


});



module.exports = router;