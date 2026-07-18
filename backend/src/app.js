const express = require('express')
const authRoutes = require('./routes/auth.route')

const app = express()

app.use(express.json())

app.use('/auth', authRoutes)

app.get('/', (req, res) => {
    res.send('Hello, World! Your Express server is running.');
});

module.exports = app;
