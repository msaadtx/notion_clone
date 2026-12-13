const mongoose = require('mongoose');

const workspaceSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, 'Workspace name is required'],
        trim: true,
        maxlength: [50, 'Workspace name is too long']
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Workspace', workspaceSchema);
