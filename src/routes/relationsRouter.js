const { Router } = require('express');
const { checkAuth } = require('../middleware/checkAuth');
const { toggleLike, toggleFollow } = require('../controllers/relationsController');


const relationsRouter = Router();
relationsRouter.use(checkAuth);

relationsRouter.post('/:postId/toggleLike', toggleLike);



module.exports = relationsRouter;