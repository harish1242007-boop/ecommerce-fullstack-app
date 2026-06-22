const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const db = require("../config/db");

const router = express.Router();


// REGISTER USER

router.post("/register", async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        // Check existing user

        db.query(
            "SELECT * FROM users WHERE email = ?",
            [email],
            async (err, result) => {


                if (err) {

                    return res.status(500).json({
                        message: err.message
                    });

                }


                if (result.length > 0) {

                    return res.status(400).json({
                        message: "User already exists"
                    });

                }


                // Encrypt password

                const hashedPassword = await bcrypt.hash(
                    password,
                    10
                );


                // Insert user

                db.query(

                    "INSERT INTO users (name,email,password) VALUES (?,?,?)",

                    [
                        name,
                        email,
                        hashedPassword
                    ],

                    (err,result)=>{


                        if(err){

                            return res.status(500).json({
                                message:err.message
                            });

                        }


                        res.status(201).json({

                            message:"User registered successfully",

                            userId:result.insertId

                        });


                    }

                );


            }

        );


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});




// LOGIN USER

router.post("/login", async(req,res)=>{


    try{


        const {
            email,
            password
        } = req.body;



        db.query(

            "SELECT * FROM users WHERE email = ?",

            [email],

            async(err,result)=>{


                if(err){

                    return res.status(500).json({
                        message:err.message
                    });

                }



                if(result.length === 0){

                    return res.status(400).json({

                        message:"User not found"

                    });

                }



                const user = result[0];



                const passwordMatch =
                await bcrypt.compare(
                    password,
                    user.password
                );



                if(!passwordMatch){

                    return res.status(400).json({

                        message:"Invalid password"

                    });

                }



                const token = jwt.sign(

                    {
                        id:user.id,
                        role:user.role
                    },

                    process.env.JWT_SECRET,

                    {
                        expiresIn:"1d"
                    }

                );



                res.json({

                    message:"Login successful",

                    token,

                    role:user.role

                });



            }

        );



    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }


});



module.exports = router;