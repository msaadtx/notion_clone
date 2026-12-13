const express = require('express');

const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    createWorkspace,
    getMyWorkspaces,
    deleteWorkspace
} = require('../controllers/workspaceController');
// Create workspace (protected)
router.post('/', protect, createWorkspace);

// Get my workspaces (protected)
router.get('/', protect, getMyWorkspaces);

// Delete a workspace (protected)
router.delete('/:id', protect, deleteWorkspace);

module.exports = router;