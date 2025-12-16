const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name:{tyep:String, },
    email:{type:String, required:true, unique:true},
    password:{type:String, require:true}
})

module.exports = mongoose.model('User', userSchema);