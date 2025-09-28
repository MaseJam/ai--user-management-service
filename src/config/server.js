const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./db');
const userRoutes = require('../routes/userRoutes');

const initServer = () => {
    dotenv.config(); // Load environment variables
    connectDB();     // Connect to MongoDB

    const app = express();

    app.use(cors());
    app.use(bodyParser.json());

    // Default route
    app.get('/', (req, res) => {
        res.send('User Management Service is running 🚀');
    });

    // Mount user routes
    app.use('/api/users', userRoutes);

    return app;
};

module.exports = initServer;
