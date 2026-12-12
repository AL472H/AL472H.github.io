require('dotenv').config();
const express = require('express');
const path = require('path');
const hbs = require('hbs');

const connectDB = require('./app_api/models/db');
const { hydrateBST } = require('./app_api/controllers/tasks');
const indexRouter = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup (Handlebars - CS 465 pattern)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);
app.use('/api', apiRouter);

connectDB().then(async () => {
  await hydrateBST();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});



