const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { getUsers, getUser, getMe } = require('../controllers/usersController');

const usersRouter = Router();

usersRouter.use(checkAuth);

usersRouter.get('/', getUsers);

usersRouter.get('/me', getMe);

usersRouter.get('/:userid', getUser);


module.exports = usersRouter;