const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const {
    getUsers,
    getUser,
    getUserPosts,
    getFollowers,
    getFollowing,
    getMe,
    getMyPosts
} = require('../controllers/usersController');

const usersRouter = Router();
usersRouter.use(checkAuth);

usersRouter.get('/', getUsers);

usersRouter.get('/me', getMe);

usersRouter.get('/me/posts', getMyPosts);

usersRouter.get('/:userId', getUser);

usersRouter.get('/:userId/posts', getUserPosts);

usersRouter.get('/:userId/followers', getFollowers);

usersRouter.get('/:userId/following', getFollowing);

module.exports = usersRouter;
