const Movie = require('../models/Movie');
const Show = require('../models/Show');

async function createMovie(){
  const movie =  await Movie.create({
       name:"test movie",
       description:"this is test form machine round",
       language:"Tamil",
       genre:"testing"
    })

    await Show.create({
    movieId: movie._id,
    date:"13-12-2025",
    time:"09:00",
    totalSeats:80,
    availableSeats:50
    })
     await Show.create({
    movieId: movie._id,
    date:"13-12-2025",
    time:"12:00",
    totalSeats:80,
    availableSeats:20
    })
     await Show.create({
    movieId: movie._id,
    date:"13-12-2025",
    time:"15:00",
    totalSeats:80,
    availableSeats:10
    })
     await Show.create({
    movieId: movie._id,
    date:"13-12-2025",
    time:"18:00",
    totalSeats:80,
    availableSeats:5
    })
}
// createMovie()


const getMovies = async (req, res) => {
    res.json(await Movie.find());
}
const getShowByMovie = async (req, res) => {
    const {movieId} = req.params
    const show = await Show.find({movieId})
    res.json({show})
}

module.exports = {getMovies, getShowByMovie}