const Workspace = require('../models/Workspace');
const Page = require('../models/Page');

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
// Delete a workspace
const deleteWorkspace = async (req, res) => {
    try {
        const workspace = await Workspace.findOne({
            _id: req.params.id,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({
                message: 'Workspace not found'
            });
        }

        // Delete all pages inside this workspace
        await Page.deleteMany({
            workspace: workspace._id
        });

        // Delete the workspace
        await Workspace.findByIdAndDelete(workspace._id);

        res.status(200).json({
            message: 'Workspace deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete workspace',
            error: error.message
        });
    }
};

module.exports = {
    createWorkspace,
    getMyWorkspaces,
    deleteWorkspace
};