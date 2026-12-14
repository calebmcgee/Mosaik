const checkAuth = async (req, res, next) => {
    if (req.isAuthenticated()) {
        res.locals.currentUser = req.user;
        return next();
    }
    return res.status(401).json({
        message: 'Not authenticated.'
    });
};

module.exports = { checkAuth };
