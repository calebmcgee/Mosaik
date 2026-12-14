const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { toggleLike, toggleCommentLike, toggleFollow } = require('../controllers/relationsController');

const relationsRouter = Router();
relationsRouter.use(checkAuth);

relationsRouter.post('/posts/:postId/toggleLike', toggleLike);

relationsRouter.post('/comments/:commentId/toggleLike', toggleCommentLike);

relationsRouter.post('/users/:userId/toggleFollow', toggleFollow);

module.exports = relationsRouter;
