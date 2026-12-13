const mongoose = require('mongoose');
const Page = require('../models/Page');
const Workspace = require('../models/Workspace');

const findMyWorkspace = (workspaceId, userId) => {
    return Workspace.findOne({ _id: workspaceId, owner: userId });
};

const findMyPage = async (pageId, userId) => {
    const page = await Page.findById(pageId);
    if (!page) return null;

    const workspace = await findMyWorkspace(page.workspace, userId);
    if (!workspace) return null;

    return page;
};

const sendError = (res, error) => {
    const status = error.name === 'ValidationError' ? 400 : 500;
    res.status(status).json({ message: error.message });
};

const createPage = async (req, res) => {
    try {
        const { title, content, workspaceId } = req.body || {};

        if (!mongoose.isValidObjectId(workspaceId)) {
            return res.status(400).json({ message: 'Invalid workspace ID' });
        }

        const workspace = await findMyWorkspace(workspaceId, req.session.userId);

        if (!workspace) {
            return res.status(404).json({ message: 'Workspace not found' });
        }

        const page = await Page.create({
            title: (title || '').trim() || 'Untitled',
            content,
            workspace: workspaceId
        });

        res.status(201).json({ message: 'Page created successfully!', page });

    } catch (error) {
        sendError(res, error);
    }
};

const getWorkspacePages = async (req, res) => {
    try {
        const { workspaceId } = req.params;

        if (!mongoose.isValidObjectId(workspaceId)) {
            return res.status(400).json({ message: 'Invalid workspace ID' });
        }

        const workspace = await findMyWorkspace(workspaceId, req.session.userId);

        if (!workspace) {
            return res.status(404).json({ message: 'Workspace not found' });
        }

        const filter = { workspace: workspaceId };

        if (req.query.search) {
            const word = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            filter.title = { $regex: word, $options: 'i' };
        }

        const pages = await Page.find(filter).sort('createdAt');

        res.status(200).json({ pages });

    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch pages' });
    }
};

const getPageById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid page ID' });
        }

        const page = await findMyPage(req.params.id, req.session.userId);

        if (!page) {
            return res.status(404).json({ message: 'Page not found' });
        }

        res.status(200).json({ page });

    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch page' });
    }
};

const updatePage = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid page ID' });
        }

        const page = await findMyPage(req.params.id, req.session.userId);

        if (!page) {
            return res.status(404).json({ message: 'Page not found' });
        }

        const { title, content, favorite } = req.body || {};

        if (title !== undefined) page.title = title;
        if (content !== undefined) page.content = content;
        if (typeof favorite === 'boolean') page.favorite = favorite;

        await page.save();

        res.status(200).json({ message: 'Page updated successfully!', page });

    } catch (error) {
        sendError(res, error);
    }
};

const deletePage = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid page ID' });
        }

        const page = await findMyPage(req.params.id, req.session.userId);

        if (!page) {
            return res.status(404).json({ message: 'Page not found' });
        }

        await Page.findByIdAndDelete(page._id);

        res.status(200).json({ message: 'Page deleted successfully!' });

    } catch (error) {
        res.status(500).json({ message: 'Failed to delete page' });
    }
};

module.exports = {
    createPage,
    getWorkspacePages,
    getPageById,
    updatePage,
    deletePage
};
