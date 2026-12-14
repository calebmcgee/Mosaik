const pool = require('./pool');
const gravatar = require('gravatar');

function getAvatar(username) {
    return gravatar.url(username, { d: 'identicon' });
}

/* USERS */

async function createUser(firstName, lastName, username, password) {
    await pool.query(`
        INSERT INTO users (first_name, last_name, username, password)
        VALUES ($1, $2, $3, $4)`, [firstName, lastName, username, password]
    );
}

async function getUser(username) {
    const { rows } = await pool.query(`
        SELECT * FROM users
        WHERE username = $1`, [username]
    );
    return rows[0];
}

async function getUserById(id) {
    const { rows } = await pool.query(`
        SELECT * FROM users
        WHERE id = $1`, [id]
    );
    return rows[0];
}

async function getAllUsers(currentUser, search) {
    const { rows } = await pool.query(`
        SELECT
            users.id,
            users.first_name,
            users.last_name,
            users.username,

            COUNT(followers.user_id)::int AS follower_count
        FROM users
        LEFT JOIN follows followers
            ON users.id = followers.following_id
        WHERE
            users.id != $1
            AND (users.username ILIKE $2 OR users.first_name ILIKE $2 OR users.last_name ILIKE $2)
        GROUP BY
            users.id
        ORDER BY follower_count DESC`, [currentUser, `%${search}%`]
    );

    const users = rows;
    for (const user of users) {
        user.avatar = getAvatar(user.username);
    }

    return users;
}

async function getUserInfo(userId, currentUser) {
    const { rows } = await pool.query(`
        SELECT
            users.id,
            users.first_name,
            users.last_name,
            users.username,

            COUNT(DISTINCT followers.user_id)::int AS follower_count,
            COUNT(DISTINCT following.following_id)::int AS following_count,
            COUNT(DISTINCT posts.id)::int AS post_count,

            (my_follow.user_id IS NOT NULL) AS is_following,
            (users.id = $2) AS is_me
        FROM users
        LEFT JOIN follows following
            ON users.id = following.user_id
        LEFT JOIN follows followers
            ON users.id = followers.following_id
        LEFT JOIN posts
            ON users.id = posts.author_id
        LEFT JOIN follows my_follow
            ON users.id = my_follow.following_id
            AND my_follow.user_id = $2
        WHERE
            users.id = $1
        GROUP BY
            users.id,
            my_follow.user_id`, [userId, currentUser]
    );

    const user = rows[0];
    if (!user) {
        return null;
    }
    user.avatar = getAvatar(user.username);

    return user;
}

/* FOLLOWS */

async function toggleFollow(userId, followingId) {
    const deleted = await pool.query(`
        DELETE FROM follows
        WHERE user_id = $1
        AND following_id = $2`, [userId, followingId]
    );

    if (deleted.rowCount === 0) {
        await pool.query(`
            INSERT INTO follows (user_id, following_id) VALUES ($1, $2)`, [userId, followingId]
        );
        return true;
    }
    return false;
}

async function getFollowers(userId) {
    const { rows } = await pool.query(`
        SELECT
            users.id,
            users.first_name,
            users.last_name,
            users.username,

            COUNT(followers.user_id)::int AS follower_count
        FROM follows
        JOIN users
            ON users.id = follows.user_id
        LEFT JOIN follows followers
            ON users.id = followers.following_id
        WHERE
            follows.following_id = $1
        GROUP BY
            users.id
        ORDER BY follower_count DESC`, [userId]
    );

    const users = rows;
    for (const user of users) {
        user.avatar = getAvatar(user.username);
    }

    return users;
}

async function getFollowing(userId) {
    const { rows } = await pool.query(`
        SELECT
            users.id,
            users.first_name,
            users.last_name,
            users.username,

            COUNT(followers.user_id)::int AS follower_count
        FROM follows
        JOIN users
            ON users.id = follows.following_id
        LEFT JOIN follows followers
            ON users.id = followers.following_id
        WHERE
            follows.user_id = $1
        GROUP BY
            users.id
        ORDER BY follower_count DESC`, [userId]
    );

    const users = rows;
    for (const user of users) {
        user.avatar = getAvatar(user.username);
    }

    return users;
}

/* POSTS */

async function createPost(authorId, content) {
    await pool.query(`
        INSERT INTO posts (author_id, content) VALUES ($1, $2)`, [authorId, content]
    );
}

async function getHomePosts(currentUser) {
    const { rows } = await pool.query(`
        SELECT
            posts.id,
            posts.content,
            posts.created_at,

            users.id AS author_id,
            users.first_name AS author_name,
            users.username AS author_username,

            COUNT(DISTINCT post_likes.user_id)::int AS like_count,
            COUNT(DISTINCT comments.id)::int AS comment_count,

            (user_like.user_id IS NOT NULL) AS liked,
            (posts.author_id = $1) AS is_author
        FROM posts
        JOIN users
            ON users.id = posts.author_id
        LEFT JOIN post_likes
            ON posts.id = post_likes.post_id
        LEFT JOIN comments
            ON posts.id = comments.post_id
        LEFT JOIN post_likes user_like
            ON posts.id = user_like.post_id
            AND user_like.user_id = $1
        GROUP BY
            posts.id,
            users.id,
            user_like.user_id
        ORDER BY posts.created_at DESC`, [currentUser]
    );

    const posts = rows;
    for (const post of posts) {
        post.author_avatar = getAvatar(post.author_username);
    }

    return posts;
}

async function getUserPosts(userId, currentUser) {
    const { rows } = await pool.query(`
        SELECT
            posts.id,
            posts.content,
            posts.created_at,

            users.id AS author_id,
            users.first_name AS author_name,
            users.username AS author_username,

            COUNT(DISTINCT post_likes.user_id)::int AS like_count,
            COUNT(DISTINCT comments.id)::int AS comment_count,

            (user_like.user_id IS NOT NULL) AS liked,
            (posts.author_id = $2) AS is_author
        FROM posts
        JOIN users
            ON users.id = posts.author_id
        LEFT JOIN post_likes
            ON posts.id = post_likes.post_id
        LEFT JOIN comments
            ON posts.id = comments.post_id
        LEFT JOIN post_likes user_like
            ON posts.id = user_like.post_id
            AND user_like.user_id = $2
        WHERE
            users.id = $1
        GROUP BY
            posts.id,
            users.id,
            user_like.user_id
        ORDER BY posts.created_at DESC`, [userId, currentUser]
    );

    const posts = rows;
    for (const post of posts) {
        post.author_avatar = getAvatar(post.author_username);
    }

    return posts;
}

async function getPost(postId, currentUser) {
    const { rows } = await pool.query(`
        SELECT
            posts.id,
            posts.content,
            posts.created_at,

            users.id AS author_id,
            users.first_name AS author_name,
            users.username AS author_username,

            COUNT(DISTINCT post_likes.user_id)::int AS like_count,
            COUNT(DISTINCT comments.id)::int AS comment_count,

            (user_like.user_id IS NOT NULL) AS liked,
            (posts.author_id = $2) AS is_author
        FROM posts
        JOIN users
            ON users.id = posts.author_id
        LEFT JOIN post_likes
            ON posts.id = post_likes.post_id
        LEFT JOIN comments
            ON posts.id = comments.post_id
        LEFT JOIN post_likes user_like
            ON posts.id = user_like.post_id
            AND user_like.user_id = $2
        WHERE
            posts.id = $1
        GROUP BY
            posts.id,
            users.id,
            user_like.user_id`, [postId, currentUser]
    );

    const post = rows[0];
    if (!post) {
        return null;
    }
    post.author_avatar = getAvatar(post.author_username);

    return post;
}

async function deletePost(postId, authorId) {
    const deleted = await pool.query(`
        DELETE FROM posts
        WHERE id = $1
        AND author_id = $2`, [postId, authorId]
    );
    return deleted.rowCount > 0;
}

/* LIKES */

async function togglePostLike(userId, postId) {
    const deleted = await pool.query(`
        DELETE FROM post_likes
        WHERE user_id = $1
        AND post_id = $2`, [userId, postId]
    );

    if (deleted.rowCount === 0) {
        await pool.query(`
            INSERT INTO post_likes (user_id, post_id) VALUES ($1, $2)`, [userId, postId]
        );
        return true;
    }
    return false;
}

async function toggleCommentLike(userId, commentId) {
    const deleted = await pool.query(`
        DELETE FROM comment_likes
        WHERE user_id = $1
        AND comment_id = $2`, [userId, commentId]
    );

    if (deleted.rowCount === 0) {
        await pool.query(`
            INSERT INTO comment_likes (user_id, comment_id) VALUES ($1, $2)`, [userId, commentId]
        );
        return true;
    }
    return false;
}

/* COMMENTS */

async function createComment(authorId, postId, content) {
    await pool.query(`
        INSERT INTO comments (author_id, post_id, content) VALUES ($1, $2, $3)`, [authorId, postId, content]
    );
}

async function getPostComments(postId, currentUser) {
    const { rows } = await pool.query(`
        SELECT
            comments.id,
            comments.post_id,
            comments.content,
            comments.created_at,

            users.id AS author_id,
            users.first_name AS author_name,
            users.username AS author_username,

            COUNT(comment_likes.user_id)::int AS like_count,

            (user_like.user_id IS NOT NULL) AS liked,
            (comments.author_id = $2) AS is_author
        FROM comments
        JOIN users
            ON users.id = comments.author_id
        LEFT JOIN comment_likes
            ON comments.id = comment_likes.comment_id
        LEFT JOIN comment_likes user_like
            ON comments.id = user_like.comment_id
            AND user_like.user_id = $2
        WHERE
            comments.post_id = $1
        GROUP BY
            comments.id,
            users.id,
            user_like.user_id
        ORDER BY comments.created_at ASC`, [postId, currentUser]
    );

    const comments = rows;
    for (const comment of comments) {
        comment.author_avatar = getAvatar(comment.author_username);
    }

    return comments;
}

async function deleteComment(commentId, authorId) {
    const deleted = await pool.query(`
        DELETE FROM comments
        WHERE id = $1
        AND author_id = $2`, [commentId, authorId]
    );
    return deleted.rowCount > 0;
}

module.exports = {
    createUser,
    getUser,
    getUserById,
    getAllUsers,
    getUserInfo,
    toggleFollow,
    getFollowers,
    getFollowing,
    createPost,
    getHomePosts,
    getUserPosts,
    getPost,
    deletePost,
    togglePostLike,
    toggleCommentLike,
    createComment,
    getPostComments,
    deleteComment
};
