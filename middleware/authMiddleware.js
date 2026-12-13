const protect = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ message: 'Please log in first' });
    }
    next();
};

const protectPage = (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect('/login.html');
    }
    next();
};

module.exports = { protect, protectPage };
