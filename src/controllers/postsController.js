const db = require('../db/queries');
const { body, validationResult, matchedData } = require('express-validator');

async function getPosts(req, res) {
    const posts = await db.getHomePosts(req.user.id);
    return res.json(posts);
}

async function getMyPosts(req, res) {
    const posts = await db.getUserPosts(req.user.id);
    return res.json(posts);
}

const validatePost = [
    body('content').trim()
    .notEmpty().withMessage('Content cannot be empty.')
    .isLength({max: 1000}).withMessage('Post must be less than 1000 characters.')
];

const createPost = [
    validatePost,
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
        await db.createPost(req.user.id, content);
        res.redirect("/home");
}];

module.exports = {
    getPosts,
    getMyPosts,
    createPost
}