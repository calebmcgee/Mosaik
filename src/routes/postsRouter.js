const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');  
const { getPosts, getMyPosts } = require('../controllers/postsController');

const postsRouter = Router();
postsRouter.use(checkAuth);

postsRouter.get('/', getPosts);

postsRouter.get('/me', getMyPosts);




module.exports = postsRouter;