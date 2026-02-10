// const express = require('express');
// const router = express.Router();
// const postController = require('../controllers/postController');

// router.post('/', postController.createPost);
// router.get('/', postController.getPosts);
// router.delete('/:id', postController.deletePost);

// module.exports = router;

const express = require('express');
const { getPosts, createPost, deletePost } = require('../controllers/postController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', getPosts);
router.post('/', auth, createPost);
router.delete('/:id', auth, deletePost);

module.exports = router;