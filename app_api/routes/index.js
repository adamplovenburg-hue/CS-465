const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');
const jwt = require('jsonwebtoken');

// JWT authentication middleware
function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.sendStatus(401);
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        return res.sendStatus(401);
    }

    try {
        const verified = jwt.verify(
            parts[1],
            process.env.JWT_SECRET
        );

        req.auth = verified;
        next();

    } catch (error) {
        return res.sendStatus(401);
    }
}

// User registration and login
router.route('/register')
    .post(authController.register);

router.route('/login')
    .post(authController.login);

// Retrieve all trips
router.route('/trips')
    .get(tripsController.tripsList);

// Retrieve an individual trip
router.route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;
