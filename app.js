require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const  bodyparser = require('body-parser')


const app = express();
const port  = process.env.PORT || 3000;
// --- Middleware for logging & parsing ---
app.use(morgan('dev'));
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({ extended: true}));

// --- Static files (see section below) ---
app.use(express.static('public'));

// --- View/template engine (EJS) ---
app.set('view engine', 'ejs');
app.set('views', __dirname + './views');

// --- Routes (we'll add routes later) ---
app.get('/', (req,res) => {
    res.render('index', { title: 'Home' });
})