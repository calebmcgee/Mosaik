const bcrypt = require('bcryptjs');
const { body, validationResult, matchedData } = require('express-validator');
const db = require('../db/queries');
const passport = require('../config/passport');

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
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: errors.array()
            });
        }
        return next();
    },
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

const postSignUp = [
    validateSignUp,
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
    postLogin,
    logout,
    postSignUp
};
