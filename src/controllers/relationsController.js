const db = require('../db/queries');

async function toggleLike(req, res) {
    const postId = req.params.postId;
    await db.togglePostLike(req.user.id, postId);
    res.redirect('/home');
}

async function toggleFollow(req, res) {
    const followerId = req.user.id;
    const followingId = req.params.userId;
    await db.toggleFollow(followerId, followingId);
    res.redirect('/users/' + followingId);
}

module.exports = {
    toggleLike,
    toggleFollow
};
