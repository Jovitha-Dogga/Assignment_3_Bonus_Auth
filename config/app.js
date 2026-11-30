const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const DB = require('./db');

const app = express();

// --- MongoDB connection (lecture pattern: on('error') + once('open')) ---
mongoose.connect(DB.uri);
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});
mongoose.connection.once('open', () => {
  console.log('Connected to MongoDB Atlas');
});

// --- View engine: EJS, this views folder one level up from config/ ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// --- Body parsing for form POSTs ---
app.use(express.urlencoded({ extended: true }));

// --- Static assets (CSS) served from public/ ---
app.use(express.static(path.join(__dirname, '../public')));

// --- The routers ---
const indexRouter = require('../routers/index');
const assignmentRouter = require('../routers/assignment');

app.use('/', indexRouter);
app.use('/assignments', assignmentRouter);

// --- The 404 handler: any unmatched route renders the shared error page ---
// The "title" key is required because partials/header.ejs and main_nav.ejs both use it.
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: '404 — The page you requested does not exist.',
    status: 404
  });
});

// --- The cgit add server.js config/db.js config/app.jsentral error handler: any next(err) from a router lands here ---
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).render('error', {
    title: 'Server Error',
    message: 'Something went wrong on the server.',
    status: 500
  });
});

module.exports = app;
