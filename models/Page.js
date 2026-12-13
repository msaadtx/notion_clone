const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [100, 'Title is too long']
    },

    content: {
        type: String,
        default: ''
    },

    favorite: {
        type: Boolean,
        default: false
    },

    workspace: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Workspace',
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Page', pageSchema);
