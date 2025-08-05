const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/postController');

router.post('/', ctrl.createPost);
router.get('/', ctrl.getPosts);
router.get('/:slug', ctrl.getPostBySlug);
router.put('/:id', ctrl.updatePost);
router.delete('/:id', ctrl.deletePost);

module.exports = router;