const { body, matchedData } = require('express-validator');
const db = require('../db/queries');
const { checkValidation } = require('../middleware/checkValidation');

// prettier-ignore
const validateComment = [
    body('content').trim()
        .notEmpty().withMessage('Content cannot be empty.')
        .isLength({ max: 500 }).withMessage('Comment cannot exceed 500 characters.')
];

const postComment = [
    validateComment,
    checkValidation,
    async (req, res) => {
        const { content } = matchedData(req);
        await db.createComment(req.user.id, req.params.postId, content);
        return res.status(201).json({
            message: 'Comment posted.'
        });
    }
];

async function deleteComment(req, res) {
    const deleted = await db.deleteComment(req.params.commentId, req.user.id);
    if (!deleted) {
        return res.status(404).json({
            message: 'Comment not found.'
        });
    }
    return res.json({
        message: 'Comment deleted.'
    });
}

module.exports = {
    postComment,
    deleteComment
};
