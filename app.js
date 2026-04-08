var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose = require('mongoose');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const laptopsRouter = require('./routes/laptops');

var app = express();
const cors = require('cors');
app.use(cors());

mongoose.connect('mongodb://localhost:27017/laptopDb')
  .then(() => console.log('Connect to MongoDB successfully.'))
  .catch((err) => console.error(`Error: ${err}`));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/laptops', laptopsRouter);

module.exports = app;
