const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const jwt  = require('jsonwebtoken');

const { check, validationResult } = require("express-validator");




router.get('/',(req,res) =>{
    res.send("user route");
})


router.post('/', 
    [check("name","name is require").not().isEmpty(),
        check("email","valid email is required").isEmail(),
        check("password","password must have atleast  4 characters").isLength({min:4})
    ],
    async (req,res)=>{

    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()});
    }


    const {name,email,password} = req.body;
    try {
        
        const userEmail = await User.findOne({email});
        if(userEmail){
            return res.status(400).json({msg: "user already exists"});
            
        }
        const user = new User({
            name,
            email,
            password,
        })
        user.password = await bcrypt.hash(password,10);
        await user.save();

        //sign the token pass in payload ,pass in secret , exporation(optional)
        //inside the callback , if we don't get an error we send backthe token
        const payload = {
            user:{
                id: user.id,
            },
        };
        jwt.sign(
            payload,
            process.env.ACCESS_TOKEN,
            {expiresIn: 720000},
            (err,token)=>{
                if (err) throw err;
                res.json({token})
            }
        )
    }catch(error){
        console.log(error.message);
        res.status(500).send("server error");
        throw new Error("email or password is not valid");
    }
    })
    module.exports = router;