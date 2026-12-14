const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { getPosts, getPost, getPostComments, createPost, deletePost } = require('../controllers/postsController');
const { postComment } = require('../controllers/commentsController');

const postsRouter = Router();
postsRouter.use(checkAuth);

postsRouter.get('/', getPosts);

postsRouter.post('/', createPost);

postsRouter.get('/:postId', getPost);

postsRouter.delete('/:postId', deletePost);

postsRouter.get('/:postId/comments', getPostComments);

postsRouter.post('/:postId/comments', postComment);

module.exports = postsRouter;
