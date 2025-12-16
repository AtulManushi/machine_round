const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    name:String,
    description:String,
    language:String,
    genre:String
})

module.exports = mongoose.model("Movie", movieSchema);