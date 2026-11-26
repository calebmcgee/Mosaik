const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');  
const { getPosts } = require('../controllers/postsController');

const postsRouter = Router();
postsRouter.use(checkAuth);

postsRouter.get('/', getPosts);




module.exports = postsRouter;