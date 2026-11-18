const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { getUsers, getUser, createUser } = require('../controllers/usersController');

const usersRouter = Router();

usersRouter.use(checkAuth);

usersRouter.get('/users', getUsers);

usersRouter.get('/users/:userid', getUser);


module.exports = usersRouter;