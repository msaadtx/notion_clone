const mongoose = require('mongoose');
const Workspace = require('../models/Workspace');
const Page = require('../models/Page');

const createWorkspace = async (req, res) => {
    try {
        const { name } = req.body || {};

        const workspace = await Workspace.create({
            name,
            owner: req.session.userId
        });

        res.status(201).json({
            message: 'Workspace created successfully!',
            workspace
        });

    } catch (error) {
        const status = error.name === 'ValidationError' ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

const getMyWorkspaces = async (req, res) => {
    try {
        const workspaces = await Workspace.find({
            owner: req.session.userId
        }).sort('createdAt');

        res.status(200).json({ workspaces });

    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch workspaces' });
    }
};

const updateWorkspace = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid workspace ID' });
        }

        const workspace = await Workspace.findOne({
            _id: req.params.id,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({ message: 'Workspace not found' });
        }

        const { name } = req.body || {};
        workspace.name = name;
        await workspace.save();

        res.status(200).json({
            message: 'Workspace renamed successfully!',
            workspace
        });

    } catch (error) {
        const status = error.name === 'ValidationError' ? 400 : 500;
        res.status(status).json({ message: error.message });
    }
};

const deleteWorkspace = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid workspace ID' });
        }

        const workspace = await Workspace.findOne({
            _id: req.params.id,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({ message: 'Workspace not found' });
        }

        await Page.deleteMany({ workspace: workspace._id });
        await Workspace.findByIdAndDelete(workspace._id);

        res.status(200).json({ message: 'Workspace deleted successfully!' });

    } catch (error) {
        res.status(500).json({ message: 'Failed to delete workspace' });
    }
};

module.exports = {
    createWorkspace,
    getMyWorkspaces,
    updateWorkspace,
    deleteWorkspace
};
