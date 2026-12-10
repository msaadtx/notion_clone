const protect = (req, res, next) => {

    // Check whether a user is logged in
    if (!req.session.userId) {
        return res.status(401).json({
            message: 'Please log in first'
        });
    }

    // User is logged in, continue
    next();
};

module.exports = protect;