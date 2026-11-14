const { Router } = require('express');
const { getPosts, toggleLike, postComment, renderPost } = require('../controllers/homeController');
const { checkAuth } = require('../middleware/checkAuth');  

const homeRouter = Router();
homeRouter.use(checkAuth);

homeRouter.get('/posts', getPosts);

homeRouter.post('/:postId/toggleLike', toggleLike);

homeRouter.post('/posts/:postId/postComment', postComment);

homeRouter.get('/posts/:postId', renderPost);

module.exports = homeRouter;