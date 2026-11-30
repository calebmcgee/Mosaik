const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');  
const { getPosts, getPost, getPostComments } = require('../controllers/postsController');

const postsRouter = Router();
postsRouter.use(checkAuth);

postsRouter.get('/', getPosts);

postsRouter.get('/:postId', getPost);

postsRouter.get('/:postId/comments', getPostComments);



module.exports = postsRouter;