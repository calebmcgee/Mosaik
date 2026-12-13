const { body, validationResult, matchedData } = require('express-validator');
const db = require('../db/queries');

async function getUsers(req, res) {
    const users = await db.getAllUsers(req.user.id);
    return res.json(users);
}

async function getUser(req, res) {
    const user = await db.getUserInfo(req.params.userId);
    return res.json(user);
}

async function getUserPosts(req, res) {
    const posts = await db.getUserPosts(req.params.userId);
    return res.json(posts);
}

async function getMe(req, res) {
    const user = await db.getUserInfo(req.user.id);
    return res.json(user);
}

async function getMyPosts(req, res) {
    const posts = await db.getUserPosts(req.user.id);
    return res.json(posts);
}

// prettier-ignore
const validateCreateUser = [
    body('firstName').trim()
        .notEmpty().withMessage('Must enter first name.')
        .isAlpha().withMessage('Must only contain letters.'),
    body('lastName').trim()
        .notEmpty().withMessage('Must enter last name.')
        .isAlpha().withMessage('Must only contain letters.'),
    body('username').trim()
        .notEmpty().withMessage('Must enter username.')
        .isLength({ min: 4, max: 16 }).withMessage('Username must be between 4-16 characters.'),
    body('password').trim()
        .notEmpty().withMessage('Must enter password.')
        .isLength({ min: 8, max: 20 }).withMessage('Password must be between 8-20 characters.')
        .matches(/[A-Z]/).withMessage('Password must include uppercase character.')
        .matches(/[^A-Za-z0-9]/).withMessage('Password must include special character.')
];

const postCreateUser = [
    validateCreateUser,
    async (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render('login', {
                title: 'Happening Now',
                errors: errors.array()
            });
        }
        try {
            const { firstName, lastName, username, password } = matchedData(req);
            const hashedPassword = await bcrypt.hash(password, 10);
            await db.createUser(firstName, lastName, username, hashedPassword);
            res.redirect('/');
        } catch (err) {
            next(err);
        }
    }
];

module.exports = {
    getUsers,
    getUser,
    getMe,
    getMyPosts,
    getUserPosts,
    postCreateUser
};
