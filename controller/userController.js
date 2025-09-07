const express = require("express");
const jwt = require("jsonwebtoken");

const loginUser = async (req, res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        res.status(404);
        throw new Error("email and password both are required");
    }

    const user = User.findOne({email});
    if(user){
        const validateToken = jwt.sign({
            user:{
                username:user.name,
                email:user.email,
                password:user.password
            }
        }
    )
    }
    else{
        res.status(201);
        throw new Error("user is not registered");
    }
}