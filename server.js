const express = require("express");
const port = process.env.PORT || 5000;
const app = express();
const dotenv = require('dotenv').config();
const connectDB = require("./config/db.js")




connectDB();

//initilise middleware
//functionn of express it parses incoming JSON payload
app.use(express.json({extecded: false}));
app.use("/api/auth", require('./routes/api/auth'))
app.use("/api/users",require('./routes/api/users'))

app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);
});


