const User = require('../models/User');
const bcrypt = require('bcryptjs');

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name || !name.trim() || !email || !password) {
            return res.status(400).json({
                message: 'Name, email and password are required'
            });
        }

        if (typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
            return res.status(400).json({ message: 'Please enter a valid email' });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters'
            });
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });

        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        req.session.userId = newUser._id;

        res.status(201).json({
            message: 'User registered successfully!',
            userId: newUser._id
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Email already registered' });
        }
        res.status(500).json({ message: 'Registration failed' });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err) reject(err);
                else resolve();
            });
        });

        req.session.userId = user._id;

        res.status(200).json({
            message: 'Login successful!',
            userId: user._id,
            name: user.name
        });

    } catch (error) {
        res.status(500).json({ message: 'Login failed' });
    }
};

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.session.userId).select('name email');

        if (!user) {
            return res.status(401).json({ message: 'Please log in first' });
        }

        res.status(200).json({ user });

    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch user' });
    }
};

const logoutUser = async (req, res) => {
    try {
        await new Promise((resolve, reject) => {
            req.session.destroy((error) => {
                if (error) reject(error);
                else resolve();
            });
        });

        res.clearCookie('connect.sid');
        res.status(200).json({ message: 'Logout successful!' });

    } catch (error) {
        res.status(500).json({ message: 'Logout failed' });
    }
};
module.exports = { registerUser, loginUser, getMe, logoutUser };
