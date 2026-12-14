const db = require('../db/queries');

async function toggleLike(req, res) {
    const liked = await db.togglePostLike(req.user.id, req.params.postId);
    return res.json({ liked });
}

async function toggleCommentLike(req, res) {
    const liked = await db.toggleCommentLike(req.user.id, req.params.commentId);
    return res.json({ liked });
}

async function toggleFollow(req, res) {
    if (Number(req.params.userId) === req.user.id) {
        return res.status(400).json({
            message: 'Cannot follow yourself.'
        });
    }
    const following = await db.toggleFollow(req.user.id, req.params.userId);
    return res.json({ following });
}

module.exports = {
    toggleLike,
    toggleCommentLike,
    toggleFollow
};
