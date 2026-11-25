const seedContent = require('./seed-content.json');
const bcrypt = require('bcryptjs');
const pool = require('./pool');


const usersQuery = `
    INSERT INTO users (first_name, last_name, username, password)
    VALUES ($1, $2, $3, $4)
`;

const postsQuery = `
    INSERT INTO posts (author_id, content)
    VALUES ($1, $2)
`;

const commentsQuery = `
    INSERT INTO comments (author_id, post_id, content)
    VALUES ($1, $2, $3)
`;

const postLikesQuery = `
    INSERT INTO post_likes (user_id, post_id)
    VALUES ($1, $2)
`;

const commentLikesQuery = `
    INSERT INTO comment_likes (user_id, comment_id)
    VALUES ($1, $2)
`;

const followsQuery = `
    INSERT INTO follows (user_id, following_id)
    VALUES ($1, $2)
`;


async function seedUsers() {
    try {
        const users = seedContent.users;

        for (const user of users) {
            const hashedPassword = await bcrypt.hash('Password123!', 10);

            await pool.query(usersQuery, [
                user.first_name, 
                user.last_name, 
                user.username, 
                hashedPassword
            ]);
        }
        console.log('Users Seeded.');
    } catch(err) {
        console.error('Users Seeding Failed: ' + err)
    }
}

async function seedPosts() {
    try {
        const posts = seedContent.posts;

        for (const post of posts) {
            await pool.query(postsQuery, [
                post.author_id, 
                post.content
            ]);
        }
        console.log('Posts Seeded.');
    } catch(err) {
        console.error('Posts Seeding Failed: ' + err)
    }
}

async function seedComments() {
    try {
        const comments = seedContent.comments;

        for (const comment of comments) {
            await pool.query(commentsQuery, [
                comment.author_id,
                comment.post_id, 
                comment.content
            ]);
        }
        console.log('Comments Seeded.');
    } catch(err) {
        console.error('Comments Seeding Failed: ' + err)
    }
}

async function seedPostLikes() {
    try {
        const post_likes = seedContent.post_likes;

        for (const like of post_likes) {
            await pool.query(postLikesQuery, [
                like.user_id,
                like.post_id
            ]);
        }
        console.log('Post Likes Seeded.');
    } catch(err) {
        console.error('Post Likes Seeding Failed: ' + err);
    }
}

async function seedCommentLikes() {
    try {
        const comment_likes = seedContent.comment_likes;

        for (const like of comment_likes) {
            await pool.query(commentLikesQuery, [
                like.user_id,
                like.comment_id
            ]);
        }
        console.log('Comment Likes Seeded.');
    } catch(err) {
        console.error('Comment Likes Seeding Failed: ' + err);
    }
}

async function seedFollows() {
    try {
        const follows = seedContent.follows;

        for (const follow of follows) {
            await pool.query(followsQuery, [
                follow.user_id,
                follow.following_id
            ]);
        }
        console.log('Follows Seeded.');
    } catch(err) {
        console.error('Follows Seeding Failed: ' + err);
    }
}
async function seed(){
    //await seedUsers();
    //await seedPosts();
    //await seedComments();
    await seedPostLikes();
    await seedCommentLikes();
    //await seedFollows();
    await pool.end();
}

seed();
