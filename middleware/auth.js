const jwt = require('jsonwebtoken')


module.exports = function(req,res,next){
    const token = req.header("x-auth-token");

    if(!token){
        res.status(401).json({msg: "not authorized"});
    }

    try {
        const decode = jwt.verify(token, process.env.ACCESS_TOKEN);
        req.user = decode.user;
        next();
    } catch (error) {
        res.status(401).json({mdg: " Invalid token"});
    }
};