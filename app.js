require('dotenv').config(); // Load environment variables from .env file

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var indexRouter = require('./app_server/routes/index');
var travelRouter = require('./app_server/routes/travel');

// Connect to MongoDB
require('./app_api/models/db');

// Load the Trip model
require('./app_api/models/travlr');

// Load API routes
const apiRoutes = require('./app_api/routes/index');
const tripsRoutes = require('./app_api/routes/trips');

var app = express();

// Enable CORS for Angular frontend
app.use(cors({
    origin: 'http://localhost:4200'
}));

const passport = require('passport');
require('./app_api/config/passport');

// Initialize Passport middleware
app.use(passport.initialize());

// View engine setup
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register partials
const hbs = require('hbs');
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api', apiRoutes);
app.use('/api/trips', tripsRoutes);

// Website routes
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;



