const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { postComment } = require('../controllers/commentsController');

const commentsRouter = Router();
commentsRouter.use(checkAuth);

commentsRouter.post('/:id/comments', postComment);

module.exports = commentsRouter;
