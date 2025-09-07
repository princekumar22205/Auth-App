const express = require('express');
const { validationResult, check } = require('express-validator');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const router = express.Router();
const auth = require("../../middleware/auth");

router.get('/',auth, async(req, res)=>{
    try {
        const user = await (User.findById(req.user.id)).select("-password");
        res.json(user);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("server error");
    }
});

//route           post api/auth
//description     authenticate user and get token
//acess           public

router.post('/', 
    [
        check("email", "Valid email address is required ").isEmail(),
        check("password","password is required").exists(),
    ],
    async(req,res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({errors:errors.array()});
        }
    const {email, password} = req.body;
    try {
        let user = await User.findOne({email});
        if(!user){
            return res.status(400).json({errors:[{msg: "invalid credentials"}]});
        }
        const isMatch  =  await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({errors:[{msg:"Invalid credentials"}]})
        }
        const payload = {
            user:{
                id: user.id,
            },
        }
        jwt.sign(
            payload,
            process.env.ACCESS_TOKEN,
            {expiresIn: 720000},
            (err,token)=>{
                if(err) throw err;
                res.json({token});
            }
        )
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error")
    }
});


module.exports = router;