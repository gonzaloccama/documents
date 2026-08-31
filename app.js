const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const path = require('path');
const { Sequelize } = require('sequelize');
global.Sequelize = Sequelize;

Sequelize.options.logging = console.log; // Habilitar el logging de consultas


// Configure views
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
const routes = require('./routes');
app.use('/', routes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
