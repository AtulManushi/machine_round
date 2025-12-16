const mongoose = require("mongoose");

const connetDb = async () => {
    try{
    await mongoose.connect("mongodb://localhost:27017/machine_round");
    console.log("database connected successfully")
    }catch(error){
      console.log(error);
    }
}

module.exports = connetDb;