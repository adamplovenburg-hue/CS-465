const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const jwt = require('jsonwebtoken');

// Check for a valid JWT token
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    const token = authHeader.split(' ')[1];

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }

        req.user = user;
        next();
    });
};

// Public routes
router.get('/', tripsController.tripsList);
router.get('/:tripCode', tripsController.tripsFindByCode);

// Protected routes
router.post('/', authenticateJWT, tripsController.tripsAddTrip);
router.put('/:tripCode', authenticateJWT, tripsController.tripsUpdateTrip);
router.delete('/:tripCode', authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
