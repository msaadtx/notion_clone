
const Page = require('../models/Page');
const Workspace = require('../models/Workspace');

// Create a new page inside a workspace
const createPage = async (req, res) => {
    try {
        const { title, content, workspaceId } = req.body;

        // Check if the workspace belongs to the logged-in user
        const workspace = await Workspace.findOne({
            _id: workspaceId,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({
                message: 'Workspace not found'
            });
        }

        // Create the page
        const page = await Page.create({
            title,
            content,
            workspace: workspaceId
        });

        res.status(201).json({
            message: 'Page created successfully!',
            page
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to create page',
            error: error.message
        });
    }
};


// Get all pages inside a workspace
const getWorkspacePages = async (req, res) => {
    try {
        const { workspaceId } = req.params;

        // Check workspace ownership
        const workspace = await Workspace.findOne({
            _id: workspaceId,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({
                message: 'Workspace not found'
            });
        }

        // Find all pages belonging to this workspace
        const pages = await Page.find({
            workspace: workspaceId
        });

        res.status(200).json({
            pages
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch pages',
            error: error.message
        });
    }
};

 // Get a single page by ID
const getPageById = async (req, res) => {
    try {
        const page = await Page.findById(req.params.id);

        if (!page) {
            return res.status(404).json({
                message: 'Page not found'
            });
        }

        // Check if the page's workspace belongs to the logged-in user
        const workspace = await Workspace.findOne({
            _id: page.workspace,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({
                message: 'Page not found'
            });
        }

        res.status(200).json({
            page
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch page',
            error: error.message
        });
    }
};


// Update an existing page
const updatePage = async (req, res) => {
    try {
        const { title, content } = req.body;

        // Find the page
        const page = await Page.findById(req.params.id);

        if (!page) {
            return res.status(404).json({
                message: 'Page not found'
            });
        }

        // Verify workspace ownership
        const workspace = await Workspace.findOne({
            _id: page.workspace,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({
                message: 'Page not found'
            });
        }

        // Update only the fields provided
        if (title !== undefined) page.title = title;
        if (content !== undefined) page.content = content;

        await page.save();

        res.status(200).json({
            message: 'Page updated successfully!',
            page
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to update page',
            error: error.message
        });
    }
};


// Delete an existing page
const deletePage = async (req, res) => {
    try {
        // Find the page
        const page = await Page.findById(req.params.id);

        if (!page) {
            return res.status(404).json({
                message: 'Page not found'
            });
        }

        // Verify workspace ownership
        const workspace = await Workspace.findOne({
            _id: page.workspace,
            owner: req.session.userId
        });

        if (!workspace) {
            return res.status(404).json({
                message: 'Page not found'
            });
        }

        await Page.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: 'Page deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete page',
            error: error.message
        });
    }
};

module.exports = {
    createPage,
    getWorkspacePages,
    getPageById,
    updatePage,
    deletePage
};