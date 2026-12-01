const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const DB = require('./db');

const app = express();

const app = express();
app.set('trust proxy', 1); // Trust Render's proxy for HTTPS

// --- MongoDB connection ---
mongoose.connect(DB.uri);
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});
mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB Atlas');
});

// --- View engine ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// --- Body parsing & static files ---
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// --- Authentication Setup ---
// 1. Setup Session
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback_secret',
  resave: false,
  saveUninitialized: false
}));

// 2. Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// 3. Load Passport Config (pass passport into the function)
require('./passport')(passport);

// 4. Make the logged-in user available to ALL EJS views automatically
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});

// --- Routers ---
const indexRouter = require('../routers/index');
const assignmentRouter = require('../routers/assignment');
const authRouter = require('../routers/auth'); // NEW

app.use('/', indexRouter);
app.use('/assignments', assignmentRouter);
app.use('/auth', authRouter); // NEW

// --- Error handlers ---
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: '404 — The page you requested does not exist.',
    status: 404
  });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).render('error', {
    title: 'Server Error',
    message: 'Something went wrong on the server.',
    status: 500
  });
});

module.exports = app;