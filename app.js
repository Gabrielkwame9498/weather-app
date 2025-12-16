const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
const weatherRoute = require('./routes/weather');
app.use('/', weatherRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server starting at port ${PORT}`)
);
