const express = require('express');
const connetDb = require('./config/db');
const dotenv = require('dotenv')
dotenv.config()
const app = express();
app.use(express.json());

connetDb();

app.get('/', (req, res) => {
    res.send("Api is running")
})

app.use('/api', require('./routes/authRoutes'));
app.use('/api', require('./routes/movieRoutes'));
app.use('/api', require('./routes/bookingRoutes'))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`)
})