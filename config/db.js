const mongoose =require("mongoose");


const conectMongoDB = async()=>{
    try{
        await mongoose.connect(process.env.CONNECTION_STRING);
        console.log("MongoDB is connected")
    }
    catch(error){
        console.log(error.message);
        process.exit(1);
    }
}

module.exports = conectMongoDB;