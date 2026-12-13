const express = require('express');

const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
    createPage,
    getWorkspacePages,
    getPageById,
    updatePage,
    deletePage
} = require('../controllers/pageController');

router.post('/', protect, createPage);
router.get('/workspace/:workspaceId', protect, getWorkspacePages);
router.get('/:id', protect, getPageById);
router.patch('/:id', protect, updatePage);
router.delete('/:id', protect, deletePage);

module.exports = router;
