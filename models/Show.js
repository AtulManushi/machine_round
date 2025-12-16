const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
    movieId:mongoose.Schema.ObjectId,
    date:String,
    time:String,
    totalSeats:Number,
    availableSeats:Number
});

module.exports = mongoose.model("show", showSchema);