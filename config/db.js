const mongoose = require("mongoose");
const dbConnection = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/dataBase2");
        console.log("connected");
    }
    catch(err){
        console.log(err.message);
    }
}
module.exports = dbConnection;