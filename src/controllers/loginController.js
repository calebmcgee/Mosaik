const bcrypt = require('bcryptjs');
const { body, matchedData } = require('express-validator');
const db = require('../db/queries');
const passport = require('../config/passport');
const { checkValidation } = require('../middleware/checkValidation');

/* LOGIN */

// prettier-ignore
const validateLogin = [
    body('username').trim()
        .notEmpty().withMessage('Must enter username.'),
    body('password').trim()
        .notEmpty().withMessage('Must enter password.')
];

const postLogin = [
    validateLogin,
    checkValidation,
    (req, res, next) => {
        passport.authenticate('local', (err, user, info) => {
            if (err) {
                return next(err);
            }

            if (!user) {
                return res.status(401).json({
                    authenticated: false,
                    message: info.message
                });
            }
            req.logIn(user, function (err) {
                if (err) {
                    return next(err);
                }

                return res.status(200).json({
                    authenticated: true,
                    user: { id: user.id, username: user.username }
                });
            });
        })(req, res, next);
    }
];

/* LOGOUT */

async function logout(req, res, next) {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        return res.status(200).json({
            authenticated: false
        });
    });
}

/* SIGN UP */

// prettier-ignore
const validateSignUp = [
    body('firstName').trim()
        .notEmpty().withMessage('Must enter first name.')
        .isAlpha().withMessage('First name must only contain letters.'),
    body('lastName').trim()
        .notEmpty().withMessage('Must enter last name.')
        .isAlpha().withMessage('Last name must only contain letters.'),
    body('username').trim()
        .notEmpty().withMessage('Must enter username.')
        .isLength({ min: 4, max: 16 }).withMessage('Username must be between 4-16 characters.'),
    body('password').trim()
        .notEmpty().withMessage('Must enter password.')
        .isLength({ min: 8, max: 20 }).withMessage('Password must be between 8-20 characters.')
        .matches(/[A-Z]/).withMessage('Password must include uppercase character.')
        .matches(/[^A-Za-z0-9]/).withMessage('Password must include special character.')
];

const postSignUp = [
    validateSignUp,
    checkValidation,
    async (req, res, next) => {
        try {
            const { firstName, lastName, username, password } = matchedData(req);
            const hashedPassword = await bcrypt.hash(password, 10);
            await db.createUser(firstName, lastName, username, hashedPassword);
            return res.status(201).json({
                message: 'Account created.'
            });
        } catch (err) {
            // 23505 is the postgres error code for a unique constraint (username taken)
            if (err.code === '23505') {
                return res.status(409).json({
                    message: 'Username already taken.'
                });
            }
            next(err);
        }
    }
];

module.exports = {
    postLogin,
    logout,
    postSignUp
};
