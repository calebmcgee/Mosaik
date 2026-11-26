const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { getUsers, getUser, getUserPosts, getMe, getMyPosts } = require('../controllers/usersController');

const usersRouter = Router();

usersRouter.use(checkAuth);

usersRouter.get('/', getUsers);

usersRouter.get('/me', getMe);

usersRouter.get('/me/posts', getMyPosts);

usersRouter.get('/:userId', getUser);

usersRouter.get('/:userId/posts', getUserPosts);



module.exports = usersRouter;