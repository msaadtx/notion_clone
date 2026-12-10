const Workspace = require('../models/Workspace');

// Create a new workspace
const createWorkspace = async (req, res) => {
    try {

        const { name } = req.body;

        const workspace = await Workspace.create({
            name,
            owner: req.session.userId
        });

        res.status(201).json({
            message: 'Workspace created successfully!',
            workspace
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to create workspace',
            error: error.message
        });
    }
};


// Get workspaces belonging to the logged-in user
const getMyWorkspaces = async (req, res) => {
    try {

        const workspaces = await Workspace.find({
            owner: req.session.userId
        });

        res.status(200).json({
            workspaces
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch workspaces',
            error: error.message
        });
    }
};


module.exports = {
    createWorkspace,
    getMyWorkspaces
};