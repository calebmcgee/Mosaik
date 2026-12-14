const { validationResult } = require('express-validator');

const checkValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: errors
                .array()
                .map((error) => error.msg)
                .join(' ')
        });
    }
    return next();
};

module.exports = { checkValidation };
