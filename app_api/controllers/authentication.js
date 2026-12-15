const User = require('../models/user');
const passport = require('passport');

// Register a new user
const register = async (req, res) => {
    if (!req.body.name ||
        !req.body.email ||
        !req.body.password) {

        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    try {
        const existingUser = await User.findOne({
            email: req.body.email
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const user = new User();

        user.name = req.body.name;
        user.email = req.body.email;

        user.setPassword(req.body.password);

        await user.save();

        const token = user.generateJWT();

        return res.status(200).json({ token });

    } catch (error) {
        return res.status(400).json({
            message: 'Registration failed'
        });
    }
};

// Log in an existing user
const login = (req, res) => {

    if (!req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    passport.authenticate(
        'local',
        (err, user, info) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (user) {
                const token = user.generateJWT();

                return res.status(200).json({
                    token
                });
            }

            return res.status(401).json(info);

        }
    )(req, res);
};

module.exports = {
    register,
    login
};
