const User = require('../models/User');
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const register = async (req, res) => {

    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
           throw new AppError('All fields are required', 400);
        }

        const user = await User.findOne({ email });
        if (user) {
           throw new AppError('User already exists', 400);
        }
        await User.create({ name, email, password });
        res.status(201).json({ message: 'User created successfully' });

    } catch (error) {
        console.error('Registration error:', error);
       throw new AppError('Internal server error', 500);
    }

}

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new AppError('All fields are required', 400);
    }
    try {
        const user = await User.findOne({ email });
        if (!user) {
            throw new AppError('User not found', 400);
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            throw new AppError('Incorrect password', 400);
        }


        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        })
        res.status(200).json({ message: "Login successful", token })
    } catch (error) {
        console.error('Login error:', error);
       throw new AppError('Internal server error', 500);
    }
}

module.exports = {
    register,
    login
}
