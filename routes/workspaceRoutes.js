const express = require('express');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
    createWorkspace,
    getMyWorkspaces,
    updateWorkspace,
    deleteWorkspace
} = require('../controllers/workspaceController');

router.post('/', protect, createWorkspace);
router.get('/', protect, getMyWorkspaces);
router.patch('/:id', protect, updateWorkspace);
router.delete('/:id', protect, deleteWorkspace);

module.exports = router;
