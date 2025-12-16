const Booking = require('../models/Booking');
const Show = require("../models/Show");

const createBooking = async (req, res) => {
    const {showId, seats} = req.body;

    const show = await Show.findById(showId);
    if(!show) return res.send("show not found");

    if(show.availableSeats < seats){
        return res.json({message: "Seats not available"});
    }

    show.availableSeats -= seats;
    await show.save();

    await Booking.create({
        userId:req.user.id,
        showId,
        seats
    })
    res.status(200).json({message:"Booking successful"})
}


const myBookings = async (req, res) => {
    const userId = req.user.id;
    const booking = await Booking.find({userId});

    res.status(200).json({
        booking
    })
}
module.exports = {createBooking, myBookings}