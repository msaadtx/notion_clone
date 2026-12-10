
const express = require('express');

const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    createPage,
    getWorkspacePages,
    getPageById,
    updatePage,
    deletePage
} = require('../controllers/pageController');

// Create a page
router.post('/', protect, createPage);

// Get all pages inside a workspace
router.get('/workspace/:workspaceId', protect, getWorkspacePages);

// Get a single page
router.get('/:id', protect, getPageById);

// Update a page
router.put('/:id', protect, updatePage);

// Delete a page
router.delete('/:id', protect, deletePage);

module.exports = router;
