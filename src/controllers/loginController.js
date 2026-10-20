const {body, validationResult, matchedData} = require("express-validator");
const db = require('../db/queries');
const passport = require('../config/passport');
const bcrypt = require('bcryptjs');
/* LOGIN */

const validateLogin = [
    body("email").trim()
    .notEmpty().withMessage(`Must enter email.`)
    .isEmail().withMessage(`Must be valid email format.`),
    body("password").trim()
    .notEmpty().withMessage(`Must enter password.`)
];



const postLogin = [
    validateLogin,
    (req, res, next) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({
                errors: errors.array()
            });
        }
        return next();
    },
    (req, res, next) => {
        passport.authenticate("local", (err, user, info) => {
            if(err){
                return next(err);
            }
            if(!user){
                return res.status(401).json({
                    authenticated: false,
                    message: info ? info.message : 'Username or Password not Found'
                })
            }
            req.logIn(user, function(err) {
                if (err) {
                    return next(err);
                }

                return res.status(200).json({ 
                authenticated: true, 
                user: { id: user.id, email: user.email } 
                })
            })
        })(req, res, next);
    }
];

/* LOGOUT */

async function logout(req, res, next){
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        return res.status(200).json({
            authenticated: false
        })
    })
}
/* SIGNUP */

const validateSignUp = [
    body('name').trim()
    .notEmpty().withMessage(`Must enter name.`)
    .isAlpha().withMessage(`Must only contain letters.`),
    body("email").trim()
    .notEmpty().withMessage(`Must enter email.`)
    .isEmail().withMessage(`Must be valid email format.`),
    body("password").trim()
    .notEmpty().withMessage(`Must enter password.`)
    .isLength({min: 8, max: 20}).withMessage(`Password must be between 8-20 characters.`)
    .matches(/[A-Z]/).withMessage("Password must include uppercase character.")
    .matches(/[^A-Za-z0-9]/).withMessage("Password must include special character.")
];

const postSignUp = [
    validateSignUp,
    async (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()){
                return res.status(400).render("login", {
                title: "Happening Now",
                errors: errors.array()
            });
        }
        try {
            const { name, email, password } = matchedData(req);
            const hashedPassword = await bcrypt.hash(password, 10);
            await db.createUser(name, email, hashedPassword);
            res.redirect("/");
        } catch (err) {
            next(err);
        }

}];


module.exports = {
    postLogin,
    logout,
    postSignUp
};