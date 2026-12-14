// Postgres codes for a row that doesn't exist, an id that isn't a number, and an id that is too large
const notFoundCodes = ['23503', '22P02', '22003'];

// Express only treats this as an error handler if it has all 4 parameters
const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }
    if (notFoundCodes.includes(err.code)) {
        return res.status(404).json({
            message: 'Not found.'
        });
    }
    if (err.status && err.status < 500) {
        return res.status(err.status).json({
            message: 'Invalid request.'
        });
    }
    console.error(err);
    return res.status(500).json({
        message: 'Something went wrong.'
    });
};

module.exports = { errorHandler };
