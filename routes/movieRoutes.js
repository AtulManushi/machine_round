const express = require('express');
const router = express.Router();
const controller = require('../controller/movieController');
const auth = require('../middleware/auth')

router.get('/movies', controller.getMovies);
router.get('/movies/:movieId/shows',  controller.getShowByMovie)

module.exports = router;