const { body, matchedData } = require('express-validator');
const db = require('../db/queries');
const { checkValidation } = require('../middleware/checkValidation');

async function getPosts(req, res) {
    const posts = await db.getHomePosts(req.user.id);
    return res.json(posts);
}

async function getPost(req, res) {
    const post = await db.getPost(req.params.postId, req.user.id);
    if (!post) {
        return res.status(404).json({
            message: 'Post not found.'
        });
    }
    return res.json(post);
}

async function getPostComments(req, res) {
    const comments = await db.getPostComments(req.params.postId, req.user.id);
    return res.json(comments);
}

// prettier-ignore
const validatePost = [
    body('content').trim()
        .notEmpty().withMessage('Content cannot be empty.')
        .isLength({ max: 1000 }).withMessage('Post cannot exceed 1000 characters.')
];

const createPost = [
    validatePost,
    checkValidation,
    async (req, res) => {
        const { content } = matchedData(req);
        await db.createPost(req.user.id, content);
        return res.status(201).json({
            message: 'Post created.'
        });
    }
];

async function deletePost(req, res) {
    const deleted = await db.deletePost(req.params.postId, req.user.id);
    if (!deleted) {
        return res.status(404).json({
            message: 'Post not found.'
        });
    }
    return res.json({
        message: 'Post deleted.'
    });
}

module.exports = {
    getPosts,
    getPost,
    getPostComments,
    createPost,
    deletePost
};
