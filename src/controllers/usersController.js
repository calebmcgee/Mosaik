const db = require('../db/queries');

async function getUsers(req, res) {
    const search = req.query.search || '';
    const users = await db.getAllUsers(req.user.id, search);
    return res.json(users);
}

async function getUser(req, res) {
    const user = await db.getUserInfo(req.params.userId, req.user.id);
    if (!user) {
        return res.status(404).json({
            message: 'User not found.'
        });
    }
    return res.json(user);
}

async function getUserPosts(req, res) {
    const posts = await db.getUserPosts(req.params.userId, req.user.id);
    return res.json(posts);
}

async function getFollowers(req, res) {
    const followers = await db.getFollowers(req.params.userId);
    return res.json(followers);
}

async function getFollowing(req, res) {
    const following = await db.getFollowing(req.params.userId);
    return res.json(following);
}

async function getMe(req, res) {
    const user = await db.getUserInfo(req.user.id, req.user.id);
    return res.json(user);
}

async function getMyPosts(req, res) {
    const posts = await db.getUserPosts(req.user.id, req.user.id);
    return res.json(posts);
}

module.exports = {
    getUsers,
    getUser,
    getUserPosts,
    getFollowers,
    getFollowing,
    getMe,
    getMyPosts
};
