const mongoose = require("mongoose");
const schema = new mongoose.Schema({
    name:String,
    email:String,
    gender:String,
    mobile:String,
    address:String
})
const model = mongoose.model("teachers",schema);
module.exports = model;