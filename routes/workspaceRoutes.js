const express = require('express');

const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    createWorkspace,
    getMyWorkspaces
} = require('../controllers/workspaceController');

// Create workspace (protected)
router.post('/', protect, createWorkspace);

// Get my workspaces (protected)
router.get('/', protect, getMyWorkspaces);

module.exports = router;