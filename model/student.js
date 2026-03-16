const mongoose = require("mongoose");
const schema = new mongoose.Schema({
    teacherId:String,
    name:String,
    email:String,
    CTname:String,
    class:String,
    mobile:String
})
const model = mongoose.model("students",schema);
module.exports = model;