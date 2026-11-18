const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');  
const { getPosts, createPost } = require('../controllers/postsController');

const postsRouter = Router();
postsRouter.use(checkAuth);

postsRouter.get('/posts', getPosts);

postsRouter.get('/posts/:postId', renderPost);

module.exports = postsRouter;