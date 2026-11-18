const db = require('../db/queries');
const { body, matchedData, validationResult} = require('express-validator');

const validateComment = [
    body('content').trim()
    .notEmpty().withMessage('Content cannot be empty.')
];

const postComment = [
    validateComment,
    async (req, res) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).render('home', {
                title: 'Home',
                user: req.user,
                posts: await db.getHomePosts(req.user.id),
                errors: errors.array()
            });
        }
        const { content } = matchedData(req);
        const postId = req.params.postId;
        await db.createComment(req.user.id, postId, content);
        res.redirect('/home/posts/' + postId);
}];

module.exports = {
    postComment
}