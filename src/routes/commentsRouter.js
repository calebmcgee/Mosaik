const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { deleteComment } = require('../controllers/commentsController');

const commentsRouter = Router();
commentsRouter.use(checkAuth);

commentsRouter.delete('/:commentId', deleteComment);

module.exports = commentsRouter;
