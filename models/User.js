
const mongoose = require('mongoose');

// Define the User Schema
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

// Create the User Model
const User = mongoose.model('User', userSchema);

// Export the model
module.exports = User;
