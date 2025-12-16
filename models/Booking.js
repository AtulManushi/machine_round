const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    userId:mongoose.Schema.ObjectId,
    showId:mongoose.Schema.ObjectId,
    seats:Number,
    bookingTime:{type:Date, default:Date.now}
})

module.exports = mongoose.model("Booking", bookingSchema);